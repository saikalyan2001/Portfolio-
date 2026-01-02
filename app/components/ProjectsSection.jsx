'use client';

import { useEffect, useRef, useState } from 'react';

const projects = [
    {
        id: 1,
        title: "Flavour's Ocean",
        description: 'Developed and optimized the restaurant website using React.js with improved performance and seamless user experience. Integrated REST APIs and state management with Context API.',
        tags: ['React.js', 'Context API', 'REST API', 'CSS'],
        gradient: 'from-orange-500 to-red-500',
        icon: '🍽️',
        liveUrl: 'https://flavoursocean.com',
        githubUrl: 'https://github.com/saikalyan',
        company: 'Freelance',
    },
    {
        id: 2,
        title: 'Employee Management System',
        description: 'Full-stack web application for automating employee attendance tracking and salary calculation. Features role-based access control with Super Admin and Admin roles.',
        tags: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
        gradient: 'from-blue-500 to-cyan-500',
        icon: '👥',
        liveUrl: 'https://standardinfratech.netlify.app',
        githubUrl: 'https://github.com/saikalyan',
        company: 'Satya Tech World',
    },
    {
        id: 3,
        title: 'Rental Platform',
        description: 'A rental platform for browsing and booking items online with real-time data management via Firebase. Features advanced filtering, cart management, and ratings/reviews.',
        tags: ['React', 'Firebase', 'JavaScript', 'CSS'],
        gradient: 'from-purple-500 to-pink-500',
        icon: '🏠',
        liveUrl: '#',
        githubUrl: 'https://github.com/saikalyan',
        company: 'Personal Project',
    },
];

function ProjectCard({ project, index, isVisible }) {
    const cardRef = useRef(null);

    const handleMouseMove = (e) => {
        const card = cardRef.current;
        if (!card) return;

        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 25;
        const rotateY = (centerX - x) / 25;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(8px)`;
    };

    const handleMouseLeave = () => {
        const card = cardRef.current;
        if (card) {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
        }
    };

    return (
        <div
            ref={cardRef}
            className={`project-card cursor-pointer transition-all duration-500 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'
                }`}
            style={{
                animationDelay: `${index * 0.1}s`,
                transformStyle: 'preserve-3d',
            }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            {/* Project Visual */}
            <div className={`h-40 sm:h-48 bg-gradient-to-br ${project.gradient} relative overflow-hidden`}>
                <div
                    className="absolute inset-0 opacity-20"
                    style={{
                        backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                        backgroundSize: '20px 20px',
                    }}
                />

                <div className="absolute inset-0 flex items-center justify-center">
                    <span
                        className="text-5xl sm:text-6xl opacity-80 animate-float"
                        style={{ animationDuration: `${3 + index}s` }}
                    >
                        {project.icon}
                    </span>
                </div>

                {/* Company badge */}
                <div
                    className="absolute rounded-full bg-black/30 backdrop-blur-sm text-[10px] font-medium text-white/90"
                    style={{ top: '12px', left: '12px', padding: '6px 12px' }}
                >
                    {project.company}
                </div>
            </div>

            {/* Content */}
            <div style={{ padding: '20px' }}>
                <h3 className="project-title text-gradient" style={{ marginBottom: '8px' }}>{project.title}</h3>
                <p className="project-description text-sm" style={{ marginBottom: '12px' }}>{project.description}</p>

                <div className="project-tags" style={{ marginBottom: '16px', display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {project.tags.map((tag) => (
                        <span key={tag} className="project-tag" style={{ padding: '4px 10px' }}>{tag}</span>
                    ))}
                </div>

                {/* Action buttons */}
                <div style={{ display: 'flex', gap: '8px' }}>
                    <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 rounded-lg bg-white/5 border border-white/10 text-xs font-medium hover:bg-white/10 hover:border-purple-500/50 transition-all duration-300 flex items-center justify-center"
                        style={{ padding: '10px 12px', gap: '6px' }}
                    >
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                        Live
                    </a>
                    <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 rounded-lg bg-white/5 border border-white/10 text-xs font-medium hover:bg-white/10 hover:border-cyan-500/50 transition-all duration-300 flex items-center justify-center"
                        style={{ padding: '10px 12px', gap: '6px' }}
                    >
                        <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                        </svg>
                        GitHub
                    </a>
                </div>
            </div>
        </div>
    );
}

export default function ProjectsSection() {
    const sectionRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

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

    return (
        <section
            id="projects"
            ref={sectionRef}
            className="relative"
            style={{ paddingTop: '100px', paddingBottom: '100px' }}
        >
            <div className="absolute top-1/2 right-0 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-56 h-56 bg-cyan-500/10 rounded-full blur-3xl" />

            <div className="max-w-6xl mx-auto relative z-10" style={{ padding: '0 24px' }}>
                {/* Section Header */}
                <div style={{ textAlign: 'center', marginBottom: '48px' }}>
                    <span
                        className={`inline-block text-xs font-semibold text-cyan-400 uppercase tracking-widest ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
                        style={{ marginBottom: '12px', display: 'block' }}
                    >
                        Portfolio
                    </span>
                    <h2
                        className={`section-title ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
                        style={{ animationDelay: '0.1s', marginBottom: '12px' }}
                    >
                        Featured <span className="text-gradient">Projects</span>
                    </h2>
                    <p
                        className={`section-subtitle mx-auto text-sm ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
                        style={{ animationDelay: '0.2s' }}
                    >
                        Real-world applications built with modern technologies
                    </p>
                </div>

                {/* Projects Grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3" style={{ gap: '24px' }}>
                    {projects.map((project, index) => (
                        <ProjectCard
                            key={project.id}
                            project={project}
                            index={index}
                            isVisible={isVisible}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
