import { useEffect,useState } from "react";import {Link} from "react-router-dom";import {defaultAboutDescription,getAboutMeInfo} from "../../services/getAboutMeInfo";

const skills = [
    { title: "Frontend", description: "Responsive interfaces · React · JavaScript" },
    { title: "Backend", description: "APIs · Data architecture · Firebase" },
    { title: "AI Integration", description: "Connected AI tools · Intelligent workflows · Practical solutions" },
    { title: "Prompt Engineering", description: "Clear instructions · Context design · Output refinement" },
    { title: "Document Processing", description: "Data extraction · Structured information · Document workflows" },
    { title: "Playwright Automation", description: "Browser automation · End-to-end testing · Repeatable workflows" },
];

export default function About() {
    const [info, setInfo] = useState(null);

    useEffect(() => {
        let active = true;
        getAboutMeInfo().then((data) => {
            if (active) setInfo(data || {});
        });
        return () => { active = false; };
    }, []);

    const portrait = info && (info.img?.trim() || "https://i.imgur.com/nLkpP29.jpeg");

    return <main className="home">
        <section className="hero">
            <div>
                <p className="kicker">01 · CURIOUS MIND · BULGARIA</p>
                <h1>Chance favors<br/>the prepared<br/><em>mind.</em></h1>
                <p className="intro">A curious mind, a creative approach, and the drive to turn ideas into meaningful work. Always learning, connecting perspectives, and making things happen.</p>
                <Link className="cta" to="/my-work">Explore my work ↗</Link>
                <Link className="quiet" to="/contact">Start a conversation</Link>
                <div className="stats"><span><b>02+</b>Years building</span><span><b>10+</b>Projects shipped</span><span><b>100%</b>Curiosity driven</span></div>
            </div>
            <aside className="hero-portrait">
                {portrait && <img src={portrait} alt="Simona Ognyanova"/>}
                <label><small>CURRENTLY</small>Exploring possibilities</label>
            </aside>
        </section>
        <section className="manifesto">
            <div className="manifesto-intro">
                <header className="manifesto-heading">
                    <p className="kicker">02 · WHAT I BRING</p>
                    <h2>Think with <em>curiosity.</em><br/>Create with <em>purpose.</em></h2>
                </header>
                <p className="manifesto-description">{info?.description || defaultAboutDescription}</p>
            </div>
            <div className="skills">{skills.map(({title,description},index)=><article key={title}>{String(index+1).padStart(2,"0")}<h3>{title}</h3><small>{description}</small></article>)}</div>
        </section>
    </main>;
}
