import { motion } from "framer-motion";
import { Calendar, GraduationCap, MapPin } from "lucide-react";
import { educationData } from "../data/portfolioData";

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-eyebrow">Academic Background</span>
          <h2 className="section-title">Education</h2>
          <p className="section-subtitle">
            Academic foundation in Information Technology, mathematics, and core computer science.
          </p>
        </motion.div>

        <div className="timeline">
          {educationData.map((edu, idx) => (
            <motion.div
              key={edu.id}
              className="timeline-item"
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
            >
              <div className="timeline-dot" aria-hidden="true">
                <span className="timeline-dot-inner" />
              </div>

              <article className="glass-card education-card">
                <div className="education-top">
                  <div>
                    <h3 className="education-institution">{edu.institution}</h3>
                    <p className="education-degree">{edu.degree}</p>
                  </div>
                  <span className="education-score-pill">{edu.score}</span>
                </div>

                <div className="education-meta">
                  {edu.location && (
                    <span className="education-meta-item">
                      <MapPin size={15} aria-hidden="true" />
                      <span>{edu.location}</span>
                    </span>
                  )}
                  <span className="education-meta-item">
                    {edu.current ? (
                      <GraduationCap size={15} aria-hidden="true" />
                    ) : (
                      <Calendar size={15} aria-hidden="true" />
                    )}
                    <span>{edu.duration}</span>
                  </span>
                </div>
              </article>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
