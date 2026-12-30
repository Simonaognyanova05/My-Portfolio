import { useState } from "react";
import { Link } from "react-router-dom";
import "./DetailsPage.css";

function DetailsImage({ src, alt }) {
    const [failed, setFailed] = useState(false);
    if (failed) return null;

    return <figure className="details-media">
        <img src={src} alt={alt} onError={() => setFailed(true)} />
    </figure>;
}

export default function DetailsPage({
    title, description, image, imageAlt = title, backTo, backLabel = "Back",
    kicker, overviewTitle = "Overview", externalLink, actions,
}) {
    const text = description?.trim();
    const paragraphs = text ? text.split(/\r?\n(?:[^\S\r\n]*\r?\n)+/) : [];

    return <main className="section details-page">
        <div className="container">
            <div className="details-top">
                <Link className="details-back" to={backTo}>← {backLabel}</Link>
                {actions && <div className="details-actions">{actions}</div>}
            </div>
            <header className="details-heading">
                <div>
                    {kicker && <p className="kicker">{kicker}</p>}
                    <h1>{title}</h1>
                </div>
                {externalLink && <a className="cta" href={externalLink.href} target="_blank" rel="noopener noreferrer">{externalLink.label} ↗</a>}
            </header>
            {image && <DetailsImage key={image} src={image} alt={imageAlt} />}
            <section className="details-overview">
                <h2>{overviewTitle}</h2>
                {paragraphs.length > 0
                    ? paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)
                    : <p>No description has been added yet.</p>}
            </section>
        </div>
    </main>;
}
