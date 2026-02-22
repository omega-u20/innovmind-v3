import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Wrench, Trophy, TrendingUp, Compass } from 'lucide-react';

const About = () => {
    const pillars = [
        { title: 'LEARN', description: 'Expert-led webinars on robotics fundamentals, Arduino programming & simulation tools.', icon: <BookOpen size={32} color="var(--accent-1)" /> },
        { title: 'BUILD', description: 'Design and construct real maze-solving robots with hands-on engineering experience.', icon: <Wrench size={32} color="var(--accent-2)" /> },
        { title: 'COMPETE', description: 'Put your skills to the ultimate test in an on-ground competition at SLTC Main Campus.', icon: <Trophy size={32} color="var(--accent-3)" /> },
        { title: 'GROW', description: 'Collaborate, network, and emerge as a stronger, more capable innovator.', icon: <TrendingUp size={32} color="var(--text-main)" /> }
    ];

    return (
        <section id="about" className="section" style={{ background: 'var(--white)', position: 'relative' }}>

            {/* Maze Watermark */}
            <div style={{ position: 'absolute', top: '10%', right: '-5%', opacity: 0.03, pointerEvents: 'none' }}>
                <Compass size={400} />
            </div>

            <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                <motion.div
                    initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8 }}
                    style={{ display: 'flex', flexDirection: 'column', gap: '2rem', marginBottom: '5rem', maxWidth: '800px' }}
                >
                    <h2 className="heading-section">
                        <span style={{ color: 'var(--text-main)' }}>More Than a </span> <br />
                        <span className="text-gradient">Competition</span>
                    </h2>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', fontSize: '1.2rem', color: 'var(--text-muted)', lineHeight: '1.8' }}>
                        <p>
                            InnovMind v3.0 is the flagship robotics event of the IEEE Industry Applications Society Student Branch Chapter at Sri Lanka Technology Campus — a platform engineered to ignite the next generation of innovators.
                        </p>
                        <p style={{ color: 'var(--text-main)', background: 'rgba(142,22,45,0.03)', padding: '1.5rem', borderRadius: '15px', fontWeight: 500, borderLeft: '4px solid var(--accent-1)' }}>
                            We don't just host a competition. We build engineers. From foundational robotics theory to live <strong>micromouse maze-solving</strong> showdowns, every phase is designed to push your limits and expand your capabilities.
                        </p>
                        <p>
                            Open to undergraduates and school students across Sri Lanka, InnovMind v3.0 is where bold ideas meet real engineering challenges.
                        </p>
                    </div>
                </motion.div>

                {/* Pillars Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
                    {pillars.map((pillar, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.6, delay: index * 0.15 }}
                            className="glass-card"
                            style={{ padding: '2.5rem 2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', background: '#FFFFFF' }}
                        >
                            <div style={{ background: 'rgba(142,22,45,0.05)', border: '1px solid rgba(142,22,45,0.1)', display: 'inline-flex', padding: '1rem', borderRadius: '15px', alignSelf: 'flex-start' }}>
                                {pillar.icon}
                            </div>
                            <h3 style={{ fontSize: '1.5rem', fontWeight: 800, letterSpacing: '0.1em', color: 'var(--text-main)' }}>{pillar.title}</h3>
                            <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>{pillar.description}</p>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default About;
