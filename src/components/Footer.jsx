import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { personalInfo } from "../data/portfolioData";

const socialIconMap = {
  linkedin: FaLinkedinIn,
  github: FaGithub,
  leetcode: SiLeetcode,
};

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 420);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <footer className="footer">
        <div className="container footer-inner">
          <div>
            <p className="footer-credit">
              Designed &amp; Developed by {personalInfo.fullName}
            </p>
            <p className="footer-copy">
              &copy; {CURRENT_YEAR} {personalInfo.fullName}. All rights reserved.
            </p>
          </div>

          <div className="footer-socials" aria-label="Footer Social Links">
            {personalInfo.socialLinks.map((social) => {
              const IconComponent = socialIconMap[social.id];
              return (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon-link"
                  aria-label={`${social.name} profile`}
                  title={social.name}
                >
                  <IconComponent size={17} aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>
      </footer>

      {showTop && (
        <button
          type="button"
          className="back-to-top"
          onClick={scrollToTop}
          aria-label="Back to top"
          title="Back to top"
        >
          <ArrowUp size={20} aria-hidden="true" />
        </button>
      )}
    </>
  );
}
