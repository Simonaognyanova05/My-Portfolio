import { db } from '../config/firebaseConfig';
import { collection, query, getDocs, orderBy } from 'firebase/firestore';

export async function getEducations() {
    const snapshot = await getDocs(query(collection(db, "education"), orderBy("createdAt", "asc")));
    return snapshot.docs.map((doc) => ({ ...doc.data(), id: doc.id }));
}
