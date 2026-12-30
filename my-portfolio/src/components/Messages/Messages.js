import './Messages.css';
import MessageItem from "./MessageItem";
import { getMessages } from '../../services/getMessages';
import { useEffect, useState } from "react";


export default function Messages() {
    const [messages, setMessages] = useState([]);
    const [status, setStatus] = useState("loading");

    useEffect(() => {
        let active = true;
        getMessages()
            .then((items) => {
                if (!active) return;
                setMessages(items);
                setStatus("ready");
            })
            .catch(() => {
                if (active) setStatus("error");
            });
        return () => { active = false; };
    }, []);

    const removeMessage = (id) => setMessages((items) => items.filter((item) => item.id !== id));

    return (
        <main className="section messages-page">
            <div className="container messages-shell">
                <header className="messages-heading">
                    <p className="kicker">PORTFOLIO · INBOX</p>
                    <h1>Messages</h1>
                    <p>Messages sent through the contact form.</p>
                </header>
                {status === "loading" && <p className="messages-state" role="status">Loading messages…</p>}
                {status === "error" && <p className="messages-state" role="alert">Couldn’t load your messages. Refresh the page to try again.</p>}
                {status === "ready" && (messages.length > 0
                    ? <div className="messages-list">
                        {messages.map((message) => <MessageItem key={message.id} message={message} onDelete={removeMessage} />)}
                    </div>
                    : <p className="messages-state">No messages yet.</p>)}
            </div>
        </main>
    );
}
