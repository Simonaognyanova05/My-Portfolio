import { useAuth } from "../../contexts/AuthContext";
import { doc, deleteDoc } from "firebase/firestore";
import { db } from "../../config/firebaseConfig";
import DeleteAction from "../Feedback/DeleteAction";

const dateFormatter = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium" });

export default function MessageItem({ message, onDelete }) {
    const { admin } = useAuth();
    const date = message.createdAt?.toDate?.();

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
            <DeleteAction item="Message" label="Delete message" remove={() => deleteDoc(doc(db, "messages", message.id))}
                onDeleted={() => onDelete(message.id)} />
        </footer>}
    </article>;
}
