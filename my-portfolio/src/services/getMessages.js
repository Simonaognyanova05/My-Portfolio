import { db } from '../config/firebaseConfig';
import { collection, query, getDocsFromServer, orderBy } from 'firebase/firestore';

export async function getMessages() {
    const snapshot = await getDocsFromServer(query(collection(db, "messages"), orderBy("createdAt", "desc")));
    return snapshot.docs.map((doc) => ({ ...doc.data(), id: doc.id }));
}
