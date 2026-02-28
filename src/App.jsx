import React, { useEffect, useRef, useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Education from './components/Education.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import Certifications from './components/Certifications.jsx';
import Contact from './components/Contact.jsx';
import CustomCursor from './components/CustomCursor.jsx';

function App() {
    const [vantaEffect, setVantaEffect] = useState(null);
    const bgRef = useRef(null);

    useEffect(() => {
        if (!vantaEffect && window.VANTA) {
            setVantaEffect(window.VANTA.GLOBE({
                el: bgRef.current,
                mouseControls: true,
                touchControls: true,
                gyroControls: false,
                minHeight: 200.00,
                minWidth: 200.00,
                scale: 1.00,
                scaleMobile: 1.00,
                color: 0x00d2ff,          /* Neon Cyan */
                color2: 0xaa40ff,         /* Vibrant Purple */
                backgroundColor: 0x070b19 /* Professional Dark Navy */
            }));
        }
        return () => {
            if (vantaEffect) vantaEffect.destroy();
        };
    }, [vantaEffect]);

    return (
        <>
            {/* Global Fixed Background for Vanta.js */}
            <div
                ref={bgRef}
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '100vw',
                    height: '100vh',
                    zIndex: -1
                }}
            />

            <CustomCursor />
            <Header />
            <main>
                <Hero />
                <div style={{ position: 'relative' }}>
                    {/* Subtle background gradient separators */}
                    <div style={{ position: 'absolute', top: '20%', left: 0, right: 0, height: '1px', background: 'linear-gradient(90deg, transparent, hsla(260, 100%, 75%, 0.1), transparent)' }} />
                    <Education />
                    <div style={{ position: 'absolute', top: '40%', left: 0, right: 0, height: '1px', background: 'linear-gradient(90deg, transparent, hsla(190, 100%, 70%, 0.1), transparent)' }} />
                    <Skills />
                    <div style={{ position: 'absolute', top: '60%', left: 0, right: 0, height: '1px', background: 'linear-gradient(90deg, transparent, hsla(260, 100%, 75%, 0.1), transparent)' }} />
                    <Projects />
                    <div style={{ position: 'absolute', top: '80%', left: 0, right: 0, height: '1px', background: 'linear-gradient(90deg, transparent, hsla(190, 100%, 70%, 0.1), transparent)' }} />
                    <Certifications />
                    <Contact />
                </div>
            </main>

            <footer style={{ textAlign: 'center', padding: '48px 24px', color: 'var(--text-secondary)', borderTop: '1px solid var(--glass-border)', marginTop: '48px' }}>
                <p>© {new Date().getFullYear()} Hariom Singhal Puri. Built with React & Vite.</p>
            </footer>
        </>
    );
}

export default App;
