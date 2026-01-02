'use client';

import { useEffect, useRef } from 'react';

export default function HeroSection() {
    const containerRef = useRef(null);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const handleMouseMove = (e) => {
            const rect = container.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;

            const elements = container.querySelectorAll('[data-parallax]');
            elements.forEach((el) => {
                const speed = parseFloat(el.dataset.parallax) || 1;
                el.style.transform = `translate(${x * 20 * speed}px, ${y * 20 * speed}px)`;
            });
        };

        container.addEventListener('mousemove', handleMouseMove);
        return () => container.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <section
            id="home"
            ref={containerRef}
            className="min-h-screen flex items-center justify-center relative overflow-hidden px-6"
            style={{ paddingTop: '100px', paddingBottom: '80px' }}
        >
            {/* Floating geometric shapes */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div
                    data-parallax="2"
                    className="absolute top-1/4 -right-16 w-72 h-72 rounded-full border border-purple-500/20 animate-float"
                    style={{ animationDuration: '8s' }}
                />
                <div
                    data-parallax="1.5"
                    className="absolute top-1/3 -right-8 w-56 h-56 rounded-full border border-cyan-500/20 animate-float"
                    style={{ animationDuration: '6s', animationDelay: '-2s' }}
                />

                <div
                    data-parallax="3"
                    className="absolute top-24 left-1/4 w-3 h-3 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 animate-float animate-pulse-glow"
                    style={{ animationDuration: '4s' }}
                />
                <div
                    data-parallax="2.5"
                    className="absolute bottom-1/3 left-[15%] w-2 h-2 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 animate-float-reverse"
                    style={{ animationDuration: '5s' }}
                />

                <div className="absolute top-0 left-1/2 w-px h-24 bg-gradient-to-b from-purple-500/40 to-transparent" />
                <div className="absolute bottom-0 right-1/3 w-px h-32 bg-gradient-to-t from-cyan-500/40 to-transparent" />
            </div>

            <div className="relative z-10 text-center w-full max-w-2xl mx-auto">
                {/* Pre-title badge - Fixed padding */}
                <div
                    className="inline-flex items-center gap-3 rounded-full glass-panel animate-fade-in-up"
                    style={{
                        animationDelay: '0.2s',
                        padding: '12px 24px',
                        marginBottom: '40px'
                    }}
                >
                    <span
                        className="rounded-full bg-green-400 animate-pulse"
                        style={{ width: '10px', height: '10px' }}
                    />
                    <span className="text-sm text-white/80">Available for opportunities</span>
                </div>

                {/* Main Title */}
                <h1
                    className="animate-fade-in-up"
                    style={{ animationDelay: '0.3s' }}
                >
                    <span className="block text-white/90 text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">Hi, I&apos;m</span>
                    <span className="block holographic-text text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mt-2 mb-3" data-text="Saikalyan">Saikalyan</span>
                    <span className="block text-white/90 text-xl sm:text-2xl lg:text-3xl font-semibold">MERN Stack Developer</span>
                </h1>

                {/* Subtitle - Centered */}
                <p
                    className="text-white/60 text-base sm:text-lg leading-relaxed max-w-lg mx-auto animate-fade-in-up text-center"
                    style={{ animationDelay: '0.4s', marginTop: '32px' }}
                >
                    A motivated developer with solid experience in React.js, Node.js, Express.js, and MongoDB.
                    Building responsive web applications and delivering high-quality, innovative solutions.
                </p>

                {/* Location - Fixed spacing */}
                <div
                    className="flex items-center justify-center gap-2 animate-fade-in-up"
                    style={{ animationDelay: '0.5s', marginTop: '32px', marginBottom: '40px' }}
                >
                    <span className="text-xl">📍</span>
                    <span className="text-white/60 text-base">Hyderabad, India</span>
                </div>

                {/* CTA Buttons */}
                <div
                    className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up"
                    style={{ animationDelay: '0.6s' }}
                >
                    <button
                        onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                        className="quantum-button"
                    >
                        <span className="relative z-10 flex items-center justify-center gap-2">
                            View My Work
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </span>
                    </button>
                    <button
                        onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                        className="outline-button"
                    >
                        <span className="relative z-10">Get In Touch</span>
                    </button>
                </div>

                {/* Scroll indicator */}
                <div
                    className="mt-20 animate-fade-in-up"
                    style={{ animationDelay: '0.8s' }}
                >
                    <div className="flex flex-col items-center gap-2">
                        <span className="text-[10px] text-white/40 uppercase tracking-widest">Scroll</span>
                        <div className="w-6 h-10 rounded-full border border-white/20 flex items-start justify-center p-1.5">
                            <div className="w-1.5 h-3 rounded-full bg-white/60 animate-bounce" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
