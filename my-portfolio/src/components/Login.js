import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginAdmin } from "../services/loginAdmin";
import { useAuth } from "../contexts/AuthContext";
import "./Login.css";

export default function Login() {
    const navigate = useNavigate();
    const { onLoginAdmin } = useAuth();
    const [pending, setPending] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (event) => {
        event.preventDefault();
        if (pending) return;

        const formData = new FormData(event.currentTarget);
        setError("");
        setPending(true);
        try {
            const user = await loginAdmin(formData.get("email").trim(), formData.get("password"));
            onLoginAdmin(user);
            navigate("/", { replace: true });
        } catch (loginError) {
            setError(loginError.message || "Couldn’t sign in. Please try again.");
        } finally {
            setPending(false);
        }
    };

    return <main className="section login-page">
        <div className="container">
            <div className="login-panel">
                <Link className="login-back" to="/">← Back to portfolio</Link>
                <header className="login-heading">
                    <p className="kicker">PORTFOLIO · ADMIN</p>
                    <h1>Sign <em>in.</em></h1>
                    <p>Sign in to manage your portfolio.</p>
                </header>
                <form className="login-form" onSubmit={handleSubmit} aria-busy={pending}>
                    <label htmlFor="login-email">Email</label>
                    <input id="login-email" name="email" type="email" autoComplete="username" required />
                    <label htmlFor="login-password">Password</label>
                    <input id="login-password" name="password" type="password" autoComplete="current-password" required />
                    {error && <p className="login-error" role="alert">{error}</p>}
                    <button className="button" type="submit" disabled={pending}>{pending ? "Signing in…" : "Sign in"}</button>
                </form>
            </div>
        </div>
    </main>;
}
