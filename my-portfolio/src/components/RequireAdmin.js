import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function RequireAdmin() {
    const { admin, checking } = useAuth();
    const location = useLocation();

    if (checking) return <main className="section"><p className="admin-state" role="status">Checking access…</p></main>;
    if (!admin.uid) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
    return <Outlet />;
}
