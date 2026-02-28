import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Database, Terminal, Cpu } from 'lucide-react';

const skillCategories = [
    {
        title: "Programming Languages",
        icon: <Terminal className="icon" size={24} color="var(--accent-primary)" />,
        skills: ["Python", "C++", "Java"]
    },
    {
        title: "Machine Learning",
        icon: <Cpu className="icon" size={24} color="var(--accent-secondary)" />,
        skills: ["Deep Learning", "NLP", "Linear Regression", "XGBoost", "Scikit-Learn", "TensorFlow"]
    },
    {
        title: "Tools & Platforms",
        icon: <Database className="icon" size={24} color="var(--accent-primary)" />,
        skills: ["Git/GitHub", "VS Code", "FastAPI", "Jupyter", "Colab", "Linux", "Docker"]
    },
    {
        title: "Web & Others",
        icon: <Code2 className="icon" size={24} color="var(--accent-secondary)" />,
        skills: ["HTML/CSS", "LangChain", "DSA", "Statistics"]
    }
];

const Skills = () => {
    return (
        <section id="skills" className="section-container">
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6 }}
            >
                <motion.h2
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.5 }}
                    style={{ fontSize: '3rem', marginBottom: '48px' }}
                >
                    Technical <span style={{ color: 'var(--accent-secondary)' }}>Skills</span>
                </motion.h2>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                    gap: '24px'
                }}>
                    {skillCategories.map((cat, idx) => (
                        <motion.div
                            key={idx}
                            className="glass-panel"
                            whileHover={{ scale: 1.02 }}
                            style={{ padding: '32px' }}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                                <div style={{ padding: '12px', background: 'hsla(0,0%,100%,0.05)', borderRadius: '12px' }}>
                                    {cat.icon}
                                </div>
                                <h3 style={{ fontSize: '1.4rem' }}>{cat.title}</h3>
                            </div>
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: 0.2 }}
                                style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}
                            >
                                {cat.skills.map((skill, sIdx) => (
                                    <motion.span
                                        key={skill}
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.3, delay: 0.3 + (sIdx * 0.1) }}
                                        style={{
                                            padding: '8px 16px',
                                            background: 'hsla(260, 100%, 75%, 0.1)',
                                            border: '1px solid hsla(260, 100%, 75%, 0.2)',
                                            borderRadius: '20px',
                                            fontSize: '0.9rem',
                                            color: 'var(--text-primary)'
                                        }}
                                    >
                                        {skill}
                                    </motion.span>
                                ))}
                            </motion.div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
};

export default Skills;
