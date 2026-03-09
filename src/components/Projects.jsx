import FadeIn from "./FadeIn";
import { PROJECTS } from "../data";
import "./Projects.css";

export default function Projects() {
    return (
        <section id="projects" className="projects">
            <FadeIn>
                <p className="section-label">03. Projects</p>
                <h2 className="section-title">Featured Work</h2>
            </FadeIn>
            <div className="projects__list">
                {PROJECTS.map((p, i) => (
                    <FadeIn key={p.title} delay={i * 0.1}>
                        <div
                            className="card projects__card"
                            style={{ "--project-color": p.color }}
                        >
                            <div
                                className="projects__icon"
                                style={{
                                    background: `${p.color}15`,
                                    border: `1px solid ${p.color}30`,
                                }}
                            >
                                {p.icon}
                            </div>
                            <div>
                                <div className="projects__header">
                                    <div>
                                        <h3 className="projects__title">{p.title}</h3>
                                        <p className="projects__subtitle" style={{ color: p.color }}>
                                            {p.subtitle}
                                        </p>
                                    </div>
                                    {(p.github || p.live) && (
                                        <div className="projects__links">
                                            {p.github && (
                                                <a href={p.github} className="projects__link">
                                                    GitHub ↗
                                                </a>
                                            )}
                                            {p.live && (
                                                <a
                                                    href={p.live}
                                                    className="projects__link projects__link--live"
                                                    style={{ color: p.color, borderColor: `${p.color}40` }}
                                                >
                                                    Live ↗
                                                </a>
                                            )}
                                        </div>
                                    )}
                                </div>
                                <ul className="projects__bullets">
                                    {p.bullets.map((b, bi) => (
                                        <li key={bi} className="projects__bullet">{b}</li>
                                    ))}
                                </ul>
                                <div className="projects__tags">
                                    {p.tags.map((t) => (
                                        <span
                                            key={t}
                                            className="projects__tag"
                                            style={{
                                                color: p.color,
                                                background: `${p.color}10`,
                                                border: `1px solid ${p.color}25`,
                                            }}
                                        >
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </FadeIn>
                ))}
            </div>
        </section>
    );
}
