import { useState } from "react";
import { useAuth } from "../../contexts/AuthContext";
import { doc, deleteDoc } from "firebase/firestore";
import { db } from "../../config/firebaseConfig";

const dateFormatter = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium" });

export default function MessageItem({ message, onDelete }) {
    const { admin } = useAuth();
    const [deleting, setDeleting] = useState(false);
    const [error, setError] = useState(false);
    const date = message.createdAt?.toDate?.();

    const handleDelete = async () => {
        if (deleting || !window.confirm("Delete this message?")) return;

        setDeleting(true);
        setError(false);
        try {
            await deleteDoc(doc(db, "messages", message.id));
            onDelete(message.id);
        } catch (error) {
            console.error("Error while deleting the message:", error);
            setError(true);
            setDeleting(false);
        }
    };

    return <article className="message-card">
        <header className="message-card-header">
            <div>
                <h2>{message.subject || "No subject"}</h2>
                <p className="message-sender"><strong>{message.name}</strong><span>{message.email}</span></p>
            </div>
            {date && <time dateTime={date.toISOString()}>{dateFormatter.format(date)}</time>}
        </header>
        <p className="message-body">{message.message}</p>
        {admin.email && <footer className="message-actions">
            {error && <span role="alert">Couldn’t delete the message.</span>}
            <button type="button" onClick={handleDelete} disabled={deleting}>{deleting ? "Deleting…" : "Delete message"}</button>
        </footer>}
    </article>;
}
