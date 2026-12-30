import { createContext, useContext, useEffect, useRef, useState } from "react";
import "./Feedback.css";

const FeedbackContext = createContext(null);
export const useFeedback = () => useContext(FeedbackContext);

export function FeedbackProvider({ children }) {
    const [notice, setNotice] = useState(null);
    const timer = useRef();
    const dismiss = () => {
        clearTimeout(timer.current);
        setNotice(null);
    };
    const notify = (message) => {
        clearTimeout(timer.current);
        setNotice(message);
        timer.current = setTimeout(() => setNotice(null), 6000);
    };
    useEffect(() => () => clearTimeout(timer.current), []);

    return <FeedbackContext.Provider value={notify}>
        {children}
        <div className="feedback-notice" hidden={!notice}>
            <span className="feedback-check" aria-hidden="true">✓</span>
            <span role="status">{notice}</span>
            <button type="button" onClick={dismiss} aria-label="Dismiss notification">×</button>
        </div>
    </FeedbackContext.Provider>;
}
