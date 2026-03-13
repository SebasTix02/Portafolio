import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { experiences } from '../../data/portfolio';
import { useLanguage } from '../../context/LanguageContext';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { Tag } from '../ui';

gsap.registerPlugin(ScrollTrigger);

const splitIntoWords = (text) => {
  return text.split(' ').map((word, i) => (
    <span key={i} className="inline-block mr-[0.3em] overflow-hidden leading-tight">
      <span className="word inline-block">{word}</span>
    </span>
  ));
};

const ScrollStory = React.memo(function ScrollStory() {
  const containerRef = useRef(null);
  const { lang } = useLanguage();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    let ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
        }
      });

      const totalItems = experiences.length;
      const stepTime = 10 / totalItems;

      // Chapter 0: Intro
      tl.to('.ch0-text', { 
          opacity: 0, 
          scale: reducedMotion ? 1 : 0.9, 
          duration: reducedMotion ? 0.05 : stepTime * 0.2 
        }, stepTime * 0.1)
        .to('.ch0-line', { 
          scaleY: 0, 
          originY: 0, 
          opacity: 0, 
          duration: reducedMotion ? 0.05 : stepTime * 0.1 
        }, stepTime * 0.1);

      experiences.forEach((_, i) => {
        tl.set(`.ch-item-${i}`, { opacity: 0 }, 0);
      });

      experiences.forEach((_, i) => {
        const startTime = stepTime * (0.3 + i);
        const isLast = i === totalItems - 1;
        
        // Progress bar fills up proportionally using scaleY (compositor friendly)
        tl.to('.ch-progress', { 
          scaleY: (i + 1) / totalItems, 
          backgroundColor: i % 2 === 0 ? '#06B6D4' : '#FBBF24', 
          duration: reducedMotion ? 0.1 : stepTime * 0.5 
        }, startTime);

        tl.to(`.ch-dot-${i}`, { 
          backgroundColor: i % 2 === 0 ? '#06B6D4' : '#FBBF24', 
          scale: reducedMotion ? 1 : 1.3, 
          duration: reducedMotion ? 0.1 : stepTime * 0.2 
        }, startTime + stepTime * 0.3);

        const direction = i % 2 === 0 ? -100 : 100;

        // Container fade in and animate children
        tl.to(`.ch-item-${i}`, { opacity: 1, duration: 0.1 }, startTime - 0.1)
          .fromTo(`.ch-item-${i} .ch-year`, 
            { x: reducedMotion ? 0 : direction, opacity: 0 }, 
            { x: 0, opacity: 1, duration: reducedMotion ? 0.1 : stepTime * 0.3, ease: 'back.out(1.2)' }, startTime)
          .fromTo(`.ch-item-${i} .ch-logo`, 
            { y: reducedMotion ? 0 : -50, scale: reducedMotion ? 1 : 0.8, opacity: 0 }, 
            { y: 0, scale: 1, opacity: 1, duration: reducedMotion ? 0.1 : stepTime * 0.3, ease: 'bounce.out' }, "<")
          .fromTo(`.ch-item-${i} .ch-role .word`, 
            { y: reducedMotion ? 0 : 30, opacity: 0 }, 
            { y: 0, opacity: 1, stagger: reducedMotion ? 0 : 0.05, duration: reducedMotion ? 0.1 : stepTime * 0.2 }, "<0.1")
          .fromTo(`.ch-item-${i} .ch-bullet`, 
            { opacity: 0, x: reducedMotion ? 0 : -20 }, 
            { opacity: 1, x: 0, stagger: reducedMotion ? 0 : 0.05, duration: reducedMotion ? 0.1 : stepTime * 0.2 }, "<0.1")
          .fromTo(`.ch-item-${i} .ch-tag`, 
            { opacity: 0, y: reducedMotion ? 0 : 10 }, 
            { opacity: 1, y: 0, stagger: reducedMotion ? 0 : 0.05, duration: reducedMotion ? 0.1 : stepTime * 0.2 }, "<0.1");

        // Animate Exit (If not last)
        if (!isLast) {
          const exitTime = startTime + stepTime * 0.7;
          tl.to(`.ch-item-${i}`, { 
            opacity: 0, 
            filter: reducedMotion ? 'none' : 'blur(10px)', 
            y: reducedMotion ? 0 : -50, 
            duration: reducedMotion ? 0.1 : stepTime * 0.3 
          }, exitTime);
        } else {
           tl.to('.ch-progress', { 
             boxShadow: `0 0 20px ${i % 2 === 0 ? '#06B6D4' : '#FBBF24'}`, 
             duration: reducedMotion ? 0.1 : stepTime * 0.3, 
             yoyo: !reducedMotion, 
             repeat: reducedMotion ? 0 : 1 
           }, startTime + stepTime * 0.6);
        }
      });

    }, containerRef);
    return () => ctx.revert();
  }, [lang, reducedMotion]);

  return (
    <div ref={containerRef} className="relative w-full" style={{ height: `${(experiences.length + 1) * 100}vh` }}>
      {/* Pinned Visual Container */}
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden flex items-center justify-center -mt-[80px]">
        {/* Background Grid */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.02]" style={{ backgroundImage: `linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />

        {/* Global Progress Bar */}
        <div className="absolute right-6 md:right-12 top-[15%] h-[70%] w-1 bg-[var(--bg-tertiary)] rounded-full z-50">
          <div 
            className="ch-progress absolute top-0 left-0 w-full bg-accent rounded-full transition-colors duration-500 origin-top" 
            style={{ height: '80%', transform: 'scaleY(0)', willChange: 'transform' }} 
          />
          {experiences.map((exp, i) => (
             <div 
               key={`dot-${i}`} 
               className={`absolute -left-1.5 w-4 h-4 rounded-full bg-[var(--bg-tertiary)] border-2 border-[var(--bg-primary)] ch-dot-${i}`} 
               style={{ top: `${((i + 1) / experiences.length) * 80}%` }}
               title={exp.company} 
             />
          ))}
          <div className="absolute -bottom-12 left-1/2 w-px h-12 bg-gradient-to-b from-[var(--bg-tertiary)] to-transparent -translate-x-1/2" />
        </div>

        {/* Chapter 0 Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center ch0-container pointer-events-none">
          <h2 className="ch0-text font-display font-extrabold text-4xl md:text-6xl text-[var(--text-primary)] tracking-tight">
            {lang === 'es' ? 'Mi historia profesional' : 'My professional journey'}
          </h2>
          <div className="ch0-line w-px h-32 bg-gradient-to-b from-accent to-transparent mt-8 origin-top" />
        </div>

        {/* Dynamic Experience Items */}
        {experiences.map((exp, i) => {
          const isEven = i % 2 === 0;
          const colorClass = isEven ? 'text-[#06B6D4]' : 'text-[#FBBF24]';
          const bgClass = isEven ? 'bg-[#06B6D4]/10' : 'bg-[#FBBF24]/10';
          const borderClass = isEven ? 'border-[#06B6D4]/30' : 'border-[#FBBF24]/30';
          const shadowClass = isEven ? 'shadow-[0_0_30px_rgba(6,182,212,0.2)]' : 'shadow-[0_0_40px_rgba(251,191,36,0.2)]';

          const periodText = typeof exp.period === 'string' ? exp.period : exp.period[lang];
          const roleText = typeof exp.role === 'string' ? exp.role : exp.role[lang];
          const descArray = typeof exp.description === 'object' && Array.isArray(exp.description[lang]) ? exp.description[lang] : [];

          return (
            <div key={exp.id} className={`absolute inset-0 flex items-center justify-center pointer-events-none p-6 md:p-12 ch-item-${i} opacity-0`}>
              <div className={`max-w-6xl w-full grid grid-cols-1 md:grid-cols-[${isEven ? '1fr_2fr' : '2fr_1fr'}] gap-6 md:gap-12 items-center`}>
                
                {/* Visual side (Year + Logo) */}
                <div className={`flex flex-col items-start ${isEven ? 'md:items-end text-left md:text-right order-1' : 'md:items-center order-1 md:order-2'}`}>
                  <div className="ch-year font-mono text-3xl md:text-4xl lg:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-accent/20 to-transparent">
                    {periodText.split('—')[0].trim()}
                  </div>
                  <div className={`ch-logo mt-4 w-24 h-24 md:w-32 md:h-32 rounded-full ${bgClass} border ${borderClass} ${shadowClass} flex items-center justify-center backdrop-blur-md relative`}>
                     {!isEven && !reducedMotion && <div className={`absolute inset-[-10px] rounded-full border border-[#FBBF24]/20 border-dashed animate-[spin_10s_linear_infinite]`} />}
                    <span className={`font-display font-black text-3xl md:text-4xl ${colorClass}`}>
                      {exp.company.substring(0,2).toUpperCase()}
                    </span>
                  </div>
                </div>

                {/* Text side */}
                <div className={`flex flex-col gap-3 ${isEven ? 'order-2' : 'order-2 md:order-1'}`}>
                  <div className={`${colorClass} font-mono text-sm tracking-widest uppercase ch-role`}>{exp.company}</div>
                  <h3 className="ch-role font-display text-2xl md:text-3xl lg:text-4xl font-bold text-[var(--text-primary)] leading-tight">
                    {splitIntoWords(roleText)}
                  </h3>
                  <ul className="space-y-2 mt-2">
                    {descArray.map((desc, idx) => (
                      <li key={idx} className="ch-bullet flex gap-3 text-sm md:text-base text-[var(--text-secondary)]">
                        <span className={`${colorClass} mt-1 shrink-0`}>▹</span>
                        <span className={!isEven ? "bg-[var(--bg-secondary)] py-1 px-2 rounded-r -ml-2" : ""}>{desc}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {exp.stack.map(tech => <div key={tech} className="ch-tag"><Tag>{tech}</Tag></div>)}
                  </div>
                </div>

              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
});

export default ScrollStory;
