import { motion, useReducedMotion } from 'motion/react';
import { Code2, Cpu, Database, Globe, Layers, Server, Wrench } from 'lucide-react';
import { skills } from '../data/portfolio.js';

const categoryIcons = {
  'Programming Languages': Code2,
  Frontend: Globe,
  Backend: Server,
  Databases: Database,
  'Development Tools': Wrench,
  'Other Technologies': Cpu,
};

/**
 * TECHNOLOGIES & ENGINEERING STACK (#arsenal)
 * Full-width multi-row continuous floating marquee showcasing the 6 large
 * skill category containers in staggered opposing motion.
 */
export default function ArsenalChapter() {
  const reduced = useReducedMotion();

  const rowA = [skills[0], skills[1], skills[2]];
  const rowB = [skills[3], skills[4], skills[5]];
  const rowC = [skills[1], skills[4], skills[0], skills[3]];

  const renderCard = (group, keyPrefix, idx, isPrimary) => {
    const Icon = categoryIcons[group.category] || Layers;
    return (
      <article
        className={`arsenal-float-card${isPrimary ? ' skill-category-card skill-card' : ''}`}
        key={`${keyPrefix}-${group.category}-${idx}`}
      >
        <div className="arsenal-float-icon" aria-hidden="true">
          <Icon size={24} />
        </div>
        <div className="arsenal-float-body">
          <h3 className="arsenal-float-title">{group.category}</h3>
          <div className="skill-tags">
            {group.items.map((item) => (
              <span className="skill-tag" key={item}>{item}</span>
            ))}
          </div>
        </div>
      </article>
    );
  };

  return (
    <motion.section
      id="arsenal"
      className="chapter arsenal-chapter arsenal-fullwidth"
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.55 }}
    >
      <div className="section-glow section-glow--arsenal" aria-hidden="true" />
      <div className="arsenal-header-wrap">
        <div className="chapter-header" style={{ marginBottom: '2.5rem' }}>
          <h2 className="chapter-title">Technologies &amp; engineering stack</h2>
        </div>
      </div>

      <div className="arsenal-wall">
        {/* Row 1: Right to Left (first 3 primary skill cards) */}
        <div className="arsenal-marquee-row">
          <div className="arsenal-marquee-track">
            {rowA.map((g, i) => renderCard(g, 'r1a', i, true))}
            {rowA.map((g, i) => renderCard(g, 'r1b', i, false))}
          </div>
        </div>

        {/* Row 2: Left to Right (remaining 3 primary skill cards) */}
        <div className="arsenal-marquee-row">
          <div className="arsenal-marquee-track arsenal-marquee-track--reverse">
            {rowB.map((g, i) => renderCard(g, 'r2a', i, true))}
            {rowB.map((g, i) => renderCard(g, 'r2b', i, false))}
          </div>
        </div>

        {/* Row 3: Right to Left (staggered visual coverage) */}
        <div className="arsenal-marquee-row" aria-hidden="true">
          <div className="arsenal-marquee-track arsenal-marquee-track--slow">
            {rowC.map((g, i) => renderCard(g, 'r3a', i, false))}
            {rowC.map((g, i) => renderCard(g, 'r3b', i, false))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
