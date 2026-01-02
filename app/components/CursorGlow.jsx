'use client';

import { useEffect, useRef, useState } from 'react';

export default function CursorGlow() {
    const cursorRef = useRef(null);
    const trailsRef = useRef([]);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const cursor = cursorRef.current;
        if (!cursor) return;

        let mouseX = 0;
        let mouseY = 0;
        let cursorX = 0;
        let cursorY = 0;

        const handleMouseMove = (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            setIsVisible(true);

            // Add trail particle
            if (trailsRef.current.length < 20) {
                const trail = document.createElement('div');
                trail.className = 'cursor-trail';
                trail.style.cssText = `
          position: fixed;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: linear-gradient(135deg, #8b5cf6, #06b6d4);
          pointer-events: none;
          z-index: 9998;
          opacity: 0.6;
          left: ${e.clientX}px;
          top: ${e.clientY}px;
          transform: translate(-50%, -50%);
          transition: opacity 0.5s ease, transform 0.5s ease;
        `;
                document.body.appendChild(trail);
                trailsRef.current.push(trail);

                setTimeout(() => {
                    trail.style.opacity = '0';
                    trail.style.transform = 'translate(-50%, -50%) scale(0.1)';
                }, 50);

                setTimeout(() => {
                    if (trail.parentNode) {
                        trail.parentNode.removeChild(trail);
                    }
                    trailsRef.current = trailsRef.current.filter(t => t !== trail);
                }, 500);
            }
        };

        const handleMouseLeave = () => {
            setIsVisible(false);
        };

        const animate = () => {
            const ease = 0.15;
            cursorX += (mouseX - cursorX) * ease;
            cursorY += (mouseY - cursorY) * ease;

            if (cursor) {
                cursor.style.left = `${cursorX}px`;
                cursor.style.top = `${cursorY}px`;
            }

            requestAnimationFrame(animate);
        };

        window.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseleave', handleMouseLeave);
        animate();

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseleave', handleMouseLeave);
            trailsRef.current.forEach(trail => {
                if (trail.parentNode) {
                    trail.parentNode.removeChild(trail);
                }
            });
        };
    }, []);

    return (
        <div
            ref={cursorRef}
            className="cursor-glow"
            style={{
                opacity: isVisible ? 1 : 0,
            }}
        />
    );
}
