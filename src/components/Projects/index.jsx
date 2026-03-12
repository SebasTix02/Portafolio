import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { projects } from '../../data/portfolio';
import { SectionHeading, Tag, Badge } from '../ui';
import { useSectionReveal } from '../../hooks/useSectionReveal';
import { useLanguage } from '../../context/LanguageContext';

import Card3D from './Card3D';

export default function Projects() {
  const ref = useSectionReveal();
  const { t, lang } = useLanguage();

  return (
    <section id="proyectos" className="relative py-24 md:py-32" ref={ref}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal-child">
          <SectionHeading number="04" title={t('projects.title')} subtitle={t('projects.subtitle')} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-[repeat(auto-fit,minmax(320px,1fr))] auto-rows-fr gap-4 md:gap-5 reveal-child">
          {projects.map((project, i) => (
            <Card3D key={project.id} project={project} index={i} lang={lang} t={t} />
          ))}
        </div>
      </div>
    </section>
  );
}
