import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { navLinks, personalInfo } from "../data/portfolioData";

export default function Navbar({ activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="container navbar-inner">
        <a href="#home" className="nav-logo" aria-label={`${personalInfo.brandName} Home`}>
          <span>{personalInfo.brandName}</span>
        </a>

        <nav className="nav-links" aria-label="Primary Navigation">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`nav-link ${activeSection === link.id ? "active" : ""}`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a
            href={personalInfo.resumeUrl}
            download={personalInfo.resumeFileName}
            className="btn btn-primary btn-sm btn-desktop-resume"
          >
            <Download size={16} aria-hidden="true" />
            <span>Download Resume</span>
          </a>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-navigation-drawer"
          className="mobile-drawer"
          aria-label="Mobile Navigation"
        >
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`nav-link ${activeSection === link.id ? "active" : ""}`}
              onClick={handleNavClick}
            >
              {link.label}
            </a>
          ))}
          <a
            href={personalInfo.resumeUrl}
            download={personalInfo.resumeFileName}
            className="btn btn-primary"
            onClick={handleNavClick}
          >
            <Download size={17} aria-hidden="true" />
            <span>Download Resume</span>
          </a>
        </nav>
      )}
    </header>
  );
}
