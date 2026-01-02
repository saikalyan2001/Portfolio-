'use client';

import { useState, useEffect } from 'react';

const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'contact', label: 'Contact' },
];

export default function Navigation() {
    const [activeSection, setActiveSection] = useState('home');
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);

            const sections = navItems.map(item => document.getElementById(item.id));
            const scrollPosition = window.scrollY + window.innerHeight / 3;

            sections.forEach((section, index) => {
                if (section) {
                    const sectionTop = section.offsetTop;
                    const sectionBottom = sectionTop + section.offsetHeight;

                    if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                        setActiveSection(navItems[index].id);
                    }
                }
            });
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
        setIsMobileMenuOpen(false);
    };

    return (
        <>
            {/* Desktop Navigation */}
            <nav
                className="nav-floating hidden md:flex"
                style={{
                    boxShadow: isScrolled ? '0 8px 32px rgba(0, 0, 0, 0.3)' : 'none',
                }}
            >
                <div className="flex items-center gap-1 mr-3 pr-3 border-r border-white/10">
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center text-white font-bold text-xs">
                        SB
                    </div>
                </div>

                {navItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => scrollToSection(item.id)}
                        className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                    >
                        {item.label}
                    </button>
                ))}
            </nav>

            {/* Mobile Menu Button */}
            <button
                className="fixed top-5 right-5 z-[1001] md:hidden w-10 h-10 rounded-full glass-panel flex items-center justify-center"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label="Toggle menu"
            >
                <div className="flex flex-col gap-1">
                    <span
                        className={`w-4 h-0.5 bg-white transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}
                    />
                    <span
                        className={`w-4 h-0.5 bg-white transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : ''}`}
                    />
                    <span
                        className={`w-4 h-0.5 bg-white transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}
                    />
                </div>
            </button>

            {/* Mobile Menu */}
            <div
                className={`fixed inset-0 z-[1000] md:hidden transition-all duration-500 ${isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
                    }`}
                style={{
                    background: 'rgba(5, 5, 16, 0.98)',
                    backdropFilter: 'blur(20px)',
                }}
            >
                <div className="flex flex-col items-center justify-center h-full gap-5">
                    {navItems.map((item, index) => (
                        <button
                            key={item.id}
                            onClick={() => scrollToSection(item.id)}
                            className={`text-xl font-semibold transition-all duration-300 ${activeSection === item.id
                                    ? 'text-white'
                                    : 'text-white/50 hover:text-white'
                                }`}
                            style={{
                                animationDelay: `${index * 0.1}s`,
                                animation: isMobileMenuOpen ? 'fadeInUp 0.5s ease forwards' : 'none',
                            }}
                        >
                            {item.label}
                        </button>
                    ))}
                </div>
            </div>
        </>
    );
}
