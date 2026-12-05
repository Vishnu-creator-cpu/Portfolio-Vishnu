import { motion } from "framer-motion";
import { Award, CheckCircle } from "lucide-react";
import { certificationsData } from "../data/portfolioData";

export default function Certifications() {
  return (
    <section id="certifications" className="section section-alt">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-eyebrow">Verified Learning</span>
          <h2 className="section-title">Certifications</h2>
          <p className="section-subtitle">
            Continuous learning credentials across programming, IoT fundamentals, and industry platforms.
          </p>
        </motion.div>

        <div className="certifications-grid">
          {certificationsData.map((cert, idx) => (
            <motion.article
              key={cert.id}
              className="glass-card cert-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
            >
              <div className="cert-header">
                <div className="cert-icon">
                  <Award size={22} aria-hidden="true" />
                </div>
                <span className="cert-badge">{cert.badge}</span>
              </div>

              <div>
                <h3 className="cert-title">{cert.title}</h3>
                <p className="cert-issuer">{cert.issuer}</p>
              </div>

              {cert.topics.length > 0 && (
                <ul className="cert-topics" aria-label={`Topics covered in ${cert.title}`}>
                  {cert.topics.map((topic) => (
                    <li key={topic} className="cert-topic-chip">
                      <CheckCircle
                        size={12}
                        aria-hidden="true"
                        style={{ display: "inline", marginRight: "6px", verticalAlign: "-1px", color: "#5b21b6" }}
                      />
                      {topic}
                    </li>
                  ))}
                </ul>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
