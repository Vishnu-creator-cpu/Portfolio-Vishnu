import { motion } from "framer-motion";
import { CheckCircle2, ExternalLink, Layers } from "lucide-react";
import { projectsData } from "../data/portfolioData";

function ComplaintWorkflowIllustration() {
  return (
    <div className="project-illustration-wrapper">
      <svg
        viewBox="0 0 460 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Illustration of Smart Complaint Management System workflow"
      >
        <defs>
          <linearGradient id="projGrad" x1="0" y1="0" x2="460" y2="320" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>
        </defs>

        {/* Window Frame */}
        <rect x="10" y="10" width="440" height="300" rx="16" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
        <rect x="10" y="10" width="440" height="38" rx="16" fill="#f1f5f9" />
        <circle cx="32" cy="29" r="5" fill="#ef4444" fillOpacity="0.85" />
        <circle cx="48" cy="29" r="5" fill="#f59e0b" fillOpacity="0.85" />
        <circle cx="64" cy="29" r="5" fill="#22c55e" fillOpacity="0.85" />
        <rect x="145" y="21" width="170" height="16" rx="8" fill="#e2e8f0" />
        <text x="230" y="32" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="600" fill="#334155">
          Complaint Workflow Portal
        </text>

        {/* Summary Stat Cards */}
        <rect x="28" y="66" width="126" height="58" rx="10" fill="#f8fafc" stroke="#7c3aed" strokeOpacity="0.35" />
        <text x="42" y="88" fontFamily="Inter, sans-serif" fontSize="10" fontWeight="600" fill="#475569">Registered</text>
        <text x="42" y="109" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="15" fontWeight="700" fill="#5b21b6">Submitted</text>

        <rect x="167" y="66" width="126" height="58" rx="10" fill="#f8fafc" stroke="#2563eb" strokeOpacity="0.35" />
        <text x="181" y="88" fontFamily="Inter, sans-serif" fontSize="10" fontWeight="600" fill="#475569">Categorized</text>
        <text x="181" y="109" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="15" fontWeight="700" fill="#1d4ed8">In Review</text>

        <rect x="306" y="66" width="126" height="58" rx="10" fill="#f8fafc" stroke="#16a34a" strokeOpacity="0.35" />
        <text x="320" y="88" fontFamily="Inter, sans-serif" fontSize="10" fontWeight="600" fill="#475569">Admin Action</text>
        <text x="320" y="109" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="15" fontWeight="700" fill="#15803d">Resolved</text>

        {/* Ticket Rows */}
        <rect x="28" y="144" width="404" height="44" rx="10" fill="#f8fafc" stroke="#e2e8f0" />
        <circle cx="48" cy="166" r="6" fill="#7c3aed" />
        <rect x="66" y="158" width="150" height="7" rx="3.5" fill="#334155" fillOpacity="0.75" />
        <rect x="66" y="170" width="98" height="5" rx="2.5" fill="#94a3b8" />
        <rect x="336" y="156" width="80" height="20" rx="10" fill="#7c3aed" fillOpacity="0.12" />
        <text x="376" y="169" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="9.5" fontWeight="700" fill="#5b21b6">
          Registered
        </text>

        <rect x="28" y="198" width="404" height="44" rx="10" fill="#f8fafc" stroke="#e2e8f0" />
        <circle cx="48" cy="220" r="6" fill="#2563eb" />
        <rect x="66" y="212" width="175" height="7" rx="3.5" fill="#334155" fillOpacity="0.75" />
        <rect x="66" y="224" width="115" height="5" rx="2.5" fill="#94a3b8" />
        <rect x="336" y="210" width="80" height="20" rx="10" fill="#2563eb" fillOpacity="0.12" />
        <text x="376" y="223" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="9.5" fontWeight="700" fill="#1d4ed8">
          Tracking
        </text>

        <rect x="28" y="252" width="404" height="44" rx="10" fill="#f8fafc" stroke="#e2e8f0" />
        <circle cx="48" cy="274" r="6" fill="#16a34a" />
        <rect x="66" y="266" width="140" height="7" rx="3.5" fill="#334155" fillOpacity="0.75" />
        <rect x="66" y="278" width="108" height="5" rx="2.5" fill="#94a3b8" />
        <rect x="336" y="264" width="80" height="20" rx="10" fill="#16a34a" fillOpacity="0.12" />
        <text x="376" y="277" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="9.5" fontWeight="700" fill="#15803d">
          Resolved
        </text>
      </svg>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section section-alt">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-eyebrow">Featured Work</span>
          <h2 className="section-title">Projects</h2>
          <p className="section-subtitle">
            Structured software design focused on real-world workflows, transparency, and practical usability.
          </p>
        </motion.div>

        {projectsData.map((project) => (
          <motion.article
            key={project.id}
            className="glass-card project-showcase-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55 }}
          >
            <ComplaintWorkflowIllustration />

            <div className="project-content">
              <span className="project-tag-label">
                <Layers size={14} aria-hidden="true" />
                <span>{project.subtitle}</span>
              </span>

              <h3 className="project-title">{project.title}</h3>

              <div className="project-description-list">
                {project.description.map((line, index) => (
                  <p key={index}>{line}</p>
                ))}
              </div>

              <div className="project-features" aria-label="Proposed System Features">
                {project.workflowHighlights.map((feature) => (
                  <span key={feature} className="project-feature-chip">
                    <CheckCircle2 size={14} aria-hidden="true" />
                    <span>{feature}</span>
                  </span>
                ))}
              </div>

              {project.technologies.length > 0 && (
                <div className="skill-pills" aria-label="Technologies Used">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="skill-pill">
                      {tech}
                    </span>
                  ))}
                </div>
              )}

              {project.projectUrl && (
                <div className="project-actions">
                  <a
                    href={project.projectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm"
                  >
                    <span>View Project</span>
                    <ExternalLink size={15} aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
