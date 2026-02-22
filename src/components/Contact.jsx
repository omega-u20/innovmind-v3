import React from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
    return (
        <section id="contact" className="section" style={{ background: 'var(--bg-color)', borderTop: '1px solid rgba(142,22,45,0.05)', paddingBottom: '5rem' }}>

            <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '4rem' }}>

                {/* Contact Info */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
                    style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}
                >
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <h2 className="heading-section">Ready to <span className="text-gradient">Compete?</span></h2>
                        <p className="subheading" style={{ fontSize: '1.2rem' }}>
                            Reach out to us for registrations, queries, or collaboration opportunities. We'd love to have you be a part of InnovMind v3.0.
                        </p>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                        {/* Person 1 */}
                        <div>
                            <span style={{ fontSize: '0.8rem', color: 'var(--accent-1)', textTransform: 'uppercase', letterSpacing: '0.2em', fontWeight: 600 }}>CO-CHAIRPERSON</span>
                            <h4 style={{ fontSize: '1.4rem', fontWeight: 700, margin: '0.5rem 0', color: 'var(--text-main)' }}>Achintha Lakshan</h4>
                            <p style={{ color: 'var(--text-muted)' }}>eng-23-02-0259@sltc.ac.lk  ·  +9475 547 8603</p>
                        </div>

                        {/* Person 2 */}
                        <div>
                            <span style={{ fontSize: '0.8rem', color: 'var(--accent-1)', textTransform: 'uppercase', letterSpacing: '0.2em', fontWeight: 600 }}>CO-CHAIRPERSON</span>
                            <h4 style={{ fontSize: '1.4rem', fontWeight: 700, margin: '0.5rem 0', color: 'var(--text-main)' }}>Januka Lakshan</h4>
                            <p style={{ color: 'var(--text-muted)' }}>IEEE IAS Student Branch Chapter of SLTC</p>
                        </div>

                        {/* Person 3 */}
                        <div>
                            <span style={{ fontSize: '0.8rem', color: 'var(--accent-1)', textTransform: 'uppercase', letterSpacing: '0.2em', fontWeight: 600 }}>PROJECT SECRETARY</span>
                            <h4 style={{ fontSize: '1.4rem', fontWeight: 700, margin: '0.5rem 0', color: 'var(--text-main)' }}>Samoshi Rupasinghe</h4>
                            <p style={{ color: 'var(--text-muted)' }}>23ug1-0118@sltc.ac.lk  ·  +9470 574 4253</p>
                        </div>

                        {/* Person 4 */}
                        <div>
                            <span style={{ fontSize: '0.8rem', color: 'var(--accent-1)', textTransform: 'uppercase', letterSpacing: '0.2em', fontWeight: 600 }}>ACADEMIC ADVISOR</span>
                            <h4 style={{ fontSize: '1.4rem', fontWeight: 700, margin: '0.5rem 0', color: 'var(--text-main)' }}>Mrs. Warunika Hippola</h4>
                            <p style={{ color: 'var(--text-muted)' }}>warunikah@sltc.ac.lk</p>
                        </div>

                        {/* Venue */}
                        <div style={{ marginTop: '1rem', padding: '1.5rem', background: '#FFFFFF', borderRadius: '15px', border: '1px solid rgba(142,22,45,0.1)', boxShadow: '0 5px 20px rgba(0,0,0,0.02)' }}>
                            <span style={{ fontSize: '0.8rem', color: 'var(--accent-1)', textTransform: 'uppercase', letterSpacing: '0.2em', fontWeight: 600 }}>VENUE</span>
                            <h4 style={{ fontSize: '1.2rem', fontWeight: 600, marginTrim: 'all', marginTop: '0.5rem', color: 'var(--text-main)' }}>SLTC Main Campus Premises, Padukka</h4>
                        </div>

                    </div>
                </motion.div>

                {/* Contact Form */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '2rem', background: '#FFFFFF' }}>
                        <h3 style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--text-main)' }}>Send a Message</h3>
                        <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }} onSubmit={e => e.preventDefault()}>
                            <input type="text" placeholder="Your Name" className="form-input" />
                            <input type="email" placeholder="Email Address" className="form-input" />
                            <input type="text" placeholder="University / School" className="form-input" />
                            <textarea placeholder="Message" rows="5" className="form-input" style={{ resize: 'vertical' }}></textarea>
                            <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem', alignSelf: 'flex-start' }}>Send Message</button>
                        </form>
                    </div>
                </motion.div>

            </div>

            <style>{`
        .form-input {
          width: 100%;
          padding: 1.2rem 1.5rem;
          background: #FFFFFF;
          border: 1px solid rgba(142,22,45,0.15);
          border-radius: 10px;
          color: var(--text-main);
          font-family: var(--font-body);
          font-size: 1rem;
          transition: var(--transition-smooth);
        }
        .form-input:focus {
          outline: none;
          border-color: var(--accent-1);
          box-shadow: 0 0 0 3px rgba(142,22,45,0.1);
        }
        ::placeholder { color: var(--text-muted); opacity: 0.7; }
      `}</style>
        </section>
    );
};

export default Contact;
