import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, X } from 'lucide-react';

import c1 from '../Cirtifications/c1.jpg';
import c2 from '../Cirtifications/c2.jpg';
import c3 from '../Cirtifications/c3.jpg';
import c4 from '../Cirtifications/c4.jpg';
import c5 from '../Cirtifications/c5.jpg';
import c6 from '../Cirtifications/c6.jpg';

const certs = [
    { title: "HTML, CSS, JavaScript, React - Udemy", image: c1 },
    { title: "Java Tutorial for Complete Beginners - Udemy", image: c2 },
    { title: "Problem Solving Basic - HackerRank", image: c3 },
    { title: "Python Basic - HackerRank", image: c4 },
    { title: "Introduction to Python, Java - VITyarthi", image: c5 },
    { title: "Additional Certification", image: c6 }
];

const Certifications = () => {
    const [selectedImg, setSelectedImg] = useState(null);

    return (
        <section className="section-container">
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
                    Licenses & <span style={{ color: 'var(--accent-secondary)' }}>Certifications</span>
                </motion.h2>

                <div className="glass-panel" style={{ padding: '48px', maxWidth: '800px', margin: '0 auto' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px' }}>
                        {certs.map((cert, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: idx * 0.1 }}
                                whileHover={{ y: -5, scale: 1.05, borderColor: 'var(--accent-primary)' }}
                                onClick={() => setSelectedImg(cert.image)}
                                style={{
                                    cursor: 'pointer',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    gap: '12px',
                                    padding: '16px',
                                    background: 'hsla(0,0%,100%,0.02)',
                                    borderRadius: '16px',
                                    border: '1px solid var(--glass-border)'
                                }}
                            >
                                <img src={cert.image} alt={cert.title} style={{ width: '100%', height: '140px', objectFit: 'cover', borderRadius: '12px' }} />
                                <span style={{ fontSize: '0.9rem', fontWeight: '500', textAlign: 'center', color: 'var(--text-primary)' }}>{cert.title}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>

                <AnimatePresence>
                    {selectedImg && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedImg(null)}
                            style={{
                                position: 'fixed',
                                inset: 0,
                                zIndex: 1000,
                                background: 'rgba(0, 0, 0, 0.8)',
                                backdropFilter: 'blur(5px)',
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                padding: '24px'
                            }}
                        >
                            <motion.div
                                initial={{ scale: 0.8 }}
                                animate={{ scale: 1 }}
                                exit={{ scale: 0.8 }}
                                onClick={(e) => e.stopPropagation()}
                                style={{
                                    position: 'relative',
                                    maxWidth: '900px',
                                    width: '100%',
                                    maxHeight: '90vh',
                                    display: 'flex',
                                    justifyContent: 'center',
                                }}
                            >
                                <button
                                    onClick={() => setSelectedImg(null)}
                                    style={{
                                        position: 'absolute',
                                        top: '-40px',
                                        right: '0',
                                        background: 'transparent',
                                        border: 'none',
                                        color: 'white',
                                        cursor: 'pointer',
                                        padding: '8px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center'
                                    }}
                                >
                                    <X size={32} />
                                </button>
                                <img
                                    src={selectedImg}
                                    alt="Certification full view"
                                    style={{
                                        maxWidth: '100%',
                                        maxHeight: '90vh',
                                        objectFit: 'contain',
                                        borderRadius: '12px',
                                        boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
                                    }}
                                />
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </section>
    );
};

export default Certifications;
