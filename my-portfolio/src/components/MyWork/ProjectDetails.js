import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { getProjectById } from "../../services/getProjectById";
import DetailsPage from "../Details/DetailsPage";

function ProjectDetailsContent({ projectId }) {
    const { admin } = useAuth();
    const [project, setProject] = useState(null);
    const [status, setStatus] = useState("loading");
    const [attempt, setAttempt] = useState(0);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    useEffect(() => {
        let active = true;
        getProjectById(projectId, { throwOnError: true }).then((data) => {
            if (!active) return;
            setProject(data);
            setStatus(data ? "ready" : "missing");
        }).catch(() => {
            if (active) setStatus("error");
        });
        return () => { active = false; };
    }, [projectId, attempt]);

    if (status !== "ready") return <main className="section details-page">
        <div className="container">
            <div className="details-status">
                {status === "loading" ? <p role="status">Loading project…</p> : <h1>{status === "missing" ? "Project not found" : "Couldn’t load the project"}</h1>}
                {status === "error" && <button className="button" type="button" onClick={() => {
                    setStatus("loading");
                    setAttempt((previous) => previous + 1);
                }}>Try again</button>}
                <Link className="details-back" to="/my-work">← All projects</Link>
            </div>
        </div>
    </main>;

    const url = project.link?.trim();
    return <DetailsPage
        title={project.title || "Project"}
        description={project.description}
        image={project.img?.trim()}
        backTo="/my-work"
        backLabel="All projects"
        kicker="03 · SELECTED WORK · PROJECT DETAILS"
        overviewTitle="About the project"
        externalLink={/^https?:\/\//i.test(url || "") ? { href: url, label: "Visit project" } : undefined}
        actions={admin.email && <Link to={`/editProject/${encodeURIComponent(projectId)}`}>Edit project</Link>}
    />;
}

export default function ProjectDetails() {
    const { projectId } = useParams();
    return <ProjectDetailsContent key={projectId} projectId={projectId} />;
}
