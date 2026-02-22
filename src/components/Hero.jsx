import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Zap } from 'lucide-react';

const Hero = () => {
    const words = "Inspire Ingenious Minds".split(" ");

    return (
        <section id="home" className="section" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>

            {/* Background Decor: Burgundy Glows */}
            <div style={{ position: 'absolute', top: '10%', left: '5%', width: '40vw', height: '40vw', background: 'var(--accent-1)', filter: 'blur(250px)', borderRadius: '50%', opacity: 0.15, zIndex: 0 }} />
            <div style={{ position: 'absolute', bottom: '10%', right: '5%', width: '30vw', height: '30vw', background: 'var(--accent-3)', filter: 'blur(200px)', borderRadius: '50%', opacity: 0.1, zIndex: 0 }} />

            {/* Decorative Maze Lines (Micromouse Theme) */}
            <motion.div
                initial={{ height: 0 }} animate={{ height: '300px' }} transition={{ duration: 1.5, ease: "easeInOut" }}
                style={{ position: 'absolute', top: '20%', left: '15%', width: '2px', background: 'var(--accent-1)', opacity: 0.3 }}
            />
            <motion.div
                initial={{ width: 0 }} animate={{ width: '200px' }} transition={{ duration: 1, delay: 1.5, ease: "easeInOut" }}
                style={{ position: 'absolute', top: 'calc(20% + 300px)', left: '15%', height: '2px', background: 'var(--accent-1)', opacity: 0.3 }}
            />
            <motion.div
                initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 2.5, type: 'spring' }}
                style={{ position: 'absolute', top: 'calc(20% + 288px)', left: 'calc(15% + 200px)', color: 'var(--accent-1)', opacity: 0.5 }}
            >
                <Cpu size={24} />
            </motion.div>

            <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>

                <motion.div
                    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
                    style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', background: 'rgba(255,255,255,0.8)', padding: '0.5rem 1.5rem', borderRadius: '50px', border: '1px solid rgba(142,22,45,0.1)' }}
                >
                    <Zap size={16} color="var(--accent-1)" />
                    <span style={{ fontSize: '0.85rem', letterSpacing: '0.2em', color: 'var(--accent-1)', fontWeight: 700 }}>
                        InnovMind v3.0
                    </span>
                    <span style={{ display: 'inline-block', width: '30px', height: '2px', background: 'rgba(142,22,45,0.2)' }} />
                    <span style={{ fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 600 }}>
                        IEEE IAS SBC OF SLTC PRESENTS
                    </span>
                </motion.div>

                <h1 className="heading-hero" style={{ marginBottom: '1.5rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem' }}>
                    {words.map((word, i) => (
                        <motion.span
                            key={i}
                            initial={{ opacity: 0, y: 50, rotate: 2 }}
                            animate={{ opacity: 1, y: 0, rotate: 0 }}
                            transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                            style={{ display: 'inline-block', color: i === 1 ? 'var(--accent-1)' : 'var(--text-main)', textShadow: i === 1 ? '0 10px 30px rgba(142, 22, 45, 0.2)' : 'none' }}
                        >
                            {word}
                        </motion.span>
                    ))}
                </h1>

                <motion.p
                    className="subheading"
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.6 }}
                    style={{ margin: '0 auto 3rem auto', fontSize: '1.2rem', maxWidth: '750px', color: 'var(--text-muted)' }}
                >
                    A multi-phase robotics competition where innovation meets intelligence. <br />
                    <span style={{ color: 'var(--accent-2)', fontWeight: 600 }}>Build. Code. Conquer the Maze.</span>
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.8 }}
                    style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}
                >
                    <a href="#phases" className="btn btn-primary">
                        Explore Phases
                    </a>
                    <a href="#countdown" className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ width: '8px', height: '8px', background: 'var(--accent-3)', borderRadius: '50%', display: 'inline-block', boxShadow: '0 0 10px rgba(217,37,70,0.5)' }} />
                        View Countdown
                    </a>
                </motion.div>

            </div>

            {/* Scroll indicator with mouse styling */}
            <motion.div
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 1 }}
                style={{ position: 'absolute', bottom: '40px', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}
            >
                <span style={{ fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 600 }}>Scroll</span>
                <div style={{ width: '20px', height: '30px', border: '2px solid rgba(142,22,45,0.3)', borderRadius: '15px', display: 'flex', justifyContent: 'center', padding: '4px' }}>
                    <motion.div
                        animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
                        style={{ width: '4px', height: '4px', background: 'var(--accent-1)', borderRadius: '50%' }}
                    />
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;
