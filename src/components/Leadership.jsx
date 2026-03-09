import FadeIn from "./FadeIn";
import { TIMELINE } from "../data";
import "./Leadership.css";

export default function Leadership() {
    return (
        <section id="leadership" className="leadership">
            <FadeIn>
                <p className="section-label">04. Journey</p>
                <h2 className="section-title">Education & Leadership</h2>
            </FadeIn>
            <div className="leadership__timeline">
                <div className="leadership__line" />
                {TIMELINE.map((item, i) => (
                    <FadeIn key={i} delay={i * 0.12}>
                        <div className="leadership__item">
                            <div className={`leadership__dot leadership__dot--${item.type}`} />
                            <div className="leadership__body">
                                <p className="leadership__year">{item.year}</p>
                                <h3 className="leadership__title">{item.title}</h3>
                                <p className={`leadership__org leadership__org--${item.type}`}>{item.org}</p>
                                <p className="leadership__location">{item.location}</p>
                                {item.bullets && (
                                    <ul className="leadership__bullets">
                                        {item.bullets.map((b, bi) => (
                                            <li key={bi} className="leadership__bullet">{b}</li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        </div>
                    </FadeIn>
                ))}
            </div>
        </section>
    );
}
