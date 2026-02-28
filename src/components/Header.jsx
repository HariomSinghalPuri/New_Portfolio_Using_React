import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Header = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '#home' },
        { name: 'About', href: '#about' },
        { name: 'Skills', href: '#skills' },
        { name: 'Projects', href: '#projects' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                zIndex: 100,
                padding: scrolled ? '16px 0' : '24px 0',
                transition: 'padding 0.3s ease',
                background: scrolled ? 'hsla(230, 20%, 8%, 0.8)' : 'transparent',
                backdropFilter: scrolled ? 'blur(16px)' : 'none',
                borderBottom: scrolled ? '1px solid var(--glass-border)' : '1px solid transparent'
            }}
        >
            <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <a href="#home" style={{ fontSize: '1.5rem', fontWeight: '800', fontFamily: 'var(--font-heading)', color: 'var(--text-primary)' }}>
                    HSP<span style={{ color: 'var(--accent-primary)' }}>.</span>
                </a>

                <nav style={{ display: 'flex', gap: '32px' }}>
                    {navLinks.map((link) => (
                        <motion.a
                            key={link.name}
                            href={link.href}
                            className="nav-link"
                            whileHover={{ y: -2, color: 'var(--accent-primary)' }}
                            style={{
                                color: 'var(--text-secondary)',
                                fontWeight: '500',
                                fontSize: '0.95rem',
                                position: 'relative',
                            }}
                        >
                            {link.name}
                        </motion.a>
                    ))}
                </nav>
            </div>
        </motion.header>
    );
};

export default Header;
