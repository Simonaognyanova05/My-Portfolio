import { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../config/firebaseConfig";

export default function Logout() {
    const [status, setStatus] = useState("pending");

    useEffect(() => {
        let active = true;
        signOut(auth).then(() => {
            if (active) setStatus("done");
        }).catch(() => {
            if (active) setStatus("error");
        });
        return () => { active = false; };
    }, []);

    if (status === "done") return <Navigate to="/" replace />;

    return <main className="section">
        <div className="admin-state">
            {status === "error"
                ? <><p role="alert">Couldn’t sign out. Refresh the page to try again.</p><Link to="/">Back to portfolio</Link></>
                : <p role="status">Signing out…</p>}
        </div>
    </main>;
}
