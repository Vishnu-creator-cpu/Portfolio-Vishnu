import { motion } from "framer-motion";
import { ExternalLink, Flame, Sparkles, Trophy } from "lucide-react";
import { achievementsData } from "../data/portfolioData";

const achievementIcons = {
  Flame,
  Trophy,
  Sparkles,
};

export default function Achievements() {
  return (
    <section id="achievements" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-eyebrow">Milestones &amp; Events</span>
          <h2 className="section-title">Achievements &amp; Workshops</h2>
          <p className="section-subtitle">
            Coding consistency, hackathon participation, and industry AI workshop engagement.
          </p>
        </motion.div>

        <div className="achievements-grid">
          {achievementsData.map((item, idx) => {
            const Icon = achievementIcons[item.icon] || Trophy;
            return (
              <motion.article
                key={item.id}
                className="glass-card achievement-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                <div className="achievement-top">
                  <div className={`achievement-icon ${item.accent}`}>
                    <Icon size={22} aria-hidden="true" />
                  </div>
                  <span className="achievement-category">{item.category}</span>
                </div>

                <h3 className="achievement-title">{item.title}</h3>
                <p className="achievement-desc">{item.description}</p>

                {item.profileUrl && (
                  <a
                    href={item.profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="achievement-link"
                  >
                    <span>View LeetCode Profile</span>
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
