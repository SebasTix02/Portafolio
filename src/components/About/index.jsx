import { motion } from 'framer-motion';
import { useSectionReveal } from '../../hooks/useSectionReveal';
import { stats } from '../../data/portfolio';
import { useLanguage } from '../../context/LanguageContext';
import { SectionHeading } from '../ui';
import { Code2, Database, LineChart, Layers } from 'lucide-react';

const iconMap = [Code2, Database, LineChart, Layers];

export default function About() {
  const ref = useSectionReveal();
  const { t, lang } = useLanguage();

  return (
    <section id="sobre-mi" className="relative py-24 md:py-32" ref={ref}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal-child">
          <SectionHeading number="01" title={t('about.title')} subtitle={t('about.subtitle')} />
        </div>

        <div className="grid lg:grid-cols-5 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-3 reveal-child">
            <p className="text-[var(--text-secondary)] text-base md:text-lg leading-relaxed">
              {t('about.bio')}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10">
              {stats.map((stat, i) => {
                const Icon = iconMap[i];
                return (
                  <motion.div
                    key={i}
                    className="relative p-4 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border)] group hover:border-[var(--border-hover)] transition-colors"
                    whileHover={{ y: -4 }}
                  >
                    <Icon size={18} className="text-accent mb-2 opacity-60 group-hover:opacity-100 transition-opacity" />
                    <div className="text-2xl md:text-3xl font-display font-bold text-[var(--text-primary)]">
                      {stat.value}
                    </div>
                    <div className="text-xs text-[var(--text-muted)] mt-1 leading-tight">
                      {typeof stat.label === 'object' ? stat.label[lang] : stat.label}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-2 reveal-child">
            <div className="relative p-6 rounded-2xl glass overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-3xl" />
              <div className="relative space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono text-[var(--text-muted)]">
                  <span className="w-3 h-3 rounded-full bg-red-500/80" />
                  <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <span className="w-3 h-3 rounded-full bg-green-500/80" />
                  <span className="ml-2">about.tsx</span>
                </div>
                <pre className="font-mono text-xs md:text-sm text-[var(--text-secondary)] leading-relaxed overflow-x-auto">
{`const developer = {
  rol: "Full Stack Developer",
  especialidad: "BI & Data",
  master: "Big Data (${lang === 'es' ? 'en curso' : 'ongoing'})",
  pasion: "${lang === 'es' ? 'Datos → Decisiones' : 'Data → Decisions'}",
  equipo: true,
  liderazgo: true
};`}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
