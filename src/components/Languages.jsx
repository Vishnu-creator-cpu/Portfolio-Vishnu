import { motion } from "framer-motion";
import { Languages as LanguagesIcon } from "lucide-react";
import { languagesData } from "../data/portfolioData";

export default function Languages() {
  return (
    <section id="languages" className="section section-alt">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-eyebrow">Communication</span>
          <h2 className="section-title">Languages</h2>
        </motion.div>

        <div className="languages-grid">
          {languagesData.map((lang, idx) => (
            <motion.div
              key={lang.id}
              className="glass-card language-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
            >
              <div className="language-glyph" aria-hidden="true">
                {lang.nativeScript}
              </div>
              <div>
                <h3 className="language-name">{lang.language}</h3>
                <p className="language-level">
                  <LanguagesIcon
                    size={14}
                    aria-hidden="true"
                    style={{ display: "inline", marginRight: "6px", verticalAlign: "-2px" }}
                  />
                  {lang.proficiency}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
