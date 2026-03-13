import { useState, useEffect } from 'react';
import { m, AnimatePresence } from 'framer-motion';
import { Link as ScrollLink } from 'react-scroll';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { navLinks, personalInfo } from '../../data/portfolio';
import { useScrollSpy } from '../../hooks/useScrollSpy';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const { t } = useLanguage();
  const isDark = theme === 'dark';

  return (
    <button
      onClick={toggleTheme}
      className="relative w-[52px] h-7 rounded-full p-[3px] transition-colors cursor-pointer"
      style={{ backgroundColor: isDark ? '#6366F1' : '#FCD34D' }}
      title={isDark ? t('theme.switchToLight') : t('theme.switchToDark')}
      aria-label="Toggle theme"
    >
      <m.div
        className="w-[22px] h-[22px] rounded-full bg-white flex items-center justify-center shadow-sm"
        animate={{ x: isDark ? 0 : 22 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      >
        <m.div
          animate={{ rotate: isDark ? 0 : 360 }}
          transition={{ duration: 0.4 }}
        >
          {isDark ? <Moon size={12} className="text-indigo-600" /> : <Sun size={12} className="text-amber-600" />}
        </m.div>
      </m.div>
    </button>
  );
}

function LangToggle() {
  const { lang, toggleLang, t } = useLanguage();

  return (
    <div
      className="flex items-center rounded-full bg-[var(--bg-secondary)] border border-[var(--border)] p-[2px] cursor-pointer"
      title={lang === 'es' ? t('lang.switchToEn') : t('lang.switchToEs')}
    >
      {['es', 'en'].map((l) => (
        <button
          key={l}
          onClick={l !== lang ? toggleLang : undefined}
          className="relative px-2 py-1 text-xs font-medium rounded-full transition-colors z-10 cursor-pointer"
        >
          {lang === l && (
            <m.div
              layoutId="langIndicator"
              className="absolute inset-0 bg-accent rounded-full"
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            />
          )}
          <span className={`relative z-10 ${lang === l ? 'text-white' : 'text-[var(--text-muted)]'}`}>
            {l === 'es' ? '🇪🇸 ES' : '🇬🇧 EN'}
          </span>
        </button>
      ))}
    </div>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { t } = useLanguage();
  const activeSection = useScrollSpy(navLinks.map((l) => l.id), 200);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <m.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
        ? 'bg-[var(--bg-primary)]/80 backdrop-blur-[24px] border-b border-[var(--border)] shadow-[0_4px_30px_rgba(0,0,0,0.1)]' : 'bg-transparent'
        }`}
      style={{ WebkitBackdropFilter: scrolled ? 'blur(24px)' : 'none' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <ScrollLink to="inicio" smooth duration={600} className="cursor-pointer">
            <span className="font-display font-bold text-lg text-[var(--text-primary)] glitch-hover">
              {personalInfo.name.split(' ')[0]}
              <span className="text-accent">.</span>
            </span>
          </ScrollLink>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <ScrollLink
                key={link.id}
                to={link.id}
                smooth
                duration={600}
                offset={-80}
                className="relative px-3 py-2 text-sm cursor-pointer rounded-md transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                <span className={`relative z-10 ${activeSection === link.id ? 'text-[var(--text-primary)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}>
                  {t(link.labelKey)}
                </span>
                {activeSection === link.id && (
                  <m.div
                    layoutId="nav-indicator"
                    className="absolute bottom-0 left-3 right-3 h-[2px] bg-accent rounded-full"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
              </ScrollLink>
            ))}
          </div>

          {/* Desktop toggles + hamburger */}
          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2">
              <LangToggle />
              <ThemeToggle />
            </div>

            {/* Mobile hamburger */}
            <button
              className="md:hidden relative w-10 h-10 flex items-center justify-center text-[var(--text-primary)] z-[110] rounded-full bg-[var(--bg-secondary)] border border-[var(--border)]"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              <AnimatePresence mode="wait">
                {mobileOpen ? (
                  <m.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <X size={20} />
                  </m.div>
                ) : (
                  <m.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <Menu size={20} />
                  </m.div>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <m.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: '100dvh' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="md:hidden fixed inset-0 top-0 pt-20 bg-[var(--bg-primary)]/90 backdrop-blur-[32px] z-[100] flex flex-col items-center justify-center gap-6"
            style={{ WebkitBackdropFilter: 'blur(32px)' }}
          >
            {navLinks.map((link, i) => (
              <m.div
                key={link.id}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08, duration: 0.3 }}
              >
                <ScrollLink
                  to={link.id}
                  smooth
                  duration={600}
                  offset={-80}
                  className="text-2xl font-display font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                  onClick={() => setMobileOpen(false)}
                >
                  <span className="text-accent font-mono text-sm mr-2">0{i + 1}</span>
                  {t(link.labelKey)}
                </ScrollLink>
              </m.div>
            ))}

            {/* Mobile toggles */}
            <div className="mt-8 pt-6 border-t border-[var(--border)] flex items-center gap-4">
              <LangToggle />
              <ThemeToggle />
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </m.nav>
  );
}
