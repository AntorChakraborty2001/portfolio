import { useState, useEffect } from "react";
import { NAV_LINKS } from "../data";
import "./Navbar.css";

export default function Navbar({ active, setActive }) {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const fn = () => setScrolled(window.scrollY > 40);
        window.addEventListener("scroll", fn);
        return () => window.removeEventListener("scroll", fn);
    }, []);

    // Close drawer on resize to desktop
    useEffect(() => {
        const fn = () => { if (window.innerWidth > 768) setOpen(false); };
        window.addEventListener("resize", fn);
        return () => window.removeEventListener("resize", fn);
    }, []);

    const handleNav = (link) => {
        setActive(link);
        setOpen(false);
        document.getElementById(link.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <nav className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
            <span className="navbar__logo">
                AC<span className="navbar__logo-dot">.</span>
            </span>

            {/* Desktop */}
            <ul className="navbar__links">
                {NAV_LINKS.map((l) => (
                    <li key={l}>
                        <button
                            onClick={() => handleNav(l)}
                            className={`navbar__link-btn ${active === l ? "navbar__link-btn--active" : ""}`}
                        >
                            {l}
                        </button>
                    </li>
                ))}
            </ul>

            {/* Hamburger */}
            <button
                onClick={() => setOpen((o) => !o)}
                className={`navbar__hamburger ${open ? "navbar__hamburger--open" : ""}`}
                aria-label="Toggle menu"
            >
                <span className="navbar__hamburger-line" />
                <span className="navbar__hamburger-line" />
                <span className="navbar__hamburger-line" />
            </button>

            {/* Mobile drawer */}
            {open && (
                <div className="navbar__drawer">
                    {NAV_LINKS.map((l) => (
                        <button
                            key={l}
                            onClick={() => handleNav(l)}
                            className={`navbar__drawer-btn ${active === l ? "navbar__drawer-btn--active" : ""}`}
                        >
                            {l}
                        </button>
                    ))}
                </div>
            )}
        </nav>
    );
}
