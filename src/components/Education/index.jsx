import { m, AnimatePresence } from 'framer-motion';
import { GraduationCap, Award } from 'lucide-react';
import { education, achievements } from '../../data/portfolio';
import { SectionHeading, Badge } from '../ui';
import { useSectionReveal } from '../../hooks/useSectionReveal';
import { useLanguage } from '../../context/LanguageContext';

function EducationCard({ item, index, lang, t }) {
  const degree = typeof item.degree === 'object' ? item.degree[lang] : item.degree;
  const country = typeof item.country === 'object' ? item.country[lang] : item.country;
  const period = typeof item.period === 'object' ? item.period[lang] : item.period;

  return (
    <m.div
      className="relative shimmer-card rounded-2xl glass p-6 group hover:border-[var(--border-hover)] transition-colors"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -4 }}
    >
      <div
        className="absolute top-0 left-0 w-full h-px"
        style={{ background: `linear-gradient(90deg, ${item.color}, transparent)` }}
      />

      <div className="flex items-start gap-4">
        <div
          className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
          style={{ backgroundColor: `${item.color}15`, border: `1px solid ${item.color}30` }}
        >
          <GraduationCap size={18} style={{ color: item.color }} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <span className="text-xs font-mono text-[var(--text-muted)]">{period}</span>
            {item.inProgress && (
              <Badge color={item.color}>{t('education.inProgress')}</Badge>
            )}
          </div>
          <h3 className="font-display text-base md:text-lg font-bold text-[var(--text-primary)] leading-tight">
            {degree}
          </h3>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            {item.institution} · {country}
          </p>
          {item.grade && (
            <p className="text-sm font-mono mt-2" style={{ color: item.color }}>
              {t('education.grade')}: {item.grade}
            </p>
          )}
        </div>
      </div>
    </m.div>
  );
}

export default function Education() {
  const ref = useSectionReveal();
  const { t, lang } = useLanguage();

  return (
    <m.div
      ref={ref}
      id="educacion"
      className="relative py-24 md:py-32"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal-child">
          <SectionHeading number="05" title={t('education.title')} subtitle={t('education.subtitle')} />
        </div>

        <div className="grid md:grid-cols-3 gap-4 md:gap-5 reveal-child">
          {education.map((item, i) => (
            <EducationCard key={item.id} item={item} index={i} lang={lang} t={t} />
          ))}
        </div>

        {achievements.length > 0 && (
          <div className="mt-12 reveal-child">
            <h3 className="text-sm font-mono text-accent mb-4 flex items-center gap-2">
              <Award size={14} />
              {t('education.recognitions')}
            </h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {achievements.map((a, i) => {
                const title = typeof a.title === 'object' ? a.title[lang] : a.title;
                return (
                  <m.div
                    key={i}
                    className="flex items-center gap-3 p-4 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border)] hover:border-[var(--border-hover)] transition-colors"
                    whileHover={{ x: 4 }}
                  >
                    <span className="text-xl">🏆</span>
                    <div>
                      <p className="text-sm font-medium text-[var(--text-primary)]">{title}</p>
                      <p className="text-xs text-[var(--text-muted)]">{a.institution} · {a.date}</p>
                    </div>
                  </m.div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </m.div>
  );
}
