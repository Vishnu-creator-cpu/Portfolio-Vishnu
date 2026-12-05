import { motion } from "framer-motion";
import {
  Code2,
  Cpu,
  Database,
  Layout,
  Terminal,
  Wrench,
} from "lucide-react";
import {
  FaCss3Alt,
  FaDatabase,
  FaHtml5,
  FaJava,
  FaPython,
  FaReact,
} from "react-icons/fa";
import { SiC, SiCplusplus } from "react-icons/si";
import { TbBinaryTree, TbBrandCSharp, TbBrandVisualStudio } from "react-icons/tb";
import { VscVscode } from "react-icons/vsc";
import { skillCategories } from "../data/portfolioData";

const categoryIcons = {
  Code2,
  Layout,
  Database,
  Cpu,
  Wrench,
};

const skillIcons = {
  c: SiC,
  cpp: SiCplusplus,
  csharp: TbBrandCSharp,
  java: FaJava,
  python: FaPython,
  html: FaHtml5,
  css: FaCss3Alt,
  react: FaReact,
  sql: FaDatabase,
  dbms: Database,
  dsa: TbBinaryTree,
  os: Terminal,
  vscode: VscVscode,
  vs: TbBrandVisualStudio,
};

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-eyebrow">Capabilities</span>
          <h2 className="section-title">Technical Skills</h2>
          <p className="section-subtitle">
            Programming languages, frontend web technologies, database fundamentals, and computer science concepts I work with.
          </p>
        </motion.div>

        <div className="skills-grid">
          {skillCategories.map((group, idx) => {
            const CategoryIcon = categoryIcons[group.icon] || Code2;
            return (
              <motion.article
                key={group.id}
                className="glass-card skill-category-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
              >
                <div className="skill-category-header">
                  <div className="skill-category-icon">
                    <CategoryIcon size={22} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="skill-category-title">{group.category}</h3>
                    <p className="skill-category-desc">{group.description}</p>
                  </div>
                </div>

                <ul className="skill-pills" aria-label={group.category}>
                  {group.skills.map((skill) => {
                    const SkillIcon = skillIcons[skill.iconKey] || Code2;
                    return (
                      <li key={skill.name} className="skill-pill">
                        <span className="skill-pill-icon" aria-hidden="true">
                          <SkillIcon />
                        </span>
                        <span>{skill.name}</span>
                      </li>
                    );
                  })}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
