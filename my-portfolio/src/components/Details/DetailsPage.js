import { useState } from "react";
import { Link } from "react-router-dom";
import "./DetailsPage.css";

export default function DetailsPage({
    title, description, image, imageAlt = title, backTo, backLabel = "Back",
    kicker, overviewTitle = "Overview", externalLink, actions, compact = false,
}) {
    const [failedImage, setFailedImage] = useState(null);
    const showImage = Boolean(image && image !== failedImage);
    const text = description?.trim();
    const paragraphs = text ? text.split(/\r?\n(?:[^\S\r\n]*\r?\n)+/) : [];

    return <main className="section details-page">
        <div className="container">
            <div className="details-top">
                <Link className="details-back" to={backTo}><span aria-hidden="true">←</span> {backLabel}</Link>
                {actions && <div className="details-actions">{actions}</div>}
            </div>
            <header className={`details-hero${showImage ? " details-hero--with-image" : ""}${compact ? " details-hero--compact" : ""}`}>
                <div className="details-heading">
                    {kicker && <p className="kicker">{kicker}</p>}
                    <h1>{title}</h1>
                    {externalLink && <a className="details-visit" href={externalLink.href} target="_blank" rel="noopener noreferrer">
                        {externalLink.label} <span aria-hidden="true">↗</span>
                    </a>}
                </div>
                {showImage && <figure className="details-media">
                    <img key={image} src={image} alt={imageAlt} onError={() => setFailedImage(image)} />
                </figure>}
            </header>
            <section className="details-overview">
                <h2>{overviewTitle}</h2>
                <div className="details-copy">
                    {paragraphs.length > 0
                        ? paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)
                        : <p>No description has been added yet.</p>}
                </div>
            </section>
        </div>
    </main>;
}
