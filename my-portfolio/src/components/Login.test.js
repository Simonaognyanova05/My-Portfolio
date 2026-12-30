import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { AuthContext } from "../contexts/AuthContext";
import Login from "./Login";

jest.mock("firebase/auth", () => ({ signInWithEmailAndPassword: jest.fn() }));
jest.mock("../config/firebaseConfig", () => ({ auth: {} }));

test("shows a rejected login, then lets the user retry and enter the portfolio", async () => {
    const user = { uid: "admin", email: "admin@example.com" };
    const onLoginAdmin = jest.fn();
    signInWithEmailAndPassword
        .mockRejectedValueOnce({ code: "auth/invalid-credential" })
        .mockResolvedValueOnce({ user });

    render(<AuthContext.Provider value={{ onLoginAdmin }}>
        <MemoryRouter initialEntries={["/login"]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/" element={<h1>Portfolio home</h1>} />
            </Routes>
        </MemoryRouter>
    </AuthContext.Provider>);

    fireEvent.change(screen.getByLabelText("Email"), { target: { value: user.email } });
    fireEvent.change(screen.getByLabelText("Password"), { target: { value: "incorrect" } });
    fireEvent.click(screen.getByRole("button", { name: "Sign in" }));

    expect(screen.getByRole("button", { name: "Signing in…" })).toBeDisabled();
    expect(await screen.findByRole("alert")).toHaveTextContent("Incorrect email or password.");
    expect(onLoginAdmin).not.toHaveBeenCalled();

    fireEvent.change(screen.getByLabelText("Password"), { target: { value: "correct" } });
    fireEvent.click(screen.getByRole("button", { name: "Sign in" }));
    expect(await screen.findByRole("heading", { name: "Portfolio home" })).toBeInTheDocument();
    expect(onLoginAdmin).toHaveBeenCalledWith(user);
});
