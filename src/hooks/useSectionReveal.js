import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useSectionReveal(options = {}) {
    const ref = useRef(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const children = el.querySelectorAll('.reveal-child');
        const targets = children.length > 0 ? children : [el];

        gsap.set(targets, { y: 60, opacity: 0 });

        const trigger = ScrollTrigger.create({
            trigger: el,
            start: options.start || 'top 85%',
            once: true,
            onEnter: () => {
                gsap.to(targets, {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.1,
                    ease: 'power3.out',
                });
            },
        });

        return () => trigger.kill();
    }, []);

    return ref;
}
