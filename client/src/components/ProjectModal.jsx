import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { CheckCircle2, Github, X } from 'lucide-react';
import ProjectVisual from './ProjectVisual.jsx';

/**
 * ProjectModal — accessible case-study drawer/modal displaying verified project details.
 */
export default function ProjectModal({ project, onClose }) {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!project) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
        >
          <motion.div
            className="modal-panel"
            initial={reduced ? false : { opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              aria-label="Close project details"
              onClick={onClose}
            >
              <X size={20} />
            </button>

            <ProjectVisual
              images={project.images}
              activeIndex={0}
              color={project.color}
              title={project.title}
            />

            <div className="modal-body">
              <span className="modal-category">{project.category}</span>
              <h3 id="project-modal-title" className="modal-title">{project.title}</h3>
              <p className="modal-desc">{project.description}</p>

              {project.highlights?.length > 0 && (
                <div className="modal-highlights">
                  <h4>Key Capabilities</h4>
                  <ul>
                    {project.highlights.map((item) => (
                      <li key={item}>
                        <CheckCircle2 size={15} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="modal-tech">
                {project.tech.map((t) => (
                  <span key={t} className="project-tag">{t}</span>
                ))}
              </div>

              <div className="modal-actions">
                {project.url && project.url !== '#' ? (
                  <a
                    className="btn-primary"
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Github size={16} /> View on GitHub
                  </a>
                ) : (
                  <span className="project-link disabled">
                    <Github size={15} /> Private / Local Build
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

