import React from 'react';
import { Facebook, Linkedin, Instagram, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

const Footer = () => {
    return (
        <footer style={{ background: '#0a0a0c', color: 'var(--white)', padding: '4rem 5% 2rem 5%', borderTop: '2px solid var(--accent-1)' }}>
            <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>

                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '1.5rem' }}>
                    <img src="/logo.png" alt="InnovMind v3.0" style={{ height: '60px', opacity: 0.9, filter: 'brightness(0) invert(1)' }} />
                    <div>
                        <h3 style={{ fontSize: '1.5rem', fontWeight: 800, letterSpacing: '0.1em' }}>IEEE IAS SBC OF SLTC</h3>
                        <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem', fontSize: '0.9rem' }}>Sri Lanka Technology Campus, Padukka</p>
                    </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem' }}>
                    <motion.a whileHover={{ y: -5, color: '#1877F2' }} href="https://www.facebook.com/ieeeiassltc/" target="_blank" rel="noreferrer" style={{ color: 'var(--text-muted)', transition: 'color 0.3s' }}>
                        <Facebook size={24} />
                    </motion.a>
                    <motion.a whileHover={{ y: -5, color: '#0A66C2' }} href="https://www.linkedin.com/company/ieee-ias-sbc-of-sltc/" target="_blank" rel="noreferrer" style={{ color: 'var(--text-muted)', transition: 'color 0.3s' }}>
                        <Linkedin size={24} />
                    </motion.a>
                    <motion.a whileHover={{ y: -5, color: '#E4405F' }} href="https://www.instagram.com/ieee_ias_sltc/" target="_blank" rel="noreferrer" style={{ color: 'var(--text-muted)', transition: 'color 0.3s' }}>
                        <Instagram size={24} />
                    </motion.a>
                    <motion.a whileHover={{ y: -5, color: 'var(--accent-1)' }} href="#" target="_blank" rel="noreferrer" style={{ color: 'var(--text-muted)', transition: 'color 0.3s' }}>
                        <Globe size={24} />
                    </motion.a>
                </div>

                <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    <p>© {new Date().getFullYear()} IEEE Industry Applications Society Student Branch Chapter of SLTC. All Rights Reserved.</p>
                    <p style={{ fontWeight: 600 }}>InnovMind v3.0 — <span style={{ color: 'var(--accent-1)' }}>Inspire Ingenious Minds</span></p>
                </div>

            </div>
        </footer>
    );
};

export default Footer;
