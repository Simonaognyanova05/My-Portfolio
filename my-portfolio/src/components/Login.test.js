import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { signInWithEmailAndPassword, signOut } from "firebase/auth";
import { AuthContext } from "../contexts/AuthContext";
import { hasAdminAccess } from "../services/adminAccess";
import Login from "./Login";
import RequireAdmin from "./RequireAdmin";

jest.mock("firebase/auth", () => ({ signInWithEmailAndPassword: jest.fn(), signOut: jest.fn() }));
jest.mock("../config/firebaseConfig", () => ({ auth: {} }));
jest.mock("../services/adminAccess", () => ({ hasAdminAccess: jest.fn() }));

const user = { uid: "visitor", email: "visitor@example.com" };
const signedOut = { admin: { uid: "", email: "" }, checking: false };

function renderRoutes(session = signedOut, path = "/messages") {
    return render(<AuthContext.Provider value={session}>
        <MemoryRouter initialEntries={[path]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route element={<RequireAdmin />}><Route path="/messages" element={<h1>Private messages</h1>} /></Route>
            </Routes>
        </MemoryRouter>
    </AuthContext.Provider>);
}

test("redirects direct links to private pages and signs out a valid but unauthorized account", async () => {
    signInWithEmailAndPassword.mockRejectedValueOnce({ code: "auth/invalid-credential" }).mockResolvedValueOnce({ user });
    hasAdminAccess.mockResolvedValue(false);
    renderRoutes();
    expect(await screen.findByLabelText("Email")).toBeInTheDocument();
    expect(screen.queryByText("Private messages")).not.toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: user.email } });
    fireEvent.change(screen.getByLabelText("Password"), { target: { value: "incorrect" } });
    fireEvent.click(screen.getByRole("button", { name: "Sign in" }));

    expect(screen.getByRole("button", { name: "Signing in…" })).toBeDisabled();
    expect(await screen.findByRole("alert")).toHaveTextContent("Incorrect email or password.");
    expect(hasAdminAccess).not.toHaveBeenCalled();

    fireEvent.change(screen.getByLabelText("Password"), { target: { value: "correct" } });
    fireEvent.click(screen.getByRole("button", { name: "Sign in" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("This account does not have administrator access.");
    expect(hasAdminAccess).toHaveBeenCalledWith(user.uid);
    expect(signOut).toHaveBeenCalled();
    expect(screen.queryByText("Private messages")).not.toBeInTheDocument();
});

test("waits for verification before mounting private content", () => {
    renderRoutes({ ...signedOut, checking: true });
    expect(screen.getByRole("status")).toHaveTextContent("Checking access");
    expect(screen.queryByText("Private messages")).not.toBeInTheDocument();
});

test("renders private content for a verified admin", () => {
    renderRoutes({ admin: { uid: "admin", email: "admin@example.com" }, checking: false });
    expect(screen.getByRole("heading", { name: "Private messages" })).toBeInTheDocument();
});
