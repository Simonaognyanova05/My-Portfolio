import { db } from '../config/firebaseConfig';
import { collection, query, getDocs, orderBy } from 'firebase/firestore';

export async function getMessages() {
    const snapshot = await getDocs(query(collection(db, "messages"), orderBy("createdAt", "desc")));
    return snapshot.docs.map((doc) => ({ ...doc.data(), id: doc.id }));
}
