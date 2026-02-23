import React, { useRef } from 'react';
import { motion, useMotionValue, useTransform, useSpring, useScroll } from 'framer-motion';

const TradingCard = ({ phase, i }) => {
    const ref = useRef(null);

    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const springConfig = { damping: 20, stiffness: 200, mass: 0.5 };

    // Create rotation values that are smoothed by springs
    const rotateXRaw = useTransform(y, [-200, 200], [15, -15]);
    const rotateYRaw = useTransform(x, [-200, 200], [-15, 15]);

    const rotateX = useSpring(rotateXRaw, springConfig);
    const rotateY = useSpring(rotateYRaw, springConfig);

    // Holographic glare effect
    const glareX = useTransform(x, [-200, 200], [100, -100]);
    const glareY = useTransform(y, [-200, 200], [100, -100]);
    const glareOpacity = useTransform(x, [-200, 200], [0.1, 0.4]);

    const handleMouseMove = (e) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        // Calculate distance from center of card
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        x.set(e.clientX - centerX);
        y.set(e.clientY - centerY);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
                perspective: 1200,
                margin: '0 auto',
                width: '100%',
                maxWidth: '850px',
                position: 'relative'
            }}
        >
            <div
                style={{
                    background: '#FFFFFF',
                    borderRadius: '25px',
                    border: '2px solid rgba(142,22,45,0.15)',
                    padding: '3rem',
                    position: 'relative',
                    overflow: 'hidden',
                    boxShadow: '0 25px 50px -12px rgba(142,22,45,0.15), inset 0 0 0 4px rgba(255,255,255,0.5)',
                    transform: 'translateZ(30px)', // Lift slightly
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1.5rem',
                }}
            >
                {/* Holographic Glare Overlay */}
                <motion.div
                    style={{
                        position: 'absolute',
                        top: '-50%', left: '-50%',
                        width: '200%', height: '200%',
                        background: 'linear-gradient(115deg, transparent 20%, rgba(142,22,45,0.3) 30%, transparent 40%, transparent 60%, rgba(217,37,70,0.4) 70%, transparent 80%)',
                        x: glareX,
                        y: glareY,
                        opacity: glareOpacity,
                        pointerEvents: 'none',
                        mixBlendMode: 'overlay',
                        zIndex: 2,
                    }}
                />

                {/* Phase Number Background */}
                <span style={{
                    position: 'absolute',
                    right: '0',
                    bottom: '-2rem',
                    fontSize: '14rem',
                    fontWeight: 900,
                    color: 'rgba(142,22,45,0.03)',
                    lineHeight: 0.8,
                    fontFamily: 'var(--font-display)',
                    pointerEvents: 'none',
                    transform: 'translateZ(-10px)',
                    zIndex: 0
                }}>
                    {phase.id}
                </span>

                <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--accent-1)', fontSize: '1rem', fontWeight: 800, letterSpacing: '0.1em' }}>
                    <span>PHASE {phase.id}</span>
                    <span style={{ width: '40px', height: '3px', background: 'var(--accent-1)', borderRadius: '2px' }} />
                    <span>{phase.title}</span>
                </div>

                <h3 style={{ position: 'relative', zIndex: 1, fontSize: '2.5rem', marginTop: '0.5rem', color: 'var(--text-main)', fontWeight: 800 }}>
                    {phase.date} <br />
                    <span style={{ fontSize: '1.4rem', color: 'var(--text-muted)', fontWeight: 600 }}>{phase.time}</span>
                </h3>

                <p style={{ position: 'relative', zIndex: 1, fontSize: '1.2rem', color: 'var(--text-muted)', lineHeight: 1.6, maxWidth: '90%' }}>
                    {phase.description}
                </p>
            </div>
        </motion.div>
    );
};

const Timeline = ({ timelineEvents }) => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start center", "end end"]
    });

    return (
        <div ref={containerRef} style={{ marginTop: '5rem', height: '200vh', position: 'relative' }}>
            <div style={{ position: 'sticky', top: '20vh', background: '#FFFFFF', padding: '4rem', borderRadius: '30px', border: '1px solid rgba(142,22,45,0.1)', boxShadow: '0 10px 40px rgba(0,0,0,0.02)' }}>
                <h2 style={{ fontSize: '2.5rem', marginBottom: '4rem', textAlign: 'center', fontWeight: 800, color: 'var(--text-main)' }}>Event Timeline</h2>

                <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: '3rem' }}>

                    {/* Background faint line */}
                    <div style={{ position: 'absolute', left: '26px', top: '0', bottom: '0', width: '2px', background: 'var(--accent-1)', opacity: 0.1 }} />

                    {/* Animated drawing line */}
                    <motion.div style={{
                        position: 'absolute', left: '26px', top: '0', bottom: '0', width: '2px', background: 'var(--accent-1)', originY: 0,
                        scaleY: scrollYProgress
                    }} />

                    {timelineEvents.map((timeline, idx) => {
                        // Calculate when each item should appear based on scroll progress (0 to 1)
                        const startReveal = idx * (1 / timelineEvents.length);
                        const opacity = useTransform(scrollYProgress, [startReveal, startReveal + 0.1], [0.3, 1]);
                        const scale = useTransform(scrollYProgress, [startReveal, startReveal + 0.1], [0.8, 1]);
                        const y = useTransform(scrollYProgress, [startReveal, startReveal + 0.1], [20, 0]);

                        return (
                            <motion.div key={idx} style={{ opacity, scale, y, display: 'flex', gap: '2rem', alignItems: 'flex-start', position: 'relative' }}>
                                <div style={{ width: '14px', height: '14px', borderRadius: '50%', background: idx === 3 ? 'var(--accent-3)' : 'var(--accent-1)', display: 'flex', flexShrink: 0, marginTop: '8px', zIndex: 1, marginLeft: '20px', boxShadow: `0 0 0 4px #FFF, 0 0 0 6px ${idx === 3 ? 'var(--accent-3)' : 'var(--accent-1)'}` }} />
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                    <h4 style={{ fontSize: '1.4rem', fontWeight: 600, color: 'var(--text-main)' }}>{timeline.name}</h4>
                                    <p style={{ color: 'var(--text-muted)', fontSize: '1rem', fontWeight: 500 }}>{timeline.date}</p>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

const Phases = () => {
    const phases = [
        { id: '01', title: 'WEBINAR I', date: 'February 13, 2026', time: '7:00 PM – 9:00 PM', description: 'Introduction to Robotics — Kick off your journey with an expert-led deep dive into the world of robotics. Grasp the fundamentals that power modern autonomous machines.' },
        { id: '02', title: 'WEBINAR II', date: 'February 16, 2026', time: '7:00 PM – 9:00 PM', description: 'Robot Building & Simulation — Get hands-on with Arduino programming and simulation environments. Move from theory to execution and build your robot from scratch.' },
        { id: '03', title: 'FINAL COMPETITION', date: 'March 8, 2026', time: '1:00 PM – 6:00 PM', description: 'On-Ground Maze Challenge — The arena is set at SLTC Main Campus Premises. Deploy your robot, navigate the maze, and compete for glory in the ultimate engineering showdown.' }
    ];

    const timelineEvents = [
        { name: 'Registrations & Promotions Open', date: 'December 30, 2025' },
        { name: 'Webinar 1 — Introduction to Robotics', date: 'February 13, 2026  ·  7:00 PM – 9:00 PM' },
        { name: 'Webinar 2 — Robot Building & Simulation', date: 'February 16, 2026  ·  7:00 PM – 9:00 PM' },
        { name: 'Final Competition — Maze Solving Challenge', date: 'March 8, 2026  ·  1:00 PM – 6:00 PM' },
    ];

    return (
        <section id="phases" className="section" style={{ position: 'relative', background: '#FAFAFA' }}>
            <div className="container" style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', gap: '6rem' }}>

                <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} style={{ textAlign: 'center' }}>
                    <span style={{ display: 'block', fontSize: '1rem', letterSpacing: '0.2em', color: 'var(--accent-1)', marginBottom: '1rem', fontWeight: 800 }}>EVENT PHASES</span>
                    <h2 className="heading-section">Three Phases. <br /> <span className="text-gradient">One Mission.</span></h2>
                </motion.div>

                {/* TRADING CARDS GRID */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem', perspective: '1200px' }}>
                    {phases.map((phase, i) => (
                        <TradingCard key={i} phase={phase} i={i} />
                    ))}
                </div>

                {/* SCROLL LOCKED EVENT TIMELINE */}
                <Timeline timelineEvents={timelineEvents} />

            </div>
        </section>
    );
};

export default Phases;
