import { useState, useEffect } from "react";
import { STATS } from "../data";
import "./Hero.css";

export default function Hero() {
    const words = ["CS graduate", "Full stack developer", "AI enthusiastic"];
    const [typed, setTyped] = useState("");
    const [wi, setWi] = useState(0);
    const [ci, setCi] = useState(0);
    const [del, setDel] = useState(false);

    useEffect(() => {
        const timeout = setTimeout(() => {
            const word = words[wi];
            if (!del) {
                setTyped(word.slice(0, ci + 1));
                if (ci + 1 === word.length) {
                    setTimeout(() => setDel(true), 1600);
                } else {
                    setCi((c) => c + 1);
                }
            } else {
                setTyped(word.slice(0, ci - 1));
                if (ci - 1 === 0) {
                    setDel(false);
                    setWi((w) => (w + 1) % words.length);
                    setCi(0);
                } else {
                    setCi((c) => c - 1);
                }
            }
        }, del ? 50 : 90);
        return () => clearTimeout(timeout);
    }, [typed, del, ci, wi]);

    return (
        <section id="about" className="hero">
            <div className="hero__grid-bg" />
            <div className="hero__glow" />

            <div className="hero__content">
                <p className="hero__greeting">{">"} hello, world</p>
                <div className="hero__title-wrapper">
                    <h1 className="hero__name">
                        Antor<br />Chakraborty
                    </h1>
                    <div className="hero__photo-container">
                        <img
                            src="antu_mama.png"
                            alt="Antor Chakraborty"
                            className="hero__photo"
                        />
                    </div>
                </div>
                <div className="hero__typing">
                    {typed}<span className="hero__cursor">|</span>
                </div>
                <p className="hero__desc">
                    CS graduate from Northern University Bangladesh with a passion for full-stack and software development — designing efficient architectures, writing clean code, and shipping products that create tangible impact.
                </p>
                <div className="hero__actions">
                    <a href="mailto:antorchakraborty2001@gmail.com" className="hero__btn-primary">
                        Get in Touch
                    </a>
                    <a
                        href="https://www.linkedin.com/in/antor-chakraborty-a8a9192b5/"
                        target="_blank"
                        rel="noreferrer"
                        className="hero__btn-secondary"
                    >
                        LinkedIn ↗
                    </a>
                </div>
                <div className="hero__stats">
                    {STATS.map(([num, label]) => (
                        <div key={label}>
                            <div className="hero__stat-num">{num}</div>
                            <div className="hero__stat-label">{label}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
