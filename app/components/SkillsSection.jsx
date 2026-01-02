'use client';

import { useEffect, useRef, useState } from 'react';

const skills = [
    // Frontend
    { name: 'HTML', icon: '📄', category: 'frontend', level: 95 },
    { name: 'CSS', icon: '🎨', category: 'frontend', level: 90 },
    { name: 'JavaScript', icon: '⚡', category: 'frontend', level: 90 },
    { name: 'React', icon: '⚛️', category: 'frontend', level: 92 },
    { name: 'Redux', icon: '🔄', category: 'frontend', level: 85 },
    { name: 'Tailwind', icon: '💨', category: 'frontend', level: 88 },
    { name: 'Bootstrap', icon: '🅱️', category: 'frontend', level: 85 },
    { name: 'Material-UI', icon: '🎯', category: 'frontend', level: 82 },
    { name: 'Shadcn UI', icon: '✨', category: 'frontend', level: 80 },

    // Backend
    { name: 'Node.js', icon: '💚', category: 'backend', level: 88 },
    { name: 'Express.js', icon: '🚀', category: 'backend', level: 85 },
    { name: 'MongoDB', icon: '🍃', category: 'backend', level: 85 },
    { name: 'Firebase', icon: '🔥', category: 'backend', level: 80 },
    { name: 'REST APIs', icon: '🔗', category: 'backend', level: 88 },
];

function SkillOrb({ skill, index, isVisible }) {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div
            className={`relative group ${isVisible ? 'animate-scale-in' : 'opacity-0'}`}
            style={{ animationDelay: `${index * 0.04}s` }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <div className="skill-orb" style={{ width: '100px', height: '100px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontSize: '1.75rem', marginBottom: '6px' }}>{skill.icon}</span>
                <span style={{ fontSize: '0.65rem', fontWeight: 600, color: 'rgba(255,255,255,0.7)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{skill.name}</span>

                <svg
                    className="absolute inset-0 w-full h-full -rotate-90"
                    viewBox="0 0 100 100"
                >
                    <circle
                        cx="50"
                        cy="50"
                        r="46"
                        fill="none"
                        stroke="rgba(255,255,255,0.1)"
                        strokeWidth="2"
                    />
                    <circle
                        cx="50"
                        cy="50"
                        r="46"
                        fill="none"
                        stroke="url(#skillGradient)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeDasharray={`${skill.level * 2.89} 289`}
                        className="transition-all duration-700"
                        style={{
                            strokeDasharray: isHovered ? `${skill.level * 2.89} 289` : '0 289',
                        }}
                    />
                    <defs>
                        <linearGradient id="skillGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#8b5cf6" />
                            <stop offset="100%" stopColor="#06b6d4" />
                        </linearGradient>
                    </defs>
                </svg>
            </div>

            <div
                className={`absolute left-1/2 rounded-lg glass-panel text-[10px] font-medium whitespace-nowrap transition-all duration-300 ${isHovered ? 'opacity-100' : 'opacity-0 pointer-events-none'
                    }`}
                style={{ bottom: '-40px', transform: 'translateX(-50%)', padding: '6px 10px' }}
            >
                {skill.level}%
            </div>
        </div>
    );
}

export default function SkillsSection() {
    const sectionRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);
    const [activeCategory, setActiveCategory] = useState('all');

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.1 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    const categories = [
        { id: 'all', label: 'All', icon: '🌐' },
        { id: 'frontend', label: 'Frontend', icon: '🎨' },
        { id: 'backend', label: 'Backend', icon: '⚙️' },
    ];

    const filteredSkills = activeCategory === 'all'
        ? skills
        : skills.filter(s => s.category === activeCategory);

    return (
        <section
            id="skills"
            ref={sectionRef}
            className="relative overflow-hidden"
            style={{ paddingTop: '100px', paddingBottom: '100px' }}
        >
            <div className="max-w-6xl mx-auto relative z-10" style={{ padding: '0 24px' }}>
                {/* Section Header */}
                <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                    <span
                        className={`inline-block text-xs font-semibold text-pink-400 uppercase tracking-widest ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
                        style={{ marginBottom: '12px', display: 'block' }}
                    >
                        Expertise
                    </span>
                    <h2
                        className={`section-title ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
                        style={{ animationDelay: '0.1s', marginBottom: '12px' }}
                    >
                        Skills & <span className="holographic-text">Technologies</span>
                    </h2>
                    <p
                        className={`section-subtitle mx-auto text-sm ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
                        style={{ animationDelay: '0.2s' }}
                    >
                        Full-stack development toolkit for building modern web applications
                    </p>

                    {/* Category filters */}
                    <div
                        className={`flex flex-wrap justify-center ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
                        style={{ animationDelay: '0.3s', gap: '8px', marginTop: '24px' }}
                    >
                        {categories.map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => setActiveCategory(cat.id)}
                                className={`rounded-xl text-xs font-medium transition-all duration-300 flex items-center ${activeCategory === cat.id
                                    ? 'bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border border-purple-500/50 text-white'
                                    : 'glass-panel text-white/60 hover:text-white'
                                    }`}
                                style={{ padding: '10px 16px', gap: '6px' }}
                            >
                                <span>{cat.icon}</span>
                                {cat.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Skills Grid */}
                <div className="flex flex-wrap justify-center max-w-3xl mx-auto" style={{ gap: '24px' }}>
                    {filteredSkills.map((skill, index) => (
                        <SkillOrb
                            key={skill.name}
                            skill={skill}
                            index={index}
                            isVisible={isVisible}
                        />
                    ))}
                </div>

                {/* Skills categories summary */}
                <div
                    className={`grid sm:grid-cols-2 max-w-2xl mx-auto ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
                    style={{ animationDelay: '0.5s', marginTop: '48px', gap: '16px' }}
                >
                    <div className="glass-panel" style={{ padding: '20px' }}>
                        <h3 className="text-sm font-semibold flex items-center" style={{ marginBottom: '8px', gap: '8px' }}>
                            <span>🎨</span> Frontend
                        </h3>
                        <p className="text-xs text-white/60 leading-relaxed">
                            HTML, CSS, JavaScript, React, Redux, Tailwind, Shadcn UI, Bootstrap, Material-UI
                        </p>
                    </div>
                    <div className="glass-panel" style={{ padding: '20px' }}>
                        <h3 className="text-sm font-semibold flex items-center" style={{ marginBottom: '8px', gap: '8px' }}>
                            <span>⚙️</span> Backend
                        </h3>
                        <p className="text-xs text-white/60 leading-relaxed">
                            Node.js, Express.js, MongoDB, Firebase, REST APIs
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
