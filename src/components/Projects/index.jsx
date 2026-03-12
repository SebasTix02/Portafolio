import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { projects } from '../../data/portfolio';
import { SectionHeading, Tag, Badge } from '../ui';
import { useSectionReveal } from '../../hooks/useSectionReveal';
import { useLanguage } from '../../context/LanguageContext';

const typeColors = {
  'Producción': '#10B981',
  'Institucional': '#6366F1',
  'Académico': '#F59E0B',
};

function ProjectCard({ project, index, lang, t }) {
  const cardRef = useRef(null);

  const title = typeof project.title === 'object' ? project.title[lang] : project.title;
  const description = typeof project.description === 'object' ? project.description[lang] : project.description;
  const date = typeof project.date === 'object' ? project.date[lang] : project.date;
  const typeLabel = t(`projects.types.${project.type}`) || project.type;

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(800px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-4px)`;
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (card) card.style.transform = 'perspective(800px) rotateY(0) rotateX(0) translateY(0)';
  };

  return (
    <motion.article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative group rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border)] hover:border-[var(--border-hover)] transition-[border-color] duration-300 overflow-hidden ${
        project.featured ? 'md:col-span-2 md:row-span-2' : ''
      }`}
      style={{ transition: 'transform 0.15s ease-out, border-color 0.3s' }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-accent-cyan/5" />
      </div>

      <span 
        className="absolute top-4 right-4 font-display font-bold text-5xl md:text-6xl text-transparent leading-none pointer-events-none"
        style={{ WebkitTextStroke: '1px var(--text-primary)', opacity: 0.05 }}
      >
        {String(project.id).padStart(2, '0')}
      </span>

      <div className="relative z-10 p-5 md:p-7 flex flex-col h-full">
        <div className="flex flex-wrap items-center gap-3 mb-3">
          <Badge color={typeColors[project.type]}>{typeLabel}</Badge>
          <span className="text-xs font-mono text-[var(--text-muted)]">{date}</span>
        </div>

        <h3 className="font-display text-lg md:text-xl font-bold text-[var(--text-primary)] mb-2 leading-tight">
          {title}
        </h3>

        <p className="text-[var(--text-secondary)] text-sm leading-relaxed flex-1">
          {description}
        </p>

        <div className="flex flex-wrap gap-1.5 mt-4">
          {project.stack.map((tech) => (
            <Tag key={tech}>{tech}</Tag>
          ))}
        </div>

        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 mt-4 text-sm text-accent hover:text-[var(--accent-glow)] transition-colors link-hover"
          >
            {t('projects.viewProject')} <ExternalLink size={13} />
          </a>
        )}
      </div>

      <div className="h-px w-full bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
    </motion.article>
  );
}

export default function Projects() {
  const ref = useSectionReveal();
  const { t, lang } = useLanguage();

  return (
    <section id="proyectos" className="relative py-24 md:py-32" ref={ref}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal-child">
          <SectionHeading number="04" title={t('projects.title')} subtitle={t('projects.subtitle')} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5 reveal-child">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} lang={lang} t={t} />
          ))}
        </div>
      </div>
    </section>
  );
}
