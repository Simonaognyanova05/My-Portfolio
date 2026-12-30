import { Link } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { deleteEducation } from "../../services/deleteEducation";
import DeleteAction from "../Feedback/DeleteAction";

export default function ServicesItem({ education, onDelete }) {
    const { admin } = useAuth();
    const id = encodeURIComponent(education.id);

    return <article className="education-card">
        <h3>{education.subject}</h3>
        {education.description && <p className="education-preview">{education.description}</p>}
        <div className="education-actions">
            <Link className="education-details-link" to={`/services/${id}`} aria-label={`View details for ${education.subject}`}>
                View details <span aria-hidden="true">→</span>
            </Link>
            {admin.email ? <>
                <Link to={`/editEdu/${id}`}>Edit</Link>
                <DeleteAction item="Education entry" remove={() => deleteEducation(education.id)} onDeleted={() => onDelete(education.id)} />
            </> : education.link && <a href={education.link} target="_blank" rel="noopener noreferrer">View Certificate ↗</a>}
        </div>
    </article>;
}
