import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Github } from 'lucide-react';
import { projects } from '../data/portfolio.js';
import ProjectModal from '../components/ProjectModal.jsx';

/**
 * SELECTED WORKS & ENGINEERING PROTOTYPES (#builds)
 * Sticky-stacking vertical deck where each card's header (index, title, tech stack,
 * and action pill) remains visible above the incoming card as you scroll down,
 * displaying all 3 project screenshots in a bento layout.
 */
export default function BuildsChapter() {
  const [selectedProject, setSelectedProject] = useState(null);
  const reduced = useReducedMotion();
  const activeProjects = projects.filter((p) => p.active);

  return (
    <section id="builds" className="chapter builds-chapter">
      <div className="section-glow section-glow--builds" aria-hidden="true" />
      <div className="builds-header-wrap">
        <div className="chapter-header" style={{ marginBottom: 0 }}>
          <h2 className="chapter-title">Selected works &amp; engineering prototypes</h2>
        </div>
      </div>

      <div className="stack-deck">
        {activeProjects.map((project, idx) => {
          const isPublicRepo = Boolean(project.url && project.url !== '#');
          const shots = project.images || [];
          const num = String(idx + 1).padStart(2, '0');
          return (
            <motion.article
              key={project.title}
              className="project-card stack-card"
              style={{
                '--stack-top': `calc(var(--nav-h) + 0.75rem + ${idx * 58}px)`,
                '--card-accent': project.color,
                zIndex: idx + 1,
              }}
              initial={reduced ? false : { opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Sticky header row: index + title + tech names + action pills */}
              <div className="stack-card-head">
                <div className="stack-card-id">
                  <span className="stack-num">{num}</span>
                  <div className="stack-title-group">
                    <h3 className="stack-title">{project.title}</h3>
                    <p className="stack-tech-line">{project.tech.join(' · ')}</p>
                  </div>
                </div>

                <div className="stack-card-actions">
                  <button
                    type="button"
                    className="stack-pill stack-pill--ghost"
                    onClick={() => setSelectedProject(project)}
                  >
                    Details <ArrowRight size={13} />
                  </button>
                  {isPublicRepo ? (
                    <a
                      className="stack-pill"
                      href={project.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <Github size={13} /> LIVE PROJECT
                    </a>
                  ) : (
                    <span className="stack-pill stack-pill--muted">ACTIVE BUILD</span>
                  )}
                </div>
              </div>

              {/* 3-screenshot bento grid matching the reference */}
              <div className="stack-bento">
                {shots[0] && (
                  <div className="stack-shot stack-shot--main">
                    <img src={shots[0]} alt={`${project.title} preview 1`} loading="lazy" />
                  </div>
                )}
                {shots[1] && (
                  <div className="stack-shot stack-shot--top">
                    <img src={shots[1]} alt={`${project.title} preview 2`} loading="lazy" />
                  </div>
                )}
                {shots[2] && (
                  <div className="stack-shot stack-shot--bottom">
                    <img src={shots[2]} alt={`${project.title} preview 3`} loading="lazy" />
                  </div>
                )}
              </div>

              <p className="stack-desc">{project.description}</p>
            </motion.article>
          );
        })}
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
