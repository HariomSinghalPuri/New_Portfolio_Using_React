import React from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Linkedin, Github, Code, Terminal, ExternalLink } from 'lucide-react';

const Contact = () => {
    const socialLinks = [
        { name: 'LinkedIn', url: 'https://linkedin.com/in/Hariom-Singhal-Puri', icon: <Linkedin size={24} />, color: '#0077b5' },
        { name: 'GitHub', url: 'https://github.com/HariomSinghalPuri', icon: <Github size={24} />, color: '#ffffff' },
        { name: 'LeetCode', url: 'https://leetcode.com/u/Hariom_Singhal_Puri/', icon: <Code size={24} />, color: '#f89f1b' },
        { name: 'GeeksForGeeks', url: 'https://auth.geeksforgeeks.org/user/singhal6410/', icon: <Terminal size={24} />, color: '#2f8d46' },
        { name: 'Portfolio', url: 'https://github.io/My_Portfolio/', icon: <ExternalLink size={24} />, color: 'var(--accent-primary)' }
    ];

    return (
        <section id="contact" className="section-container">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
            >
                <motion.h2
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.5 }}
                    style={{ fontSize: '3rem', marginBottom: '48px', textAlign: 'center' }}
                >
                    Get In <span style={{ color: 'var(--accent-primary)' }}>Touch</span>
                </motion.h2>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>

                    <div className="glass-panel" style={{ padding: '32px' }}>
                        <motion.h3
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4 }}
                            style={{ fontSize: '1.5rem', marginBottom: '24px' }}
                        >
                            Contact Details
                        </motion.h3>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: 0.1 }}
                                style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}
                            >
                                <MapPin color="var(--accent-secondary)" style={{ flexShrink: 0, marginTop: '4px' }} />
                                <div>
                                    <h4 style={{ color: 'var(--text-primary)', marginBottom: '4px' }}>Address</h4>
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                                        VIT Bhopal University, Bhopal-Indore Highway, Kothrikalan, Sehore, Madhya Pradesh - 466114
                                    </p>
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: 0.2 }}
                                style={{ display: 'flex', alignItems: 'center', gap: '16px' }}
                            >
                                <Phone color="var(--accent-secondary)" style={{ flexShrink: 0 }} />
                                <div>
                                    <h4 style={{ color: 'var(--text-primary)', marginBottom: '4px' }}>Phone</h4>
                                    <a href="tel:+916207665851" style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>+91 6207665851</a>
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: 0.3 }}
                                style={{ display: 'flex', alignItems: 'center', gap: '16px' }}
                            >
                                <Mail color="var(--accent-secondary)" style={{ flexShrink: 0 }} />
                                <div>
                                    <h4 style={{ color: 'var(--text-primary)', marginBottom: '4px' }}>Email</h4>
                                    <a href="mailto:www.singhalpuri@gmail.com" style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>www.singhalpuri@gmail.com</a>
                                </div>
                            </motion.div>
                        </div>
                    </div>

                    <div className="glass-panel" style={{ padding: '32px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                        <motion.h3
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4 }}
                            style={{ fontSize: '1.5rem', marginBottom: '32px' }}
                        >
                            Social Profiles
                        </motion.h3>

                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
                            {socialLinks.map(link => (
                                <motion.a
                                    key={link.name}
                                    href={link.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    initial="initial"
                                    whileHover="hover"
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '12px',
                                        padding: '16px',
                                        background: 'hsla(0,0%,100%,0.03)',
                                        border: '1px solid var(--glass-border)',
                                        borderRadius: '16px',
                                        color: 'var(--text-primary)',
                                        textDecoration: 'none',
                                        flex: '1 1 calc(50% - 16px)',
                                        minWidth: '140px'
                                    }}
                                    variants={{
                                        initial: { y: 0, backgroundColor: 'hsla(0,0%,100%,0.03)' },
                                        hover: { y: -5, backgroundColor: 'hsla(260, 100%, 75%, 0.1)' }
                                    }}
                                    transition={{ type: 'spring', stiffness: 300 }}
                                >
                                    <span style={{ color: link.color }}>{link.icon}</span>
                                    <span style={{ fontWeight: '500', fontSize: '0.95rem' }}>{link.name}</span>
                                </motion.a>
                            ))}
                        </div>
                    </div>

                </div>
            </motion.div>
        </section>
    );
};

export default Contact;
