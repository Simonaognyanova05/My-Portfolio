import { Link } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { doc, deleteDoc } from "firebase/firestore";
import { db } from "../../config/firebaseConfig";

export default function ServicesItem({ education }) {
    const { admin } = useAuth();
    const id = encodeURIComponent(education.id);

    const handleDelete = async () => {
        const confirmDelete = window.confirm("Are you sure you want to delete this education??");
        if (!confirmDelete) return;

        try {
            await deleteDoc(doc(db, "education", education.id));
            alert("Education was successfully deleted..");
            window.location.reload();
        } catch (error) {
            console.error("Error while deleting:", error);
            alert("Error while deleting.");
        }
    };
    return <article className="education-card">
        <h3>{education.subject}</h3>
        {education.description && <p className="education-preview">{education.description}</p>}
        <div className="education-actions">
            <Link className="education-details-link" to={`/services/${id}`} aria-label={`View details for ${education.subject}`}>
                View details <span aria-hidden="true">→</span>
            </Link>
            {admin.email ? <>
                <Link to={`/editEdu/${id}`}>Edit</Link>
                <button type="button" onClick={handleDelete}>Delete</button>
            </> : education.link && <a href={education.link} target="_blank" rel="noopener noreferrer">View Certificate ↗</a>}
        </div>
    </article>;
}
