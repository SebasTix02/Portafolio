import { useEffect, useRef, useCallback } from 'react';
import { m } from 'framer-motion';
import { gsap } from 'gsap';
import { MapPin, ChevronDown, Download, Mail } from 'lucide-react';
import { personalInfo } from '../../data/portfolio';
import { useTypewriter } from '../../hooks/useTypewriter';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { lazy, Suspense } from 'react';
import { useDeviceCapability } from '../../hooks/useDeviceCapability';
import { SectionSkeleton } from '../ui/SectionSkeleton';
import { Button } from '../ui';

const Terminal = lazy(() => import('./Terminal'));

/* ───── Mesh Gradient Canvas ───── */
function MeshCanvas() {
  const canvasRef = useRef(null);
  const animRef = useRef(null);
  const { theme } = useTheme();
  const reducedMotion = useReducedMotion();

  const draw = useCallback((ctx, w, h, t, isDark) => {
    ctx.clearRect(0, 0, w, h);

    const orbs = isDark
      ? [
          { x: w * 0.3 + Math.sin(t * 0.0004) * w * 0.15, y: h * 0.3 + Math.cos(t * 0.0003) * h * 0.1, r: w * 0.35, color: 'rgba(99, 102, 241, 0.08)' },
          { x: w * 0.7 + Math.cos(t * 0.0003) * w * 0.12, y: h * 0.6 + Math.sin(t * 0.0005) * h * 0.15, r: w * 0.3, color: 'rgba(6, 182, 212, 0.05)' },
          { x: w * 0.5 + Math.sin(t * 0.0005) * w * 0.1, y: h * 0.5 + Math.cos(t * 0.0004) * h * 0.12, r: w * 0.28, color: 'rgba(129, 140, 248, 0.06)' },
        ]
      : [
          { x: w * 0.3 + Math.sin(t * 0.0004) * w * 0.15, y: h * 0.3 + Math.cos(t * 0.0003) * h * 0.1, r: w * 0.35, color: 'rgba(99, 102, 241, 0.12)' },
          { x: w * 0.7 + Math.cos(t * 0.0003) * w * 0.12, y: h * 0.6 + Math.sin(t * 0.0005) * h * 0.15, r: w * 0.3, color: 'rgba(6, 182, 212, 0.10)' },
          { x: w * 0.5 + Math.sin(t * 0.0005) * w * 0.1, y: h * 0.5 + Math.cos(t * 0.0004) * h * 0.12, r: w * 0.28, color: 'rgba(139, 92, 246, 0.08)' },
        ];

    orbs.forEach((orb) => {
      const gradient = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.r);
      gradient.addColorStop(0, orb.color);
      gradient.addColorStop(1, 'transparent');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, w, h);
    });

    // Floating particles
    const particleColor = isDark ? '99, 102, 241' : '79, 70, 229';
    for (let i = 0; i < 25; i++) {
      const px = (Math.sin(t * 0.0002 * (i + 1) + i * 1.7) * 0.5 + 0.5) * w;
      const py = (Math.cos(t * 0.0003 * (i + 1) + i * 2.3) * 0.5 + 0.5) * h;
      const alpha = 0.15 + Math.sin(t * 0.001 + i) * 0.1;
      ctx.fillStyle = `rgba(${particleColor}, ${alpha})`;
      ctx.beginPath();
      ctx.arc(px, py, 1.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const isDark = theme === 'dark';

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.scale(dpr, dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
    };

    resize();
    window.addEventListener('resize', resize);

    const animate = (t) => {
      draw(ctx, window.innerWidth, window.innerHeight, t, isDark);
      animRef.current = requestAnimationFrame(animate);
    };
    animRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animRef.current);
    };
  }, [draw, theme]);

  return (
    <m.canvas
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: reducedMotion ? 0.1 : 2 }}
      ref={canvasRef}
      className="absolute inset-0 z-0 pointer-events-none"
    />
  );
}

/* ───── Hero Component ───── */
export default function Hero() {
  const heroRef = useRef(null);
  const nameRef = useRef(null);
  const subtitleRef = useRef(null);
  const locationRef = useRef(null);
  const ctaRef = useRef(null);

  const { t, lang } = useLanguage();
  const { canUseParticles } = useDeviceCapability();
  const reducedMotion = useReducedMotion();
  const roles = t('hero.roles');
  const typedText = useTypewriter(Array.isArray(roles) ? roles : ['Software Developer'], 80, 50, 2000);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3 });

      tl.fromTo(
        nameRef.current,
        { clipPath: 'inset(0 100% 0 0)', opacity: 1 },
        { clipPath: 'inset(0 0% 0 0)', duration: 0.8, ease: 'power3.inOut' },
        0.4
      );

      tl.fromTo(
        subtitleRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' },
        1.0
      );

      tl.fromTo(
        locationRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' },
        1.2
      );

      tl.fromTo(
        ctaRef.current?.children || [],
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.15, ease: 'power2.out' },
        1.5
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="inicio"
      ref={heroRef}
      className="relative min-h-screen flex flex-col justify-center items-center overflow-x-hidden pt-36 pb-20"
    >
      {canUseParticles && <MeshCanvas />}

      {/* Grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(99,102,241,0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(99,102,241,0.3) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center w-full">
        {/* Name */}
        <div ref={nameRef} className="opacity-0">
          <h1 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.08] tracking-[-0.02em]">
            <span className="block">{personalInfo.name}</span>
            <span className="block text-accent">{personalInfo.lastName}</span>
          </h1>
        </div>

        {/* Typewriter */}
        <div ref={subtitleRef} className="mt-6 md:mt-8 opacity-0">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--bg-secondary)]/60 border border-[var(--border)]">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="font-mono text-sm md:text-base text-[var(--accent-glow)]">
              {typedText}
              <span className="animate-pulse ml-0.5 text-accent">|</span>
            </span>
          </div>
        </div>

        {/* Location */}
        <div ref={locationRef} className="mt-4 opacity-0">
          <span className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] text-sm">
            <MapPin size={14} className="text-accent" />
            {personalInfo.location}
          </span>
        </div>

        {/* CTA Buttons */}
        <div ref={ctaRef} className="mt-8 md:mt-10 flex flex-wrap items-center justify-center gap-4">
          <Button
            href={`mailto:${personalInfo.email}`}
            icon={<Mail size={16} />}
          >
            {t('hero.cta_contact')}
          </Button>
          <Button
            href="#proyectos"
            variant="outline"
            icon={<Download size={16} />}
          >
            {t('hero.cta_projects')}
          </Button>
        </div>

        {/* Interactive Terminal (Feature 1) */}
        <div className="mt-16 flex justify-center pb-12">
          <Suspense fallback={<SectionSkeleton height="300px" className="rounded-xl" />}>
            <Terminal />
          </Suspense>
        </div>
      </div>

      {/* Background Glows (Optimized) */}
      <m.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] pointer-events-none z-0 overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: reducedMotion ? 0.1 : 2, delay: 0.5 }}
      >
        <div className="absolute top-[20%] left-[10%] w-[30%] h-[30%] bg-indigo-500/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[20%] right-[10%] w-[40%] h-[40%] bg-amber-500/5 rounded-full blur-[140px] animate-pulse delay-700" />
      </m.div>

      {/* Scroll indicator — positioned with bottom spacing */}
      <m.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[var(--text-muted)]"
        animate={reducedMotion ? { y: 0 } : { y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <span className="text-xs font-mono tracking-widest uppercase">{t('hero.scroll')}</span>
        <ChevronDown size={16} />
      </m.div>
    </section>
  );
}
