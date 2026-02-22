import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '#home' },
        { name: 'About', href: '#about' },
        { name: 'Phases', href: '#phases' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <>
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '100%',
                    zIndex: 100,
                    padding: scrolled ? '1rem 5%' : '2rem 5%',
                    background: scrolled ? 'rgba(250, 250, 250, 0.95)' : 'transparent',
                    backdropFilter: scrolled ? 'blur(10px)' : 'none',
                    borderBottom: scrolled ? '1px solid rgba(142,22,45,0.1)' : 'none',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    transition: 'all 0.4s ease'
                }}
            >
                <a href="#home" style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                    <img src="/logo.png" alt="InnovMind Logo" style={{ height: '40px', objectFit: 'contain' }} />
                </a>

                {/* Desktop Nav */}
                <div style={{ display: 'flex', gap: '2rem' }} className="hidden-mobile">
                    {navLinks.map((link, i) => (
                        <a key={i} href={link.href} style={{
                            fontSize: '0.9rem',
                            fontWeight: 600,
                            textTransform: 'uppercase',
                            letterSpacing: '0.1em',
                            color: 'var(--text-muted)',
                            transition: 'color 0.3s ease'
                        }} onMouseEnter={(e) => e.target.style.color = 'var(--text-main)'}
                            onMouseLeave={(e) => e.target.style.color = 'var(--text-muted)'}>
                            {link.name}
                        </a>
                    ))}
                </div>

                {/* Mobile Toggle */}
                <button className="mobile-only" onClick={() => setIsOpen(!isOpen)} style={{ color: 'var(--text-main)' }}>
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </motion.nav>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        style={{
                            position: 'fixed',
                            top: '80px',
                            left: 0,
                            width: '100%',
                            background: 'rgba(250, 250, 250, 0.98)',
                            backdropFilter: 'blur(10px)',
                            padding: '2rem 5%',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '1.5rem',
                            zIndex: 99,
                            borderBottom: '1px solid rgba(142,22,45,0.1)'
                        }}
                    >
                        {navLinks.map((link, i) => (
                            <a
                                key={i}
                                href={link.href}
                                onClick={() => setIsOpen(false)}
                                style={{ fontSize: '1.2rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-main)' }}
                            >
                                {link.name}
                            </a>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>

            <style>{`
        @media (min-width: 769px) { .mobile-only { display: none !important; } }
        @media (max-width: 768px) { .hidden-mobile { display: none !important; } }
      `}</style>
        </>
    );
};

export default Navbar;
