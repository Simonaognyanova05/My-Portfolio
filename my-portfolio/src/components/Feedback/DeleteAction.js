import { useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useFeedback } from "./Feedback";

export default function DeleteAction({ item, label = "Delete", remove, onDeleted }) {
    const dialog = useRef(null);
    const cancelButton = useRef(null);
    const headingId = useId();
    const descriptionId = useId();
    const notify = useFeedback();
    const [pending, setPending] = useState(false);
    const [failed, setFailed] = useState(false);

    const handleDelete = async () => {
        if (pending) return;
        setPending(true);
        setFailed(false);
        try {
            await remove();
        } catch {
            setFailed(true);
            setPending(false);
            return;
        }
        dialog.current?.close();
        setPending(false);
        notify(`${item} deleted.`);
        onDeleted?.();
    };

    return <>
        <button type="button" disabled={pending} onClick={() => {
            setFailed(false);
            dialog.current.showModal();
            cancelButton.current.focus();
        }}>{label}</button>
        {createPortal(<dialog className="feedback-dialog" ref={dialog} aria-labelledby={headingId} aria-describedby={descriptionId}
            onCancel={(event) => { if (pending) event.preventDefault(); }}>
            <p className="kicker">PORTFOLIO · ADMIN</p>
            <h2 id={headingId}>Delete {item.toLowerCase()}?</h2>
            <p id={descriptionId}>This action cannot be undone.</p>
            {failed && <p className="feedback-error" role="alert">Couldn’t delete this {item.toLowerCase()}. Please try again.</p>}
            <div className="feedback-dialog-actions">
                <button ref={cancelButton} type="button" disabled={pending} onClick={() => dialog.current.close()}>Cancel</button>
                <button type="button" className="feedback-danger" disabled={pending} onClick={handleDelete}>{pending ? "Deleting…" : "Delete"}</button>
            </div>
        </dialog>, document.body)}
    </>;
}
