import { signInWithEmailAndPassword, signOut } from "firebase/auth";
import { auth } from "../config/firebaseConfig";
import { hasAdminAccess } from "./adminAccess";

const invalidCredentials = "Incorrect email or password.";
const messages = {
    "auth/invalid-credential": invalidCredentials,
    "auth/invalid-login-credentials": invalidCredentials,
    "auth/invalid-email": invalidCredentials,
    "auth/user-not-found": invalidCredentials,
    "auth/wrong-password": invalidCredentials,
    "auth/too-many-requests": "Too many sign-in attempts. Please wait and try again.",
    "auth/network-request-failed": "Couldn’t connect. Check your internet connection and try again.",
    "auth/operation-not-allowed": "Email and password sign-in is not enabled for this site.",
};

export async function loginAdmin(email, password) {
    let user;
    try {
        ({ user } = await signInWithEmailAndPassword(auth, email, password));
    } catch (error) {
        console.error("Firebase Auth Error Code:", error.code);
        throw new Error(messages[error.code] || "Couldn’t sign in. Please try again.");
    }

    let allowed;
    try {
        allowed = await hasAdminAccess(user.uid);
    } catch (error) {
        await signOut(auth);
        throw new Error("Couldn’t verify admin access. Please try again.");
    }
    if (!allowed) {
        await signOut(auth);
        throw new Error("This account does not have administrator access.");
    }
    return user;
}
