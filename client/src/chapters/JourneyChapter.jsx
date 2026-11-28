import { useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ArrowRight, Award } from 'lucide-react';
import { certifications, education, experience } from '../data/portfolio.js';

/**
 * CHAPTER 05 — THE JOURNEY (#journey)
 * Scrubbed vertical progression timeline uniting SSIET B.E. CSE education,
 * verified development milestones, HACKSPRINT'26, and NPTEL Cloud Computing Elite.
 */
export default function JourneyChapter() {
  const sectionRef = useRef(null);
  const progressRef = useRef(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced || typeof window.matchMedia !== 'function' || !progressRef.current) return undefined;
      gsap.fromTo(
        progressRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            end: 'bottom 65%',
            scrub: 0.45,
          },
        },
      );
      return undefined;
    },
    { scope: sectionRef, dependencies: [reduced] },
  );

  return (
    <section id="journey" ref={sectionRef} className="chapter journey-chapter">
      <div className="section-glow section-glow--journey" aria-hidden="true" />
      <div className="chapter-header">
        <h2 className="chapter-title">Education, milestones &amp; credentials</h2>
      </div>

      <div className="timeline">
        <div className="timeline-track" aria-hidden="true">
          <div ref={progressRef} className="timeline-progress" />
        </div>

        {education.map((item) => (
          <motion.div
            className="timeline-item"
            key={`edu-${item.id}`}
            initial={reduced ? false : { opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
          >
            <div className="timeline-dot" aria-hidden="true" />
            <article className="timeline-card">
              <div>
                <span className="timeline-period">{item.period}</span>
                <span className="timeline-type-badge">Education</span>
              </div>
              <h3 className="timeline-title">{item.degree}</h3>
              <p className="timeline-sub">{item.institution}</p>
            </article>
          </motion.div>
        ))}

        {experience.map((item, idx) => (
          <motion.div
            className="timeline-item"
            key={`exp-${item.id}`}
            initial={reduced ? false : { opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: idx * 0.08 }}
          >
            <div className="timeline-dot" aria-hidden="true" />
            <article className="timeline-card">
              <div>
                <span className="timeline-period">{item.period}</span>
                {item.type && <span className="timeline-type-badge">{item.type}</span>}
              </div>
              <h3 className="timeline-title">{item.role}</h3>
              <p className="timeline-sub">{item.company}</p>
              <p className="experience-desc">{item.description}</p>
            </article>
          </motion.div>
        ))}
      </div>

      <div className="cert-grid">
        {certifications.map((cert, idx) => (
          <motion.article
            className="cert-card"
            key={cert.id}
            initial={reduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
          >
            <a
              className="cert-thumb"
              href={cert.image}
              target="_blank"
              rel="noreferrer"
              aria-label={`View ${cert.title} certificate`}
            >
              <img src={cert.image} alt={cert.title} loading="lazy" />
            </a>
            <div className="cert-body">
              <span className="cert-period"><Award size={13} /> {cert.period}</span>
              <h3 className="cert-title">{cert.title}</h3>
              <p className="cert-issuer">{cert.issuer}</p>
              <p className="cert-details">{cert.details}</p>
              <a className="cert-link" href={cert.image} target="_blank" rel="noreferrer">
                View certificate <ArrowRight size={13} />
              </a>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

