import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { getEducationById } from "../../services/getEducationById";
import DetailsPage from "../Details/DetailsPage";

function EducationDetailsContent({ eduId }) {
    const { admin } = useAuth();
    const [result, setResult] = useState({ status: "loading" });
    const [attempt, setAttempt] = useState(0);

    useEffect(() => { window.scrollTo(0, 0); }, []);

    useEffect(() => {
        let active = true;
        getEducationById(eduId, { throwOnError: true }).then((education) => {
            if (active) setResult(education ? { status: "ready", education } : { status: "missing" });
        }).catch(() => {
            if (active) setResult({ status: "error" });
        });
        return () => { active = false; };
    }, [eduId, attempt]);

    if (result.status !== "ready") return <main className="section details-page">
        <div className="container">
            <div className="details-status">
                {result.status === "loading" ? <p role="status">Loading education details…</p> : <h1>{result.status === "missing" ? "Education entry not found" : "Couldn’t load the education entry"}</h1>}
                {result.status === "error" && <button className="button" type="button" onClick={() => {
                    setResult({ status: "loading" });
                    setAttempt((previous) => previous + 1);
                }}>Try again</button>}
                <Link className="details-back" to="/services">← All education</Link>
            </div>
        </div>
    </main>;

    const { education } = result;
    const url = education.link?.trim();
    return <DetailsPage
        title={education.subject}
        description={education.description}
        image={education.img?.trim()}
        backTo="/services"
        backLabel="All education"
        kicker="EDUCATION"
        compact
        overviewTitle="About this education"
        externalLink={/^https?:\/\//i.test(url || "") ? { href: url, label: "View Certificate" } : undefined}
        actions={admin.email && <Link to={`/editEdu/${encodeURIComponent(eduId)}`}>Edit entry</Link>}
    />;
}

export default function EducationDetails() {
    const { eduId } = useParams();
    return <EducationDetailsContent key={eduId} eduId={eduId} />;
}
