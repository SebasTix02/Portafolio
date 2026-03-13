import { useEffect, useRef, useState } from 'react';

export default function Cursor() {
    const cursorRef = useRef(null);
    const [isHovering, setIsHovering] = useState(false);
    const [isClicking, setIsClicking] = useState(false);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // Hide on touch devices
        const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
        if (isTouchDevice) return;

        let rafId;
        const handleMove = (e) => {
            rafId = requestAnimationFrame(() => {
                if (cursorRef.current) {
                    // Update transform directly bypassing React state and Framer Motion
                    cursorRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
                }
                if (!isVisible) setIsVisible(true);
            });
        };

        const handleMouseDown = () => setIsClicking(true);
        const handleMouseUp = () => setIsClicking(false);

        const addHoverListeners = () => {
            const interactiveElements = document.querySelectorAll('a, button, [role="button"], input, textarea, select, [data-cursor-hover]');
            interactiveElements.forEach((el) => {
                el.addEventListener('mouseenter', () => setIsHovering(true));
                el.addEventListener('mouseleave', () => setIsHovering(false));
            });
        };

        window.addEventListener('mousemove', handleMove);
        window.addEventListener('mousedown', handleMouseDown);
        window.addEventListener('mouseup', handleMouseUp);

        addHoverListeners();
        const observer = new MutationObserver(addHoverListeners);
        observer.observe(document.body, { childList: true, subtree: true });

        return () => {
            window.removeEventListener('mousemove', handleMove);
            window.removeEventListener('mousedown', handleMouseDown);
            window.removeEventListener('mouseup', handleMouseUp);
            observer.disconnect();
            if (rafId) cancelAnimationFrame(rafId);
        };
    }, [isVisible]);

    if (!isVisible) return null;

    // We use standard CSS transitions for width/height scale since movement is RAF
    const size = isHovering ? 48 : 12;
    const offset = isHovering ? -24 : -6;
    const scale = isClicking ? 0.8 : 1;

    return (
        <div
            ref={cursorRef}
            className="fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-difference"
            style={{ 
                width: size,
                height: size,
                marginLeft: offset,
                marginTop: offset,
                transform: 'translate(-100px, -100px) scale(1)', // Initial hidden state
                transition: 'width 0.2s ease-out, height 0.2s ease-out, margin 0.2s ease-out, transform 0.1s linear' // don't transition the translate to avoid latency, only scale if needed
            }}
        >
            <div
                className="w-full h-full rounded-full"
                style={{ 
                    backgroundColor: 'var(--accent-primary)',
                    transform: `scale(${scale})`,
                    transition: 'transform 0.15s ease-out'
                }}
            />
        </div>
    );
}
