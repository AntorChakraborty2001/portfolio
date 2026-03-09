import { useState, useEffect } from "react";
import { NAV_LINKS } from "./data";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Leadership from "./components/Leadership";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [active, setActive] = useState("About");

  useEffect(() => {
    const handleScroll = () => {
      const sections = NAV_LINKS.map((l) =>
        document.getElementById(l.toLowerCase())
      );
      for (let i = sections.length - 1; i >= 0; i--) {
        if (sections[i] && window.scrollY >= sections[i].offsetTop - 120) {
          setActive(NAV_LINKS[i]);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div style={{ background: "var(--color-bg)", minHeight: "100vh" }}>
      <Navbar active={active} setActive={setActive} />
      <Hero />
      <div style={{ maxWidth: "var(--max-width)", margin: "0 auto" }}>
        <Skills />
        <Projects />
        <Leadership />
        <Contact />
      </div>
      <Footer />
    </div>
  );
}
