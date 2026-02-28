import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

import p1 from '../Projects/laplacesolver.png';
import p2 from '../Projects/movie-recommendation.png';
import p3 from '../Projects/Scrool.png';
import p4 from '../Projects/turtle.png';
import p5 from '../Projects/car_race game.png';

const projects = [
    {
        title: "Laplace Solver",
        description: "Solving complex mathematical Laplace equations computationally with an optimized algorithm suite.",
        image: p1,
        tags: ["Python", "NumPy", "Math"]
    },
    {
        title: "Movie Recommendation System",
        description: "An ML-based recommendation engine utilizing collaborative filtering and matrix factorization.",
        image: p2,
        tags: ["scikit-learn", "pandas", "Jupyter"]
    },
    {
        title: "Landscape Scroll Page",
        description: "A visually stunning frontend web application highlighting advanced CSS scrolling mechanics.",
        image: p3,
        tags: ["HTML", "CSS", "JS"]
    },
    {
        title: "Turtle Game",
        description: "An arcade-style game built using Python's turtle graphics library with score tracking and collision mechanics.",
        image: p4,
        tags: ["Python", "Turtle Graphics"]
    },
    {
        title: "JDBC Projects",
        description: "Database-driven enterprise applications utilizing Java Database Connectivity with MySQL.",
        image: p5,
        tags: ["Java", "JDBC", "MySQL"]
    }
];

const Projects = () => {
    return (
        <section id="projects" className="section-container">
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                <motion.h2
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.5 }}
                    style={{ fontSize: '3rem', marginBottom: '48px' }}
                >
                    Featured <span style={{ color: 'var(--accent-primary)' }}>Projects</span>
                </motion.h2>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                    gap: '32px'
                }}>
                    {projects.map((proj, idx) => (
                        <motion.div
                            key={idx}
                            className="glass-panel"
                            whileHover={{ y: -8 }}
                            style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
                        >
                            <div style={{ height: '220px', overflow: 'hidden', position: 'relative' }}>
                                <div style={{
                                    position: 'absolute', inset: 0,
                                    background: 'linear-gradient(to top, var(--glass-bg), transparent)',
                                    zIndex: 1
                                }} />
                                <motion.img
                                    src={proj.image}
                                    alt={proj.title}
                                    whileHover={{ scale: 1.1 }}
                                    transition={{ duration: 0.4 }}
                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                />
                            </div>
                            <div style={{ padding: '24px', flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                                <motion.h3
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: 0.1 }}
                                    style={{ fontSize: '1.5rem', marginBottom: '12px' }}
                                >
                                    {proj.title}
                                </motion.h3>
                                <motion.p
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: 0.2 }}
                                    style={{ color: 'var(--text-secondary)', marginBottom: '24px', flexGrow: 1 }}
                                >
                                    {proj.description}
                                </motion.p>
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: 0.3 }}
                                    style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '24px' }}
                                >
                                    {proj.tags.map(tag => (
                                        <span key={tag} style={{ fontSize: '0.8rem', color: 'var(--accent-secondary)' }}>
                                            #{tag}
                                        </span>
                                    ))}
                                </motion.div>
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: 0.4 }}
                                    style={{ display: 'flex', gap: '16px' }}
                                >
                                    <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', color: 'var(--text-primary)' }}>
                                        <Github size={18} /> Code
                                    </a>
                                    <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', color: 'var(--accent-primary)' }}>
                                        <ExternalLink size={18} /> Live Demo
                                    </a>
                                </motion.div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
};

export default Projects;
