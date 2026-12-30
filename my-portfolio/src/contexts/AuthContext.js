import { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { onSnapshot } from "firebase/firestore";
import { auth } from "../config/firebaseConfig";
import { adminAccessRef } from "../services/adminAccess";

export const AuthContext = createContext();
const noAdmin = { uid: "", email: "" };

export function AuthProvider({ children }) {
    const [session, setSession] = useState({ admin: noAdmin, checking: true });

    useEffect(() => {
        let stopAccess = () => {};
        const stopAuth = onAuthStateChanged(auth, (user) => {
            stopAccess();
            setSession({ admin: noAdmin, checking: Boolean(user) });
            if (!user) return;

            stopAccess = onSnapshot(adminAccessRef(user.uid), { includeMetadataChanges: true }, (snapshot) => {
                if (auth.currentUser?.uid !== user.uid) return;
                setSession({
                    admin: !snapshot.metadata.fromCache && snapshot.exists() ? { uid: user.uid, email: user.email } : noAdmin,
                    checking: snapshot.metadata.fromCache,
                });
            }, () => {
                if (auth.currentUser?.uid === user.uid) setSession({ admin: noAdmin, checking: false });
            });
        });
        return () => { stopAuth(); stopAccess(); };
    }, []);

    return <AuthContext.Provider value={session}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
