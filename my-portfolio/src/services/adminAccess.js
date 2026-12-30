import { doc, getDocFromServer } from "firebase/firestore";
import { db } from "../config/firebaseConfig";

export function adminAccessRef(uid) {
    return doc(db, "admins", uid);
}

export async function hasAdminAccess(uid) {
    return (await getDocFromServer(adminAccessRef(uid))).exists();
}
