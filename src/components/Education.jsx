import React from 'react';
import { motion } from 'framer-motion';

const educationData = [
    {
        period: 'Sep 2024 – Current',
        degree: 'Int. MTech AI & ML',
        institution: 'VIT Bhopal University',
        location: 'Bhopal Campus, MP',
        achievement: 'Achievement: Scored 9 CGPA in First Semester.'
    },
    {
        period: 'Oct 2021 – May 2023',
        degree: 'Intermediate',
        institution: 'RLSY College Of Science',
        location: 'Bhandarwa, Jhumri Telaiya, Jharkhand',
        achievement: null
    },
    {
        period: 'May 2019 – Aug 2021',
        degree: 'Matriculation',
        institution: 'Adarsh +2 Uchhai Vidyalaya',
        location: 'Madhwatand, Koderma, Jharkhand',
        achievement: null
    }
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.3 }
    }
};

const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const Education = () => {
    return (
        <section id="about" className="section-container">
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={containerVariants}
            >
                <motion.h2
                    variants={itemVariants}
                    style={{ fontSize: '3rem', marginBottom: '48px', color: 'var(--text-primary)' }}
                >
                    Education <span style={{ color: 'var(--accent-primary)' }}>Journey</span>
                </motion.h2>

                <div style={{ position: 'relative', paddingLeft: '24px' }}>
                    {/* Vertical Timeline Line */}
                    <div style={{
                        position: 'absolute',
                        left: '0',
                        top: '0',
                        bottom: '0',
                        width: '2px',
                        background: 'linear-gradient(to bottom, var(--accent-primary), var(--accent-secondary), transparent)'
                    }} />

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                        {educationData.map((edu, index) => (
                            <motion.div
                                key={index}
                                className="glass-panel"
                                variants={itemVariants}
                                style={{ position: 'relative', padding: '32px' }}
                            >
                                {/* Timeline Dot */}
                                <div style={{
                                    position: 'absolute',
                                    left: '-32px',
                                    top: '36px',
                                    width: '16px',
                                    height: '16px',
                                    borderRadius: '50%',
                                    background: 'var(--accent-secondary)',
                                    border: '4px solid var(--bg-color)',
                                    boxShadow: '0 0 10px var(--accent-secondary)'
                                }} />

                                <motion.span
                                    initial={{ opacity: 0, x: -10 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.3, delay: 0.1 }}
                                    style={{ color: 'var(--accent-primary)', fontWeight: '600', fontSize: '0.9rem', letterSpacing: '1px', display: 'block' }}
                                >
                                    {edu.period}
                                </motion.span>
                                <motion.h3
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: 0.2 }}
                                    style={{ fontSize: '1.8rem', marginTop: '8px', marginBottom: '8px' }}
                                >
                                    {edu.degree}
                                </motion.h3>
                                <motion.h4
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: 0.3 }}
                                    style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', fontWeight: '500' }}
                                >
                                    {edu.institution}
                                </motion.h4>
                                <motion.p
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: 0.4 }}
                                    style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginTop: '4px' }}
                                >
                                    {edu.location}
                                </motion.p>
                                {edu.achievement && (
                                    <motion.p
                                        initial={{ opacity: 0, height: 0 }}
                                        whileInView={{ opacity: 1, height: 'auto' }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.4, delay: 0.5 }}
                                        style={{ marginTop: '16px', padding: '12px', background: 'hsla(190, 100%, 70%, 0.1)', borderRadius: '8px', color: 'var(--text-primary)', borderLeft: '3px solid var(--accent-secondary)' }}
                                    >
                                        {edu.achievement}
                                    </motion.p>
                                )}
                            </motion.div>
                        ))}
                    </div>
                </div>
            </motion.div>
        </section>
    );
};

export default Education;
