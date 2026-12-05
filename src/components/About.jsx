import { motion } from "framer-motion";
import { Award, Briefcase, Flame, GraduationCap } from "lucide-react";
import { aboutData } from "../data/portfolioData";

const highlightIcons = {
  GraduationCap,
  Award,
  Flame,
  Briefcase,
};

export default function About() {
  return (
    <section id="about" className="section section-alt">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-eyebrow">Who I Am</span>
          <h2 className="section-title">{aboutData.heading}</h2>
        </motion.div>

        <div className="about-grid">
          <motion.div
            className="glass-card about-story"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
          >
            {aboutData.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </motion.div>

          <div className="about-highlights-grid">
            {aboutData.highlights.map((item, idx) => {
              const Icon = highlightIcons[item.icon] || Award;
              return (
                <motion.div
                  key={item.id}
                  className="glass-card highlight-card"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                >
                  <div className="highlight-icon">
                    <Icon size={22} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="highlight-title">{item.title}</h3>
                    <p className="highlight-subtitle">{item.subtitle}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
