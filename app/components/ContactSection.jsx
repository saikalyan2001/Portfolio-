'use client';

import { useEffect, useRef, useState } from 'react';

const contactMethods = [
    {
        id: 'email',
        icon: '✉️',
        title: 'Email',
        value: 'saikalyan20013@gmail.com',
        link: 'mailto:saikalyan20013@gmail.com',
    },
    {
        id: 'phone',
        icon: '📱',
        title: 'Phone',
        value: '+91 7981911791',
        link: 'tel:+917981911791',
    },
    {
        id: 'linkedin',
        icon: '💼',
        title: 'LinkedIn',
        value: 'linkedin.com/in/saikalyan',
        link: 'https://linkedin.com',
    },
    {
        id: 'github',
        icon: '🐙',
        title: 'GitHub',
        value: 'github.com/saikalyan',
        link: 'https://github.com',
    },
];

export default function ContactSection() {
    const sectionRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);
    const [formState, setFormState] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [focusedField, setFocusedField] = useState(null);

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

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        await new Promise(resolve => setTimeout(resolve, 2000));

        setIsSubmitting(false);
        setFormState({ name: '', email: '', subject: '', message: '' });
        alert('Message sent successfully! (This is a demo)');
    };

    const handleChange = (e) => {
        setFormState(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    };

    return (
        <section
            id="contact"
            ref={sectionRef}
            className="relative"
            style={{ paddingTop: '100px', paddingBottom: '100px' }}
        >
            <div className="absolute top-0 left-1/4 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-56 h-56 bg-cyan-500/10 rounded-full blur-3xl" />

            <div className="max-w-6xl mx-auto relative z-10" style={{ padding: '0 24px' }}>
                {/* Section Header */}
                <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                    <span
                        className={`inline-block text-xs font-semibold text-green-400 uppercase tracking-widest ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
                        style={{ marginBottom: '12px', display: 'block' }}
                    >
                        Get In Touch
                    </span>
                    <h2
                        className={`section-title ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
                        style={{ animationDelay: '0.1s', marginBottom: '12px' }}
                    >
                        Let&apos;s <span className="holographic-text">Connect</span>
                    </h2>
                    <p
                        className={`section-subtitle mx-auto text-sm ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
                        style={{ animationDelay: '0.2s' }}
                    >
                        Have a project in mind? Let&apos;s create something extraordinary together.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 max-w-5xl mx-auto" style={{ gap: '32px' }}>
                    {/* Contact Form */}
                    <div
                        className={`${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
                        style={{ animationDelay: '0.3s' }}
                    >
                        <div className="glass-panel" style={{ padding: '24px' }}>
                            <h3 className="text-lg font-bold" style={{ marginBottom: '20px' }}>Send a Message</h3>

                            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                {/* Name Field */}
                                <div style={{ position: 'relative' }}>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formState.name}
                                        onChange={handleChange}
                                        onFocus={() => setFocusedField('name')}
                                        onBlur={() => setFocusedField(null)}
                                        required
                                        className="w-full bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-purple-500/50 transition-colors duration-300"
                                        style={{ padding: '14px 16px' }}
                                        placeholder="Your Name"
                                    />
                                    <label
                                        className="transition-all duration-300 pointer-events-none"
                                        style={{
                                            position: 'absolute',
                                            left: '16px',
                                            top: formState.name || focusedField === 'name' ? '-8px' : '14px',
                                            fontSize: formState.name || focusedField === 'name' ? '10px' : '14px',
                                            color: formState.name || focusedField === 'name' ? '#a855f7' : 'rgba(255,255,255,0.5)',
                                            backgroundColor: formState.name || focusedField === 'name' ? '#050510' : 'transparent',
                                            padding: formState.name || focusedField === 'name' ? '0 6px' : '0',
                                        }}
                                    >
                                        Your Name
                                    </label>
                                </div>

                                {/* Email Field */}
                                <div style={{ position: 'relative' }}>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formState.email}
                                        onChange={handleChange}
                                        onFocus={() => setFocusedField('email')}
                                        onBlur={() => setFocusedField(null)}
                                        required
                                        className="w-full bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-purple-500/50 transition-colors duration-300"
                                        style={{ padding: '14px 16px' }}
                                        placeholder="Email Address"
                                    />
                                    <label
                                        className="transition-all duration-300 pointer-events-none"
                                        style={{
                                            position: 'absolute',
                                            left: '16px',
                                            top: formState.email || focusedField === 'email' ? '-8px' : '14px',
                                            fontSize: formState.email || focusedField === 'email' ? '10px' : '14px',
                                            color: formState.email || focusedField === 'email' ? '#a855f7' : 'rgba(255,255,255,0.5)',
                                            backgroundColor: formState.email || focusedField === 'email' ? '#050510' : 'transparent',
                                            padding: formState.email || focusedField === 'email' ? '0 6px' : '0',
                                        }}
                                    >
                                        Email Address
                                    </label>
                                </div>

                                {/* Subject Field */}
                                <div style={{ position: 'relative' }}>
                                    <input
                                        type="text"
                                        name="subject"
                                        value={formState.subject}
                                        onChange={handleChange}
                                        onFocus={() => setFocusedField('subject')}
                                        onBlur={() => setFocusedField(null)}
                                        required
                                        className="w-full bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-purple-500/50 transition-colors duration-300"
                                        style={{ padding: '14px 16px' }}
                                        placeholder="Subject"
                                    />
                                    <label
                                        className="transition-all duration-300 pointer-events-none"
                                        style={{
                                            position: 'absolute',
                                            left: '16px',
                                            top: formState.subject || focusedField === 'subject' ? '-8px' : '14px',
                                            fontSize: formState.subject || focusedField === 'subject' ? '10px' : '14px',
                                            color: formState.subject || focusedField === 'subject' ? '#a855f7' : 'rgba(255,255,255,0.5)',
                                            backgroundColor: formState.subject || focusedField === 'subject' ? '#050510' : 'transparent',
                                            padding: formState.subject || focusedField === 'subject' ? '0 6px' : '0',
                                        }}
                                    >
                                        Subject
                                    </label>
                                </div>

                                {/* Message Field */}
                                <div style={{ position: 'relative' }}>
                                    <textarea
                                        name="message"
                                        value={formState.message}
                                        onChange={handleChange}
                                        onFocus={() => setFocusedField('message')}
                                        onBlur={() => setFocusedField(null)}
                                        required
                                        rows={4}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-purple-500/50 transition-colors duration-300 resize-none"
                                        style={{ padding: '14px 16px' }}
                                        placeholder="Your Message"
                                    />
                                    <label
                                        className="transition-all duration-300 pointer-events-none"
                                        style={{
                                            position: 'absolute',
                                            left: '16px',
                                            top: formState.message || focusedField === 'message' ? '-8px' : '14px',
                                            fontSize: formState.message || focusedField === 'message' ? '10px' : '14px',
                                            color: formState.message || focusedField === 'message' ? '#a855f7' : 'rgba(255,255,255,0.5)',
                                            backgroundColor: formState.message || focusedField === 'message' ? '#050510' : 'transparent',
                                            padding: formState.message || focusedField === 'message' ? '0 6px' : '0',
                                        }}
                                    >
                                        Your Message
                                    </label>
                                </div>

                                {/* Submit Button */}
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="quantum-button w-full disabled:opacity-70 disabled:cursor-not-allowed"
                                >
                                    <span className="relative z-10 flex items-center justify-center gap-2">
                                        {isSubmitting ? (
                                            <>
                                                <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                                </svg>
                                                Sending...
                                            </>
                                        ) : (
                                            <>
                                                Send Message
                                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                                                </svg>
                                            </>
                                        )}
                                    </span>
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* Contact Methods */}
                    <div
                        className={`${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
                        style={{ animationDelay: '0.4s' }}
                    >
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            <div className="glass-panel" style={{ padding: '20px' }}>
                                <h3 className="text-lg font-bold" style={{ marginBottom: '16px' }}>Contact Info</h3>

                                <div className="grid grid-cols-2" style={{ gap: '12px' }}>
                                    {contactMethods.map((method) => (
                                        <a
                                            key={method.id}
                                            href={method.link}
                                            target={method.id === 'email' || method.id === 'phone' ? '_self' : '_blank'}
                                            rel="noopener noreferrer"
                                            className="group rounded-xl bg-white/5 border border-white/10 hover:border-purple-500/50 transition-all duration-300 hover:translate-y-[-2px]"
                                            style={{ padding: '12px' }}
                                        >
                                            <div className="flex items-center" style={{ gap: '8px' }}>
                                                <span className="text-xl">{method.icon}</span>
                                                <div className="min-w-0">
                                                    <h4 className="text-xs font-semibold text-white group-hover:text-purple-400 transition-colors">{method.title}</h4>
                                                    <p className="text-[10px] text-white/50 truncate">{method.value}</p>
                                                </div>
                                            </div>
                                        </a>
                                    ))}
                                </div>
                            </div>

                            {/* Availability Banner */}
                            <div className="glass-panel border-green-500/20" style={{ padding: '20px' }}>
                                <div className="flex items-center" style={{ gap: '12px' }}>
                                    <div className="relative">
                                        <div
                                            className="rounded-full bg-green-500/20 flex items-center justify-center"
                                            style={{ width: '40px', height: '40px' }}
                                        >
                                            <span className="text-lg">🟢</span>
                                        </div>
                                        <div className="absolute inset-0 rounded-full bg-green-500/30 animate-ping" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-white text-sm">Currently Available</h4>
                                        <p className="text-xs text-white/60">Open for full-time opportunities</p>
                                    </div>
                                </div>
                            </div>

                            {/* Location */}
                            <div className="glass-panel" style={{ padding: '20px' }}>
                                <div className="flex items-center" style={{ gap: '12px' }}>
                                    <div
                                        className="rounded-full bg-purple-500/20 flex items-center justify-center"
                                        style={{ width: '40px', height: '40px' }}
                                    >
                                        <span className="text-lg">📍</span>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-white text-sm">Based in Hyderabad</h4>
                                        <p className="text-xs text-white/60">Open to remote work</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
