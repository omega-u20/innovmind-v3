import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const CountdownSection = () => {
    const calculateTimeLeft = () => {
        const difference = +new Date('2026-03-08T13:00:00+05:30') - +new Date();
        let timeLeft = {};

        if (difference > 0) {
            timeLeft = {
                days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                minutes: Math.floor((difference / 1000 / 60) % 60),
                seconds: Math.floor((difference / 1000) % 60),
            };
        } else {
            timeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };
        }
        return timeLeft;
    };

    const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

    useEffect(() => {
        const timer = setTimeout(() => {
            setTimeLeft(calculateTimeLeft());
        }, 1000);
        return () => clearTimeout(timer);
    });

    const timeUnits = [
        { label: 'Days', value: timeLeft.days },
        { label: 'Hours', value: timeLeft.hours },
        { label: 'Minutes', value: timeLeft.minutes },
        { label: 'Seconds', value: timeLeft.seconds }
    ];

    return (
        <section id="countdown" className="section" style={{ background: '#FFFFFF', borderTop: '1px solid rgba(142,22,45,0.05)', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '80vw', height: '80vw', background: 'radial-gradient(circle, var(--accent-1) 0%, transparent 70%)', opacity: 0.05, filter: 'blur(100px)', zIndex: 0 }} />
            <div className="container" style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '3rem' }}>
                <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                    <h2 className="heading-section">The Arena <span className="text-gradient">Awaits</span></h2>
                    <p style={{ marginTop: '1rem', color: 'var(--text-muted)', fontSize: '1rem', letterSpacing: '0.15em', textTransform: 'uppercase', fontWeight: 600 }}>FINAL MAZE SOLVING COMPETITION · MARCH 8, 2026 · SLTC MAIN CAMPUS</p>
                </motion.div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', justifyContent: 'center' }}>
                    {timeUnits.map((unit, idx) => (
                        <motion.div key={idx} initial={{ scale: 0.8, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ delay: idx * 0.1, type: "spring", stiffness: 100 }} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                            <div style={{ width: '120px', height: '120px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3.5rem', fontWeight: 800, background: 'rgba(142,22,45,0.03)', border: '1px solid rgba(142,22,45,0.1)', borderRadius: '20px', boxShadow: '0 10px 30px rgba(142,22,45,0.05)', fontFamily: 'var(--font-display)', color: 'var(--accent-1)' }}>
                                {String(unit.value).padStart(2, '0')}
                            </div>
                            <span style={{ fontSize: '1rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>{unit.label}</span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CountdownSection;
