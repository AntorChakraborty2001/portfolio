import FadeIn from "./FadeIn";
import { SKILLS } from "../data";
import "./Skills.css";

export default function Skills() {
    return (
        <section id="skills" className="skills">
            <div className="skills__glow" />
            <FadeIn>
                <p className="section-label">02. Skills</p>
                <h2 className="section-title">Technical Arsenal</h2>
            </FadeIn>
            <div className="skills__grid">
                {Object.entries(SKILLS).map(([cat, items], i) => (
                    <FadeIn key={cat} delay={i * 0.08}>
                        <div className="card skills__card">
                            <h3 className="skills__category">{cat}</h3>
                            <div className="skills__tags">
                                {items.map((item) => (
                                    <span key={item} className="skills__tag">{item}</span>
                                ))}
                            </div>
                        </div>
                    </FadeIn>
                ))}
            </div>
        </section>
    );
}
