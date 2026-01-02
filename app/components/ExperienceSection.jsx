'use client';

import { useEffect, useRef, useState } from 'react';

const experiences = [
    {
        id: 1,
        role: 'Frontend Web Developer',
        company: "Flavour's Ocean",
        duration: '2023 - Present',
        description: 'Developed and optimized the website using React.js, resulting in improved performance and a seamless user experience.',
        achievements: [
            'Implemented state management with React Context API',
            'Collaborated with UI/UX designers and backend developers',
            'Integrated REST APIs and delivered new features',
            'Conducted code reviews for quality and maintainability',
        ],
        gradient: 'from-orange-500 to-red-500',
        liveUrl: 'https://flavoursocean.com',
    },
    {
        id: 2,
        role: 'MERN Developer',
        company: 'Satya Tech World',
        duration: '2023',
        description: 'Developed a full-stack web application to automate employee attendance tracking and salary calculation using the MERN stack.',
        achievements: [
            'Built role-based access control (Super Admin, Admin)',
            'Implemented RESTful APIs for attendance and payroll',
            'Created Admin dashboard with attendance reports',
            'Implemented salary slip generation system',
        ],
        gradient: 'from-blue-500 to-cyan-500',
        liveUrl: 'https://standardinfratech.netlify.app',
    },
];

const education = [
    {
        id: 1,
        degree: 'B.Tech in Computer Science',
        institution: 'Gitam University',
        duration: 'Jul 2019 – Apr 2023',
        grade: 'CGPA: 8.28',
        gradient: 'from-purple-500 to-pink-500',
    },
    {
        id: 2,
        degree: 'Intermediate (MPC)',
        institution: 'Narayana College',
        duration: 'Jun 2017 – Mar 2019',
        grade: 'CGPA: 9.67',
        gradient: 'from-green-500 to-teal-500',
    },
    {
        id: 3,
        degree: 'SSC',
        institution: 'Vignan Vihar High School',
        duration: 'Jun 2016 – Mar 2017',
        grade: 'CGPA: 9.2',
        gradient: 'from-yellow-500 to-orange-500',
    },
];

function TimelineItem({ experience, index, isVisible }) {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <div
            className={`timeline-item ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
            style={{ animationDelay: `${index * 0.15}s` }}
        >
            <div
                className={`absolute top-1.5 rounded-full bg-gradient-to-br ${experience.gradient}`}
                style={{
                    left: '-36px',
                    width: '10px',
                    height: '10px',
                    boxShadow: `0 0 16px ${experience.gradient.includes('orange') ? 'rgba(249, 115, 22, 0.5)' : 'rgba(6, 182, 212, 0.5)'}`,
                }}
            />

            <div
                className="glass-panel cursor-pointer transition-all duration-500 hover:border-purple-500/30"
                style={{ padding: '20px' }}
                onClick={() => setIsExpanded(!isExpanded)}
            >
                <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                    <div>
                        <span className={`inline-block text-[10px] font-bold uppercase tracking-wider bg-gradient-to-r ${experience.gradient} bg-clip-text text-transparent mb-1`}>
                            {experience.duration}
                        </span>
                        <h3 className="text-lg font-bold text-white">{experience.role}</h3>
                        <p className="text-white/60 font-medium text-sm">{experience.company}</p>
                    </div>

                    <div className="flex items-center gap-2">
                        {experience.liveUrl && (
                            <a
                                href={experience.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="rounded-lg glass-panel text-[10px] font-medium text-purple-400 hover:text-purple-300 transition-colors"
                                style={{ padding: '6px 12px' }}
                            >
                                View Live ↗
                            </a>
                        )}
                        <button
                            className="rounded-full glass-panel flex items-center justify-center transition-transform duration-300"
                            style={{ width: '24px', height: '24px', transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)' }}
                        >
                            <svg className="w-3 h-3 text-white/60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                        </button>
                    </div>
                </div>

                <p className="text-white/70 leading-relaxed text-sm">{experience.description}</p>

                <div
                    className={`overflow-hidden transition-all duration-500 ${isExpanded ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0'}`}
                >
                    <div className="pt-3 border-t border-white/10 mt-3">
                        <h4 className="text-xs font-semibold text-white/80 mb-2 uppercase tracking-wider">Key Achievements</h4>
                        <ul className="space-y-1.5">
                            {experience.achievements.map((achievement, i) => (
                                <li
                                    key={i}
                                    className="flex items-start gap-2 text-white/60 text-sm"
                                >
                                    <span className={`mt-1.5 w-1.5 h-1.5 rounded-full bg-gradient-to-br ${experience.gradient} flex-shrink-0`} />
                                    {achievement}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function ExperienceSection() {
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
            id="experience"
            ref={sectionRef}
            className="relative"
            style={{ paddingTop: '100px', paddingBottom: '100px' }}
        >
            <div className="absolute left-0 top-1/4 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl" />
            <div className="absolute right-0 bottom-1/4 w-40 h-40 bg-cyan-500/10 rounded-full blur-3xl" />

            <div className="max-w-6xl mx-auto relative z-10" style={{ padding: '0 24px' }}>
                <div className="grid lg:grid-cols-2" style={{ gap: '48px' }}>
                    {/* Experience Column */}
                    <div>
                        <div style={{ marginBottom: '32px' }}>
                            <span
                                className={`inline-block text-xs font-semibold text-orange-400 uppercase tracking-widest ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
                                style={{ marginBottom: '12px', display: 'block' }}
                            >
                                Experience
                            </span>
                            <h2
                                className={`section-title ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
                                style={{ animationDelay: '0.1s' }}
                            >
                                Work <span className="text-gradient">Journey</span>
                            </h2>
                        </div>

                        <div className="timeline">
                            <div
                                className={`absolute left-0 top-0 w-0.5 bg-gradient-to-b from-orange-500 via-cyan-500 to-purple-500 transition-all duration-1000 ${isVisible ? 'h-full' : 'h-0'}`}
                                style={{ transitionDelay: '0.3s' }}
                            />

                            {experiences.map((exp, index) => (
                                <TimelineItem
                                    key={exp.id}
                                    experience={exp}
                                    index={index}
                                    isVisible={isVisible}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Education Column */}
                    <div>
                        <div style={{ marginBottom: '32px' }}>
                            <span
                                className={`inline-block text-xs font-semibold text-green-400 uppercase tracking-widest ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
                                style={{ animationDelay: '0.2s', marginBottom: '12px', display: 'block' }}
                            >
                                Education
                            </span>
                            <h2
                                className={`section-title ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
                                style={{ animationDelay: '0.3s' }}
                            >
                                Academic <span className="text-gradient">Background</span>
                            </h2>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            {education.map((edu, index) => (
                                <div
                                    key={edu.id}
                                    className={`glass-panel ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
                                    style={{ animationDelay: `${0.4 + index * 0.1}s`, padding: '20px' }}
                                >
                                    <div className="flex items-start" style={{ gap: '16px' }}>
                                        <div
                                            className={`rounded-xl bg-gradient-to-br ${edu.gradient} flex items-center justify-center text-lg flex-shrink-0`}
                                            style={{ width: '40px', height: '40px' }}
                                        >
                                            🎓
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="font-bold text-white text-sm">{edu.degree}</h3>
                                            <p className="text-white/60 text-xs">{edu.institution}</p>
                                            <div className="flex items-center" style={{ gap: '12px', marginTop: '8px' }}>
                                                <span className="text-[10px] text-white/40">{edu.duration}</span>
                                                <span className={`text-[10px] font-semibold bg-gradient-to-r ${edu.gradient} bg-clip-text text-transparent`}>
                                                    {edu.grade}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Resume Download */}
                        <div
                            className={`${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
                            style={{ animationDelay: '0.7s', marginTop: '32px' }}
                        >
                            <button className="quantum-button w-full sm:w-auto group">
                                <span className="relative z-10 flex items-center justify-center" style={{ gap: '8px' }}>
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                    </svg>
                                    Download Resume
                                </span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
