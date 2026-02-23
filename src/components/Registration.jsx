import React from 'react';
import { motion } from 'framer-motion';
import { CalendarCheck, Users } from 'lucide-react';

const Registration = () => {
    return (
        <section id="registration" className="section" style={{ background: 'var(--white)', position: 'relative', borderTop: '1px solid rgba(142,22,45,0.05)' }}>
            <div className="container" style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', maxWidth: '800px' }}>
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
                    style={{ background: 'rgba(142, 22, 45, 0.03)', padding: '4rem 2rem', borderRadius: '30px', border: '1px solid rgba(142, 22, 45, 0.1)', width: '100%', boxShadow: '0 20px 40px rgba(142, 22, 45, 0.05)' }}
                >
                    <h2 className="heading-section" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', marginBottom: '1rem' }}>
                        <span style={{ color: 'var(--text-main)' }}>Registrations </span>
                        <span className="text-gradient">Open</span>
                    </h2>

                    <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', lineHeight: '1.6', marginBottom: '2.5rem', fontWeight: 500 }}>
                        For the Final Competition. Secure your spot now and prepare to showcase your innovation and engineering excellence.
                    </p>

                    <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                        <a href="https://docs.google.com/forms/d/e/1FAIpQLSfb7XExm8EjqpmKG7-SDez-KOZKZmePHFZN9R5ICVRyoZ8OUw/viewform" target="_blank" rel="noreferrer" className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Users size={20} />
                            Register Now
                        </a>
                        <a href="https://drive.google.com/file/u/3/d/1V_5Vt4ViQWCmHhnRxInwsOhOjorTEEBV/view" target="_blank" rel="noreferrer" className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <CalendarCheck size={20} />
                            Delegate Book
                        </a>
                    </div>
                </motion.div>

                {/* Revisit Phase01 Section */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    style={{ marginTop: '5rem', width: '100%' }}
                >
                    <h3 className="heading-section" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', marginBottom: '3rem' }}>
                        <span style={{ color: 'var(--text-main)' }}>Revisit </span>
                        <span className="text-gradient">Phase 01</span>
                    </h3>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', width: '100%' }}>

                        {/* Card 1 */}
                        <motion.div
                            whileHover={{ y: -10, scale: 1.02 }}
                            transition={{ type: "spring", stiffness: 300 }}
                            style={{
                                background: 'rgba(255, 255, 255, 0.8)',
                                borderRadius: '20px',
                                border: '1px solid rgba(142, 22, 45, 0.1)',
                                padding: '1.5rem',
                                boxShadow: '0 15px 35px rgba(142, 22, 45, 0.08)',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                cursor: 'pointer',
                                position: 'relative',
                                overflow: 'hidden'
                            }}
                            onClick={() => window.open('https://www.youtube.com/watch?v=YOUR_VIDEO_ID_1', '_blank')}
                        >
                            <div style={{
                                width: '100%',
                                aspectRatio: '16/9',
                                background: 'var(--text-main)',
                                borderRadius: '12px',
                                marginBottom: '1.5rem',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                border: '2px solid var(--accent-1)',
                                position: 'relative',
                                overflow: 'hidden'
                            }}>
                                {/* Add Webinar 1 Image Here */}
                                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(45deg, rgba(142,22,45,0.2), transparent)' }} />
                                <span style={{ color: 'var(--white)', fontWeight: 'bold' }}>[Image Placeholder]</span>
                                <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.3)', opacity: 0, transition: 'opacity 0.3s' }} className="play-overlay">
                                    <svg width="60" height="60" viewBox="0 0 24 24" fill="var(--white)"><path d="M8 5v14l11-7z" /></svg>
                                </div>
                            </div>
                            <h4 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-main)', textAlign: 'center', lineHeight: '1.4' }}>
                                Webinar 1: Micromouse Robotics Basics
                            </h4>
                            <div style={{ marginTop: '1rem', padding: '0.4rem 1rem', background: 'rgba(142,22,45,0.05)', borderRadius: '50px', color: 'var(--accent-1)', fontSize: '0.85rem', fontWeight: 600 }}>
                                Click to Watch Recording
                            </div>
                        </motion.div>

                        {/* Card 2 */}
                        <motion.div
                            whileHover={{ y: -10, scale: 1.02 }}
                            transition={{ type: "spring", stiffness: 300 }}
                            style={{
                                background: 'rgba(255, 255, 255, 0.8)',
                                borderRadius: '20px',
                                border: '1px solid rgba(142, 22, 45, 0.1)',
                                padding: '1.5rem',
                                boxShadow: '0 15px 35px rgba(142, 22, 45, 0.08)',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                cursor: 'pointer',
                                position: 'relative',
                                overflow: 'hidden'
                            }}
                            onClick={() => window.open('https://www.youtube.com/watch?v=YOUR_VIDEO_ID_2', '_blank')}
                        >
                            <div style={{
                                width: '100%',
                                aspectRatio: '16/9',
                                background: 'var(--text-main)',
                                borderRadius: '12px',
                                marginBottom: '1.5rem',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                border: '2px solid var(--accent-1)',
                                position: 'relative',
                                overflow: 'hidden'
                            }}>
                                {/* Add Webinar 2 Image Here */}
                                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(45deg, rgba(142,22,45,0.2), transparent)' }} />
                                <span style={{ color: 'var(--white)', fontWeight: 'bold' }}>[Image Placeholder]</span>
                                <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.3)', opacity: 0, transition: 'opacity 0.3s' }} className="play-overlay">
                                    <svg width="60" height="60" viewBox="0 0 24 24" fill="var(--white)"><path d="M8 5v14l11-7z" /></svg>
                                </div>
                            </div>
                            <h4 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-main)', textAlign: 'center', lineHeight: '1.4' }}>
                                Webinar 2: Maze Solving Algorithms
                            </h4>
                            <div style={{ marginTop: '1rem', padding: '0.4rem 1rem', background: 'rgba(142,22,45,0.05)', borderRadius: '50px', color: 'var(--accent-1)', fontSize: '0.85rem', fontWeight: 600 }}>
                                Click to Watch Recording
                            </div>
                        </motion.div>

                    </div>
                </motion.div>
            </div>

            <style>{`
                .play-overlay:hover {
                    opacity: 1 !important;
                }
            `}</style>
        </section>
    );
};

export default Registration;
