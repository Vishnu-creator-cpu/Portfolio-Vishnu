import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Mail, MapPin } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import profilePhoto from "../assets/profile.jpg";
import { personalInfo } from "../data/portfolioData";

const socialIconMap = {
  linkedin: FaLinkedinIn,
  github: FaGithub,
  leetcode: SiLeetcode,
};

export default function Hero() {
  const roles = personalInfo.animatedTitles;
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const isPauseBeforeDelete = !isDeleting && displayedText.length === currentRole.length;
    const delay = isPauseBeforeDelete ? 1400 : isDeleting ? 45 : 85;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (displayedText.length < currentRole.length) {
          setDisplayedText(currentRole.slice(0, displayedText.length + 1));
        } else {
          setIsDeleting(true);
        }
      } else if (displayedText.length > 0) {
        setDisplayedText(currentRole.slice(0, displayedText.length - 1));
      } else {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, roleIndex, roles]);

  return (
    <section id="home" className="hero-section">
      <div className="container hero-grid">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="hero-badge">
            <span className="hero-badge-dot" aria-hidden="true" />
            <span>Open to Software Development Internships</span>
          </div>

          <h1 className="hero-heading">
            Hi, I&apos;m{" "}
            <span className="gradient-text">{personalInfo.fullName}</span>
          </h1>

          <p className="hero-title-static">{personalInfo.title}</p>

          <div className="hero-animated-line" aria-live="polite">
            <span>&gt;</span>
            <span>{displayedText}</span>
            <span className="hero-cursor" aria-hidden="true" />
          </div>

          <p className="hero-intro">{personalInfo.heroIntro}</p>

          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary">
              <span>Explore My Work</span>
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a href="#contact" className="btn btn-secondary">
              <Mail size={18} aria-hidden="true" />
              <span>Contact Me</span>
            </a>
          </div>

          <div className="hero-socials">
            <span className="hero-socials-label">Find me on:</span>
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
                  <IconComponent size={18} aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.12, ease: "easeOut" }}
        >
          <div className="profile-frame">
            <div className="profile-avatar-box">
              <img
                src={profilePhoto}
                alt={`${personalInfo.fullName} profile photo`}
                className="profile-photo"
              />
            </div>

            <div className="profile-meta-bar">
              <div>
                <div className="profile-meta-title">{personalInfo.fullName}</div>
                <div className="profile-meta-sub" style={{ display: "flex", alignItems: "center", gap: "4px", marginTop: "2px" }}>
                  <MapPin size={12} aria-hidden="true" />
                  <span>{personalInfo.location}</span>
                </div>
              </div>
              <span className="profile-status-pill">B.Tech IT &apos;28</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
