import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Certifications from "./components/Certifications";
import Achievements from "./components/Achievements";
import Languages from "./components/Languages";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { navLinks } from "./data/portfolioData";

export default function App() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sectionIds = navLinks.map((link) => link.id);
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const handleScrollHighlight = () => {
      const scrollPosition = window.scrollY + 140;

      // Highlight Contact when near the bottom of the page
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 60
      ) {
        setActiveSection("contact");
        return;
      }

      let current = "home";
      for (const section of sections) {
        if (section.offsetTop <= scrollPosition) {
          current = section.id;
        }
      }
      setActiveSection(current);
    };

    handleScrollHighlight();
    window.addEventListener("scroll", handleScrollHighlight, { passive: true });
    return () => window.removeEventListener("scroll", handleScrollHighlight);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-wrapper">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <div className="ambient-bg" aria-hidden="true">
          <div className="ambient-orb ambient-orb-1" />
          <div className="ambient-orb ambient-orb-2" />
          <div className="ambient-grid" />
        </div>

        <Navbar activeSection={activeSection} />

        <main id="main-content">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Education />
          <Certifications />
          <Achievements />
          <Languages />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
