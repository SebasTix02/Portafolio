import { motion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';
import { certifications } from '../../data/portfolio';
import { SectionHeading } from '../ui';
import { useSectionReveal } from '../../hooks/useSectionReveal';
import { useLanguage } from '../../context/LanguageContext';

export default function Certifications() {
  const ref = useSectionReveal();
  const { t } = useLanguage();

  return (
    <section className="relative py-24 md:py-32" ref={ref}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal-child">
          <SectionHeading number="06" title={t('certifications.title')} subtitle={t('certifications.subtitle')} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4 reveal-child">
          {certifications.map((cert, i) => (
            <motion.div
              key={i}
              className="shimmer-card relative rounded-xl glass p-4 group hover:border-[var(--border-hover)] transition-colors"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              whileHover={{ y: -3 }}
            >
              <div
                className="absolute top-0 left-4 right-4 h-px"
                style={{ background: `linear-gradient(90deg, transparent, ${cert.color}60, transparent)` }}
              />

              <div className="flex items-start gap-3">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                  style={{ backgroundColor: `${cert.color}15`, border: `1px solid ${cert.color}25` }}
                >
                  <ShieldCheck size={14} style={{ color: cert.color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium text-[var(--text-primary)] leading-tight">{cert.name}</h4>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs font-medium" style={{ color: cert.color }}>{cert.issuer}</span>
                    <span className="text-xs text-[var(--text-muted)]">· {cert.date}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
