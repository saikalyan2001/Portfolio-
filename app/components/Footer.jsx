'use client';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    const socialLinks = [
        { name: 'GitHub', icon: '🐙', href: 'https://github.com' },
        { name: 'LinkedIn', icon: '💼', href: 'https://linkedin.com' },
        { name: 'Email', icon: '✉️', href: 'mailto:saikalyan20013@gmail.com' },
    ];

    const quickLinks = [
        { name: 'Home', href: '#home' },
        { name: 'About', href: '#about' },
        { name: 'Projects', href: '#projects' },
        { name: 'Contact', href: '#contact' },
    ];

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="relative overflow-hidden" style={{ paddingTop: '64px', paddingBottom: '32px' }}>
            <div className="absolute inset-0 bg-gradient-to-t from-purple-900/20 to-transparent pointer-events-none" />
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />

            <div className="max-w-6xl mx-auto relative z-10" style={{ padding: '0 24px' }}>
                <div className="grid md:grid-cols-3" style={{ gap: '32px', marginBottom: '40px' }}>
                    {/* Brand */}
                    <div>
                        <div className="flex items-center" style={{ gap: '8px', marginBottom: '12px' }}>
                            <div
                                className="rounded-full bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center text-white font-bold text-sm"
                                style={{ width: '32px', height: '32px' }}
                            >
                                SB
                            </div>
                            <span className="text-lg font-bold text-gradient">Saikalyan</span>
                        </div>
                        <p className="text-white/60 text-xs leading-relaxed" style={{ marginBottom: '16px' }}>
                            MERN Stack Developer building modern web applications with React.js, Node.js, and MongoDB.
                        </p>
                        <div style={{ display: 'flex', gap: '8px' }}>
                            {socialLinks.map((social) => (
                                <a
                                    key={social.name}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="rounded-full glass-panel flex items-center justify-center hover:border-purple-500/50 transition-all duration-300 hover:-translate-y-1"
                                    style={{ width: '32px', height: '32px' }}
                                    aria-label={social.name}
                                >
                                    <span className="text-sm">{social.icon}</span>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-xs font-semibold text-white/80 uppercase tracking-wider" style={{ marginBottom: '12px' }}>Quick Links</h3>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                            {quickLinks.map((link) => (
                                <li key={link.name}>
                                    <a
                                        href={link.href}
                                        className="text-white/60 hover:text-purple-400 transition-colors duration-300 text-xs"
                                    >
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-xs font-semibold text-white/80 uppercase tracking-wider" style={{ marginBottom: '12px' }}>Contact</h3>
                        <ul className="text-xs text-white/60" style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                            <li>📍 Hyderabad, India</li>
                            <li>✉️ saikalyan20013@gmail.com</li>
                            <li>📱 +91 7981911791</li>
                        </ul>
                    </div>
                </div>

                {/* Bottom bar */}
                <div
                    className="border-t border-white/10 flex flex-col sm:flex-row items-center justify-between"
                    style={{ paddingTop: '24px', gap: '12px' }}
                >
                    <p className="text-white/40 text-xs">
                        © {currentYear} Saikalyan Bursu. All rights reserved.
                    </p>

                    <button
                        onClick={scrollToTop}
                        className="group flex items-center text-white/40 hover:text-purple-400 text-xs transition-colors"
                        style={{ gap: '8px' }}
                    >
                        Back to top
                        <div
                            className="rounded-full glass-panel flex items-center justify-center group-hover:border-purple-500/50 transition-all group-hover:-translate-y-1"
                            style={{ width: '24px', height: '24px' }}
                        >
                            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                            </svg>
                        </div>
                    </button>
                </div>
            </div>
        </footer>
    );
}
