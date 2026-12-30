import './Services.css';
import ServicesItem from "./ServicesItem";
import { getEducations } from "../../services/getEducations";
import { useEffect, useState } from "react";


export default function Services() {
    const [edu, setEdu] = useState([]);
    const [status, setStatus] = useState("loading");
    const [attempt, setAttempt] = useState(0);

    useEffect(() => {
        let active = true;
        getEducations()
            .then((items) => {
                if (!active) return;
                setEdu(items);
                setStatus("ready");
            })
            .catch(() => {
                if (active) setStatus("error");
            });
        return () => { active = false; };
    }, [attempt]);

    const removeEducation = (id) => setEdu((items) => items.filter((item) => item.id !== id));
    return (
        <section className="section my-services" data-section="section2">
            <div className="container">
                <div className="section-heading">
                    <h2>My education</h2>
                    <div className="line-dec"></div>
                    <span>All the courses and trainings I have completed are described here.</span>
                </div>
                {status === "loading" && <p className="education-feedback" role="status">Loading education entries…</p>}
                {status === "error" && <div className="education-feedback">
                    <p role="alert">Couldn’t load the education entries.</p>
                    <button type="button" className="button" onClick={() => {
                        setStatus("loading");
                        setAttempt((previous) => previous + 1);
                    }}>Try again</button>
                </div>}
                {status === "ready" && (edu.length ? <div className="education-grid">
                    {edu.map((item) => <ServicesItem key={item.id} education={item} onDelete={removeEducation} />)}
                </div> : <p className="education-feedback">No education entries yet.</p>)}
            </div>
        </section>
    );
}
