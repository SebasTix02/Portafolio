import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { experiences } from '../../data/portfolio';
import { SectionHeading, Tag } from '../ui';
import { Briefcase } from 'lucide-react';
import { useSectionReveal } from '../../hooks/useSectionReveal';
import { useLanguage } from '../../context/LanguageContext';

gsap.registerPlugin(ScrollTrigger);

function TimelineNode({ experience, index, isLast, lang }) {
  const nodeRef = useRef(null);
  const cardRef = useRef(null);

  useEffect(() => {
    const node = nodeRef.current;
    const card = cardRef.current;
    if (!node || !card) return;

    const trigger = ScrollTrigger.create({
      trigger: node,
      start: 'top 80%',
      once: true,
      onEnter: () => {
        gsap.fromTo(node, { scale: 0 }, { scale: 1, duration: 0.5, ease: 'back.out(2)' });
        gsap.fromTo(card, { x: -30, opacity: 0 }, { x: 0, opacity: 1, duration: 0.6, delay: 0.2, ease: 'power2.out' });
      },
    });

    return () => trigger.kill();
  }, []);

  const role = typeof experience.role === 'object' ? experience.role[lang] : experience.role;
  const period = typeof experience.period === 'object' ? experience.period[lang] : experience.period;
  const desc = typeof experience.description === 'object' && !Array.isArray(experience.description)
    ? experience.description[lang]
    : experience.description;

  return (
    <div className="relative flex gap-6 md:gap-8">
      <div className="flex flex-col items-center">
        <div
          ref={nodeRef}
          className="relative z-10 w-10 h-10 rounded-full bg-[var(--bg-secondary)] border-2 border-accent flex items-center justify-center shadow-[0_0_16px_rgba(99,102,241,0.25)]"
          style={{ transform: 'scale(0)' }}
        >
          <Briefcase size={16} className="text-accent" />
        </div>
        {!isLast && (
          <div className="w-px flex-1 bg-gradient-to-b from-accent/40 to-transparent min-h-[40px]" />
        )}
      </div>

      <motion.div
        ref={cardRef}
        className="flex-1 pb-10 opacity-0"
        whileHover={{ x: 8 }}
        transition={{ duration: 0.2 }}
      >
        <div className="p-5 md:p-6 rounded-xl bg-[var(--bg-secondary)] border-l-2 border-accent/60 border-t border-r border-b border-t-[var(--border)] border-r-[var(--border)] border-b-[var(--border)] hover:border-l-accent hover:shadow-[inset_0_0_40px_rgba(99,102,241,0.03)] transition-all">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="text-xs font-mono text-accent">{period}</span>
            <span className="text-xs text-[var(--text-muted)]">·</span>
            <span className="text-xs text-[var(--text-muted)]">{experience.location}</span>
          </div>
          <h3 className="font-display text-lg md:text-xl font-bold text-[var(--text-primary)]">
            {role}
          </h3>
          <p className="text-accent/80 text-sm font-medium mt-0.5">{experience.company}</p>

          <ul className="mt-4 space-y-2">
            {desc.map((item, i) => (
              <li key={i} className="flex gap-2 text-sm text-[var(--text-secondary)]">
                <span className="text-accent mt-1 shrink-0">▹</span>
                {item}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-1.5 mt-4">
            {experience.stack.map((tech) => (
              <Tag key={tech}>{tech}</Tag>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

import ScrollStory from './ScrollStory';

export default function Experience() {
  const ref = useSectionReveal();
  const { t, lang } = useLanguage();

  return (
    <section id="experiencia" className="relative py-24 md:py-32" ref={ref}>
      {/* Mobile standard view */}
      <div className="md:hidden max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal-child">
          <SectionHeading number="03" title={t('experience.title')} subtitle={t('experience.subtitle')} />
        </div>
        <div className="reveal-child">
          {experiences.map((exp, i) => (
            <TimelineNode
              key={exp.id}
              experience={exp}
              index={i}
              isLast={i === experiences.length - 1}
              lang={lang}
            />
          ))}
        </div>
      </div>

      {/* Desktop ScrollStory view */}
      <div className="hidden md:block">
        <ScrollStory />
      </div>
    </section>
  );
}
