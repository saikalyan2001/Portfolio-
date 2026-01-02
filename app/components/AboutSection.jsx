'use client';

import { useEffect, useRef, useState } from 'react';

export default function AboutSection() {
    const sectionRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.2 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    const stats = [
        { number: '2+', label: 'Years Experience' },
        { number: '5+', label: 'Projects Delivered' },
        { number: '8.28', label: 'CGPA B.Tech' },
        { number: '100%', label: 'Dedication' },
    ];

    return (
        <section
            id="about"
            ref={sectionRef}
            className="relative"
            style={{ paddingTop: '100px', paddingBottom: '100px' }}
        >
            <div className="max-w-6xl mx-auto" style={{ padding: '0 24px' }}>
                <div className="grid lg:grid-cols-2 items-center" style={{ gap: '48px' }}>
                    {/* Left side - Image/Visual */}
                    <div
                        className={`relative ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
                        style={{ animationDelay: '0.2s' }}
                    >
                        <div className="relative group">
                            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-cyan-500/20 rounded-2xl blur-2xl opacity-50 group-hover:opacity-70 transition-opacity duration-500" />

                            <div className="relative glass-panel dimensional-card" style={{ padding: '24px' }}>
                                <div className="aspect-square rounded-xl bg-gradient-to-br from-purple-600/20 to-cyan-600/20 flex items-center justify-center relative overflow-hidden">
                                    <div className="absolute inset-0">
                                        <svg className="w-full h-full" viewBox="0 0 400 400">
                                            <defs>
                                                <linearGradient id="aboutGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                                    <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.5" />
                                                    <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.5" />
                                                </linearGradient>
                                            </defs>
                                            <circle cx="200" cy="200" r="140" fill="none" stroke="url(#aboutGrad)" strokeWidth="0.5" className="animate-spin" style={{ animationDuration: '20s' }} />
                                            <circle cx="200" cy="200" r="110" fill="none" stroke="url(#aboutGrad)" strokeWidth="0.5" className="animate-spin" style={{ animationDuration: '15s', animationDirection: 'reverse' }} />
                                            <circle cx="200" cy="200" r="80" fill="none" stroke="url(#aboutGrad)" strokeWidth="0.5" className="animate-spin" style={{ animationDuration: '25s' }} />
                                        </svg>
                                    </div>

                                    <div className="relative z-10 w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center text-3xl sm:text-4xl font-bold text-white shadow-2xl animate-float" style={{ animationDuration: '4s' }}>
                                        SB
                                    </div>
                                </div>

                                <div className="absolute rounded-full glass-panel text-xs font-semibold text-purple-400 animate-float" style={{ animationDuration: '3s', top: '-12px', right: '-12px', padding: '8px 16px' }}>
                                    💻 MERN Stack
                                </div>
                                <div className="absolute rounded-full glass-panel text-xs font-semibold text-cyan-400 animate-float-reverse" style={{ animationDuration: '4s', bottom: '-12px', left: '-12px', padding: '8px 16px' }}>
                                    ⚛️ React.js
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right side - Content */}
                    <div>
                        <span
                            className={`inline-block text-xs font-semibold text-purple-400 uppercase tracking-widest ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
                            style={{ animationDelay: '0.3s', marginBottom: '12px', display: 'block' }}
                        >
                            About Me
                        </span>

                        <h2
                            className={`section-title ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
                            style={{ animationDelay: '0.4s', marginBottom: '16px' }}
                        >
                            Building Modern
                            <span className="text-gradient"> Web Solutions</span>
                        </h2>

                        <div
                            className={`space-y-3 text-white/70 leading-relaxed text-sm sm:text-base ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
                            style={{ animationDelay: '0.5s' }}
                        >
                            <p>
                                A motivated and skilled MERN Stack Developer with a solid foundation in front-end and back-end technologies,
                                including React.js, Node.js, Express.js, and MongoDB.
                            </p>
                            <p>
                                Proven experience in developing and optimizing responsive web applications, and adept at collaborating
                                with cross-functional teams to deliver high-quality code. Eager to leverage problem-solving abilities
                                and technical expertise to build innovative solutions.
                            </p>
                        </div>

                        {/* Education Highlight */}
                        <div
                            className={`rounded-xl bg-white/5 border border-white/10 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
                            style={{ animationDelay: '0.55s', marginTop: '24px', padding: '16px' }}
                        >
                            <div className="flex items-center" style={{ gap: '12px' }}>
                                <span className="text-2xl">🎓</span>
                                <div>
                                    <h4 className="font-semibold text-white text-sm">B.Tech in Computer Science</h4>
                                    <p className="text-xs text-white/50">Gitam University • 2019-2023 • CGPA: 8.28</p>
                                </div>
                            </div>
                        </div>

                        {/* Stats Grid */}
                        <div
                            className={`grid grid-cols-2 sm:grid-cols-4 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
                            style={{ animationDelay: '0.6s', gap: '12px', marginTop: '24px' }}
                        >
                            {stats.map((stat) => (
                                <div
                                    key={stat.label}
                                    className="glass-panel text-center group hover:border-purple-500/50 transition-colors duration-300"
                                    style={{ padding: '16px' }}
                                >
                                    <div className="text-xl sm:text-2xl font-bold text-gradient" style={{ marginBottom: '4px' }}>{stat.number}</div>
                                    <div className="text-[10px] text-white/50 uppercase tracking-wide leading-tight">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
