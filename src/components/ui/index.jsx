import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export function Button({ children, href, variant = 'primary', icon, className = '', ...props }) {
    const base = 'relative inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium text-sm transition-all duration-200 btn-glow cursor-pointer';
    const variants = {
        primary: 'bg-accent text-white hover:bg-accent-glow border border-accent',
        outline: 'bg-transparent text-text-primary border border-[var(--border)] hover:border-[var(--border-hover)] hover:bg-primary-hover',
    };

    const Component = href ? motion.a : motion.button;
    const linkProps = href ? { href, target: href.startsWith('http') ? '_blank' : undefined, rel: href.startsWith('http') ? 'noopener noreferrer' : undefined } : {};

    return (
        <Component
            className={`${base} ${variants[variant]} ${className}`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            {...linkProps}
            {...props}
        >
            {icon && icon}
            {children}
            {href && href.startsWith('http') && <ArrowUpRight size={14} />}
        </Component>
    );
}

export function Badge({ children, color, className = '' }) {
    return (
        <span
            className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-mono font-medium border ${className}`}
            style={{
                borderColor: color ? `${color}40` : 'var(--border)',
                color: color || 'var(--accent-primary)',
                backgroundColor: color ? `${color}10` : 'rgba(99, 102, 241, 0.08)',
            }}
        >
            {children}
        </span>
    );
}

export function Tag({ children }) {
    return (
        <span className="inline-block px-2 py-0.5 text-xs font-mono text-accent-glow bg-accent/10 rounded border border-accent/20">
            {children}
        </span>
    );
}

export function SectionHeading({ number, title, subtitle }) {
    return (
        <div className="relative mb-12 md:mb-16">
            <div className="relative z-10">
                <span className="text-accent font-mono text-sm mb-2 block tracking-wider">
                    {number} —
                </span>
                <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-text-primary">
                    {title}
                </h2>
                {subtitle && (
                    <p className="mt-3 text-text-secondary text-lg max-w-xl">
                        {subtitle}
                    </p>
                )}
            </div>
        </div>
    );
}
