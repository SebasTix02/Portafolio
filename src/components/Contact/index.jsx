import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Loader2, CheckCircle, AlertCircle, Mail, Phone, Linkedin, MapPin, Github } from 'lucide-react';
import { personalInfo } from '../../data/portfolio';
import { SectionHeading, Button } from '../ui';
import { useSectionReveal } from '../../hooks/useSectionReveal';
import { useLanguage } from '../../context/LanguageContext';

export default function Contact() {
  const [formState, setFormState] = useState('idle');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const ref = useSectionReveal();
  const { t } = useLanguage();

  const socialLinks = [
    { icon: Mail, label: t('contact.labels.email'), href: `mailto:${personalInfo.email}`, value: personalInfo.email },
    { icon: Phone, label: t('contact.labels.phone'), href: `tel:${personalInfo.phone}`, value: personalInfo.phone },
    { icon: Linkedin, label: t('contact.labels.linkedin'), href: personalInfo.linkedin, value: 'LinkedIn Profile' },
    { icon: Github, label: 'GitHub', href: personalInfo.github, value: 'GitHub Profile' },
    { icon: MapPin, label: t('contact.labels.location'), href: null, value: personalInfo.location },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormState('sending');

    try {
      const response = await fetch(`https://formspree.io/f/${personalInfo.formspreeId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setFormState('success');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setFormState('idle'), 4000);
      } else {
        setFormState('error');
        setTimeout(() => setFormState('idle'), 4000);
      }
    } catch {
      setFormState('error');
      setTimeout(() => setFormState('idle'), 4000);
    }
  };

  const inputBase = 'w-full bg-[var(--bg-secondary)] border border-[var(--border)] rounded-lg px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-accent focus:ring-1 focus:ring-accent/30 transition-all outline-none';

  return (
    <section id="contacto" className="relative py-24 md:py-32" ref={ref}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal-child">
          <SectionHeading number="07" title={t('contact.title')} subtitle={t('contact.subtitle')} />
        </div>

        <div className="grid lg:grid-cols-5 gap-10 lg:gap-16">
          <div className="lg:col-span-2 reveal-child space-y-4">
            {socialLinks.map((link, i) => {
              const Icon = link.icon;
              const Wrapper = link.href ? 'a' : 'div';
              const wrapperProps = link.href
                ? { href: link.href, target: link.href.startsWith('http') ? '_blank' : undefined, rel: link.href.startsWith('http') ? 'noopener noreferrer' : undefined }
                : {};

              return (
                <motion.div key={i} whileHover={link.href ? { x: 4 } : {}}>
                  <Wrapper
                    {...wrapperProps}
                    className="flex items-center gap-4 p-4 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border)] hover:border-[var(--border-hover)] transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0 group-hover:bg-accent/20 transition-colors">
                      <Icon size={18} className="text-accent" />
                    </div>
                    <div>
                      <p className="text-xs text-[var(--text-muted)]">{link.label}</p>
                      <p className="text-sm text-[var(--text-primary)] font-medium">{link.value}</p>
                    </div>
                  </Wrapper>
                </motion.div>
              );
            })}
          </div>

          <div className="lg:col-span-3 reveal-child">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder={t('contact.name')}
                  required
                  className={inputBase}
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
                <input
                  type="email"
                  placeholder={t('contact.email')}
                  required
                  className={inputBase}
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <textarea
                placeholder={t('contact.message')}
                required
                rows={5}
                className={`${inputBase} resize-none`}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              />

              <div className="flex items-center gap-4">
                <Button
                  type="submit"
                  disabled={formState === 'sending'}
                  icon={formState === 'sending' ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                >
                  {formState === 'sending' ? t('contact.sending') : t('contact.send')}
                </Button>

                {formState === 'success' && (
                  <motion.span
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex items-center gap-1.5 text-sm text-emerald-400"
                  >
                    <CheckCircle size={16} /> {t('contact.success')}
                  </motion.span>
                )}
                {formState === 'error' && (
                  <motion.span
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex items-center gap-1.5 text-sm text-red-400"
                  >
                    <AlertCircle size={16} /> {t('contact.error')}
                  </motion.span>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
