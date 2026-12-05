import { motion } from "framer-motion";
import { Mail, MapPin, Phone, User } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { contactData, personalInfo } from "../data/portfolioData";

const socialIconMap = {
  linkedin: FaLinkedinIn,
  github: FaGithub,
  leetcode: SiLeetcode,
};

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-eyebrow">Get In Touch</span>
          <h2 className="section-title">{contactData.heading}</h2>
          <p className="section-subtitle">{contactData.subheading}</p>
        </motion.div>

        <motion.div
          className="contact-panel"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <div className="contact-cards-grid">
            <div className="glass-card contact-info-card">
              <div className="contact-info-icon">
                <User size={20} aria-hidden="true" />
              </div>
              <div>
                <div className="contact-info-label">Name</div>
                <div className="contact-info-value">{personalInfo.fullName}</div>
              </div>
            </div>

            <div className="glass-card contact-info-card">
              <div className="contact-info-icon">
                <MapPin size={20} aria-hidden="true" />
              </div>
              <div>
                <div className="contact-info-label">Location</div>
                <div className="contact-info-value">{personalInfo.location}</div>
              </div>
            </div>

            <a
              href={`mailto:${personalInfo.email}`}
              className="glass-card contact-info-card"
            >
              <div className="contact-info-icon">
                <Mail size={20} aria-hidden="true" />
              </div>
              <div>
                <div className="contact-info-label">Email</div>
                <div className="contact-info-value">{personalInfo.email}</div>
              </div>
            </a>

            <a
              href={`tel:${personalInfo.phone.replace(/\s+/g, "")}`}
              className="glass-card contact-info-card"
            >
              <div className="contact-info-icon">
                <Phone size={20} aria-hidden="true" />
              </div>
              <div>
                <div className="contact-info-label">Phone</div>
                <div className="contact-info-value">{personalInfo.phone}</div>
              </div>
            </a>
          </div>

          <div className="contact-actions-row">
            <a
              href={`mailto:${personalInfo.email}?subject=Opportunity%20for%20Vishnuprasath%20S`}
              className="btn btn-primary"
            >
              <Mail size={18} aria-hidden="true" />
              <span>Email Me</span>
            </a>

            <div className="contact-socials-group">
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
          </div>
        </motion.div>
      </div>
    </section>
  );
}
