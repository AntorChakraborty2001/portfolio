import FadeIn from "./FadeIn";
import { CONTACT_INFO, REFERENCES } from "../data";
import "./Contact.css";

export default function Contact() {
    return (
        <section id="contact" className="contact">
            <div className="contact__glow" />
            <FadeIn>
                <p className="section-label">05. Contact</p>
                <h2 className="section-title">Let's Connect</h2>
                <p className="contact__desc">
                    Currently open to opportunities in ML/AI engineering, research roles,
                    and exciting collaborations. Drop me a line.
                </p>
            </FadeIn>

            <div className="contact__grid">
                {CONTACT_INFO.map(({ label, val, href }) => (
                    <FadeIn key={label}>
                        <div className="card contact__card">
                            <p className="contact__label">{label}</p>
                            {href ? (
                                <a href={href} target="_blank" rel="noreferrer" className="contact__value">
                                    {val} ↗
                                </a>
                            ) : (
                                <p className="contact__value" style={{ margin: 0 }}>{val}</p>
                            )}
                        </div>
                    </FadeIn>
                ))}
            </div>

            {/* References */}
            <FadeIn delay={0.2}>
                <div className="contact__refs">
                    <h3 className="contact__refs-title">References</h3>
                    <div className="contact__refs-grid">
                        {REFERENCES.map((r) => (
                            <div key={r.name} className="contact__ref-card">
                                <p className="contact__ref-name">{r.name}</p>
                                <p className="contact__ref-role">{r.role}</p>
                                <p className="contact__ref-org">{r.org}</p>
                                <a href={`mailto:${r.email}`} className="contact__ref-email">{r.email}</a>
                                <p className="contact__ref-phone">{r.phone}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </FadeIn>
        </section>
    );
}
