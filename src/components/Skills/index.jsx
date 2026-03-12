import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LayoutGrid, BarChart3, Network } from 'lucide-react';
import { skills } from '../../data/portfolio';
import { SectionHeading } from '../ui';
import { Tooltip } from 'react-tooltip';
import { useSectionReveal } from '../../hooks/useSectionReveal';
import { useLanguage } from '../../context/LanguageContext';
import SkillGraph from './SkillGraph';

gsap.registerPlugin(ScrollTrigger);

function SkillBar({ skill, index }) {
  const barRef = useRef(null);
  const numRef = useRef(null);

  useEffect(() => {
    const bar = barRef.current;
    const num = numRef.current;
    if (!bar || !num) return;

    const trigger = ScrollTrigger.create({
      trigger: bar,
      start: 'top 90%',
      once: true,
      onEnter: () => {
        gsap.fromTo(bar,
          { width: '0%' },
          { width: `${skill.level}%`, duration: 1.2, delay: index * 0.08, ease: 'power2.out' }
        );
        gsap.fromTo(num,
          { innerText: 0 },
          {
            innerText: skill.level,
            duration: 1.2,
            delay: index * 0.08,
            ease: 'power2.out',
            snap: { innerText: 1 },
            onUpdate: function () {
              num.textContent = Math.round(this.targets()[0].innerText) + '%';
            },
          }
        );
      },
    });

    return () => trigger.kill();
  }, [skill.level, index]);

  return (
    <div className="group">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-lg">{skill.icon}</span>
          <span className="text-sm font-medium text-[var(--text-primary)]">{skill.name}</span>
        </div>
        <span ref={numRef} className="text-xs font-mono text-accent">0%</span>
      </div>
      <div className="h-1.5 bg-[var(--bg-tertiary)] rounded-full overflow-hidden">
        <div
          ref={barRef}
          className="h-full rounded-full relative"
          style={{
            width: '0%',
            background: 'linear-gradient(90deg, var(--accent-primary), var(--accent-glow))',
          }}
        >
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[var(--accent-glow)] shadow-[0_0_8px_var(--accent-glow)]" />
        </div>
      </div>
    </div>
  );
}

function SkillBadge({ skill, lang }) {
  return (
    <motion.div
      data-tooltip-id="skill-tip"
      data-tooltip-content={`${skill.name} — ${skill.level}% ${lang === 'es' ? 'de dominio' : 'proficiency'}`}
      className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border)] hover:border-[var(--border-hover)] transition-all cursor-default group"
      whileHover={{ y: -2, scale: 1.03 }}
    >
      <span className="text-lg">{skill.icon}</span>
      <span className="text-sm font-medium text-[var(--text-primary)]">{skill.name}</span>
      <span className="text-xs font-mono text-[var(--text-muted)] group-hover:text-accent transition-colors">{skill.level}%</span>
    </motion.div>
  );
}

export default function Skills() {
  const [viewMode, setViewMode] = useState('bars');
  const ref = useSectionReveal();
  const { t, lang } = useLanguage();

  return (
    <section id="habilidades" className="relative py-24 md:py-32" ref={ref}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12 md:mb-16 reveal-child">
          <SectionHeading number="02" title={t('skills.title')} subtitle={t('skills.subtitle')} />
          <div className="flex items-center gap-1 p-1 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border)]">
            <button
              onClick={() => setViewMode('bars')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all cursor-pointer ${
                viewMode === 'bars' ? 'bg-accent text-white' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <BarChart3 size={14} /> {t('skills.bars')}
            </button>
            <button
              onClick={() => setViewMode('badges')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all cursor-pointer ${
                viewMode === 'badges' ? 'bg-accent text-white' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <LayoutGrid size={14} /> {t('skills.badges')}
            </button>
            <button
              onClick={() => setViewMode('graph')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all cursor-pointer ${
                viewMode === 'graph' ? 'bg-accent text-white' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Network size={14} /> {lang === 'es' ? 'Grafo' : 'Graph'}
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {viewMode === 'bars' && (
            <motion.div
              key="bars"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-10"
            >
              {skills.map((group) => (
                <div key={typeof group.category === 'object' ? group.category.es : group.category} className="reveal-child">
                  <h3 className="text-sm font-mono text-accent mb-4 flex items-center gap-2">
                    <span className="w-8 h-px bg-accent/40" />
                    {typeof group.category === 'object' ? group.category[lang] : group.category}
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
                    {group.items.map((skill, i) => (
                      <SkillBar key={skill.name} skill={skill} index={i} />
                    ))}
                  </div>
                </div>
              ))}
            </motion.div>
          )}
          
          {viewMode === 'badges' && (
            <motion.div
              key="badges"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-8"
            >
              {skills.map((group) => (
                <div key={typeof group.category === 'object' ? group.category.es : group.category} className="reveal-child">
                  <h3 className="text-sm font-mono text-accent mb-4 flex items-center gap-2">
                    <span className="w-8 h-px bg-accent/40" />
                    {typeof group.category === 'object' ? group.category[lang] : group.category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <SkillBadge key={skill.name} skill={skill} lang={lang} />
                    ))}
                  </div>
                </div>
              ))}
              <Tooltip id="skill-tip" className="!bg-[var(--bg-secondary)] !text-[var(--text-primary)] !text-xs !font-mono !border !border-[var(--border)] !rounded-lg" />
            </motion.div>
          )}

          {viewMode === 'graph' && (
            <motion.div
              key="graph"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="reveal-child"
            >
              <SkillGraph />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
