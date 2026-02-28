import React from 'react';
import { motion } from 'framer-motion';
import profilePic from '../Profile.PNG';

const Hero = () => {
    return (
        <section id="home" style={{ minHeight: '100vh', width: '100%', position: 'relative', overflow: 'hidden' }}>
            <div className="section-container" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: '150px', position: 'relative', zIndex: 1, flexWrap: 'wrap-reverse', gap: '48px', justifyContent: 'space-between' }}>
                <div style={{ flex: '1 1 500px', maxWidth: '800px', zIndex: 1, position: 'relative' }}>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        style={{ color: 'var(--accent-secondary)', fontSize: '1.2rem', marginBottom: '16px', fontWeight: '500', letterSpacing: '2px' }}
                    >
                        HELLO, I AM
                    </motion.p>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        style={{
                            fontSize: 'clamp(3rem, 8vw, 5.5rem)',
                            lineHeight: '1.1',
                            marginBottom: '24px',
                            background: 'linear-gradient(90deg, var(--text-primary) 0%, var(--text-secondary) 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent'
                        }}
                    >
                        Hariom Singhal Puri
                    </motion.h1>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        style={{
                            fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
                            color: 'var(--accent-primary)',
                            marginBottom: '32px',
                            fontWeight: '600'
                        }}
                    >
                        Integrated M.Tech AI & ML Student
                    </motion.h2>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="glass-panel"
                        style={{ padding: '32px', borderLeft: '4px solid var(--accent-secondary)' }}
                    >
                        <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', lineHeight: '1.8' }}>
                            A passionate and dedicated Integrated M.Tech student specializing in Artificial Intelligence and Machine Learning, seeking opportunities to apply and enhance my technical skills through internships, real-world projects, and research. Eager to contribute to innovative AI/ML solutions while continuing to learn and grow in a dynamic, collaborative environment.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        style={{ marginTop: '48px', display: 'flex', gap: '24px' }}
                    >
                        <a href="#projects" className="glass-panel" style={{
                            padding: '16px 32px',
                            display: 'inline-block',
                            background: 'var(--accent-primary)',
                            color: '#fff',
                            fontWeight: '600',
                            borderRadius: '30px'
                        }}>
                            View My Work
                        </a>
                        <a href="#contact" className="glass-panel" style={{
                            padding: '16px 32px',
                            display: 'inline-block',
                            fontWeight: '600',
                            borderRadius: '30px'
                        }}>
                            Contact Me
                        </a>
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    style={{ flex: '1 1 300px', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1 }}
                >
                    <img
                        src={profilePic}
                        alt="Hariom Singhal Puri"
                        style={{
                            width: '100%',
                            maxWidth: '400px',
                            height: 'auto',
                            borderRadius: '30px',
                            boxShadow: '0 20px 40px rgba(0,0,0,0.4), 0 0 40px rgba(21, 144, 247, 0.4)',
                            border: '2px solid var(--accent-secondary)'
                        }}
                    />
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
