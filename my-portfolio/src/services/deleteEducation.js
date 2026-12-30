import { doc, deleteDoc } from "firebase/firestore";
import { db } from "../config/firebaseConfig";

export function deleteEducation(id) {
    return deleteDoc(doc(db, "education", id));
}
