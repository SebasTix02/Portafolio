import { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { Tag, Badge } from '../ui';

const typeColors = {
  'Producción': '#10B981',
  'Institucional': '#6366F1',
  'Académico': '#F59E0B',
};

export default function Card3D({ project, index, lang, t }) {
  const cardRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Motion values for smooth 3D tracking
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const springConfig = { damping: 20, stiffness: 150 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Transform values corresponding to mouse positions (-0.5 to 0.5 input space)
  const rotateX = useTransform(smoothY, [0, 1], [10, -10]);
  const rotateY = useTransform(smoothX, [0, 1], [-10, 10]);
  
  // Light reflection offsets
  const backgroundX = useTransform(smoothX, [0, 1], [100, 0]);
  const backgroundY = useTransform(smoothY, [0, 1], [100, 0]);

  const reflectionBackground = useTransform(
    () => `radial-gradient(circle at ${backgroundX.get()}% ${backgroundY.get()}%, rgba(99, 102, 241, 0.15) 0%, transparent 60%)`
  );

  const edgeBackground = useTransform(
    () => `radial-gradient(circle at ${backgroundX.get()}% ${backgroundY.get()}%, rgba(99, 102, 241, 0.4) 0%, transparent 40%)`
  );

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.matchMedia('(max-width: 768px)').matches);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handlePointerMove = (e) => {
    const { clientX, clientY } = e;
    const { left, top, width, height } = cardRef.current.getBoundingClientRect();
    const x = (clientX - left) / width;
    const y = (clientY - top) / height;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  const title = typeof project.title === 'object' ? project.title[lang] : project.title;
  const description = typeof project.description === 'object' ? project.description[lang] : project.description;
  const date = typeof project.date === 'object' ? project.date[lang] : project.date;
  const typeLabel = t(`projects.types.${project.type}`) || project.type;

  return (
    <motion.article
      ref={cardRef}
      className={`relative w-full h-full rounded-2xl cursor-pointer flex flex-col ${
        project.featured ? 'md:col-span-2 md:row-span-2' : ''
      }`}
      style={{
        perspective: isMobile ? 'none' : 1000,
        transformStyle: 'preserve-3d'
      }}
      onPointerEnter={() => setIsHovered(true)}
      onPointerMove={isMobile ? undefined : handlePointerMove}
      onPointerLeave={isMobile ? undefined : handlePointerLeave}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <motion.div
        className="relative flex flex-col h-full flex-1 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border)] overflow-hidden"
        style={{
          rotateX: isMobile ? 0 : rotateX,
          rotateY: isMobile ? 0 : rotateY,
          transformStyle: 'preserve-3d',
          boxShadow: isHovered && !isMobile 
            ? '0 20px 40px -20px rgba(99, 102, 241, 0.15), 0 0 20px rgba(99, 102, 241, 0.1)' 
            : '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
        }}
      >
        {/* CSS simulated metallic reflection & point light */}
        {!isMobile && (
          <motion.div
            className="absolute inset-0 z-0 pointer-events-none transition-opacity duration-300"
            style={{
              opacity: isHovered ? 1 : 0,
              background: reflectionBackground
            }}
          />
        )}

        {/* CSS simulated glowing neon edge */}
        {!isMobile && (
          <motion.div
            className="absolute inset-[-1px] rounded-2xl z-0 pointer-events-none transition-opacity duration-300"
            style={{
              opacity: isHovered ? 1 : 0,
              background: edgeBackground,
              WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
              WebkitMaskComposite: 'xor',
              padding: '1px'
            }}
          />
        )}

        {/* HTML Content Overlay */}
        <div 
          className="relative px-5 py-6 md:p-8 flex flex-col h-full z-10"
          style={{ transform: isMobile ? 'none' : 'translateZ(30px)' }} // Parallax the text off the card
        >
          <span 
            className="absolute top-4 right-4 font-display font-bold text-5xl md:text-6xl text-transparent leading-none transition-opacity duration-500 pointer-events-none"
            style={{ WebkitTextStroke: '1px var(--text-primary)', opacity: isHovered ? 0.08 : 0.04 }}
          >
            {String(project.id).padStart(2, '0')}
          </span>

          <div className="flex flex-wrap items-center gap-3 mb-4 pointer-events-none">
            <Badge color={typeColors[project.type]}>{typeLabel}</Badge>
            <span className="text-xs font-mono text-[var(--text-primary)] opacity-60 mix-blend-difference">{date}</span>
          </div>

          <h3 className="font-display text-lg md:text-xl font-bold text-[var(--text-primary)] mb-3 leading-tight pointer-events-none">
            {title}
          </h3>

          <p className="text-[var(--text-secondary)] text-sm leading-relaxed flex-1 pointer-events-none">
            {description}
          </p>

          <div className="flex flex-wrap gap-1.5 mt-5 pointer-events-none">
            {project.stack.map((tech) => (
              <Tag key={tech}>{tech}</Tag>
            ))}
          </div>

          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 mt-6 text-sm text-accent hover:text-[var(--accent-glow)] transition-colors link-hover w-fit cursor-pointer"
            >
              {t('projects.viewProject')} <ExternalLink size={13} />
            </a>
          )}
        </div>
      </motion.div>
    </motion.article>
  );
}
