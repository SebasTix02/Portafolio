import { Heart, ArrowUp, Github, Linkedin } from 'lucide-react';
import { Link as ScrollLink } from 'react-scroll';
import { personalInfo } from '../../data/portfolio';
import { useLanguage } from '../../context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="relative py-16 border-t border-[var(--border)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="font-display font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-accent/[0.04] uppercase tracking-[-0.02em] select-none">
            {personalInfo.name} {personalInfo.lastName}
          </span>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-[var(--text-muted)] flex items-center gap-1">
            © {new Date().getFullYear()} {personalInfo.name} {personalInfo.lastName}.
          </p>

          <div className="flex items-center gap-4">
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors" aria-label="GitHub">
              <Github size={20} />
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="text-[var(--text-muted)] hover:text-[#0A66C2] transition-colors" aria-label="LinkedIn">
              <Linkedin size={20} />
            </a>
          </div>

          <ScrollLink
            to="inicio"
            smooth
            duration={800}
            className="flex items-center gap-2 text-sm text-[var(--text-muted)] hover:text-accent transition-colors cursor-pointer group"
          >
            {t('footer.backToTop')}
            <ArrowUp size={14} className="group-hover:-translate-y-0.5 transition-transform" />
          </ScrollLink>
        </div>
      </div>
    </footer>
  );
}
