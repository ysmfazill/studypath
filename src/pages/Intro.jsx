import React, { useState, useEffect, useRef } from 'react';
import './Intro.css';

const PARTICLES = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 1,
    duration: Math.random() * 8 + 6,
    delay: Math.random() * 4,
}));

const NODES = [
    { label: 'Create Plan' },
    { label: 'Focus Session' },
    { label: 'Track Progress' },
    { label: 'Repeat' },
];

const Intro = ({ onComplete }) => {
    const [step, setStep] = useState(0);
    const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
    const containerRef = useRef(null);

    useEffect(() => {
        const timers = [
            setTimeout(() => setStep(1), 400),   // Glow appears
            setTimeout(() => setStep(2), 1000),  // "StudyPath" text scales in
            setTimeout(() => setStep(3), 2000),  // Line drops
            setTimeout(() => setStep(4), 2800),  // Nodes pop in
            setTimeout(() => setStep(5), 3600),  // Subtitle fades in
            setTimeout(() => setStep(6), 5200),  // Fade-out transition
            setTimeout(() => onComplete(), 6000), // Trigger route switch
        ];
        return () => timers.forEach(t => clearTimeout(t));
    }, [onComplete]);

    const handleMouseMove = (e) => {
        const rect = containerRef.current?.getBoundingClientRect();
        if (!rect) return;
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        setMousePos({ x, y });
    };

    return (
        <div
            ref={containerRef}
            className={`intro-screen ${step >= 6 ? 'intro-exit' : ''}`}
            onMouseMove={handleMouseMove}
        >
            {/* Dynamic mouse-tracking glow */}
            <div
                className="intro-glow"
                style={{
                    left: `${mousePos.x}%`,
                    top: `${mousePos.y}%`,
                    opacity: step >= 1 ? 1 : 0,
                }}
            />

            {/* Static background center glow */}
            <div className="intro-center-glow" />

            {/* Floating particles */}
            <div className="particles-container">
                {PARTICLES.map(p => (
                    <div
                        key={p.id}
                        className="particle"
                        style={{
                            left: `${p.x}%`,
                            top: `${p.y}%`,
                            width: `${p.size}px`,
                            height: `${p.size}px`,
                            animationDuration: `${p.duration}s`,
                            animationDelay: `${p.delay}s`,
                        }}
                    />
                ))}
            </div>

            {/* Main content */}
            <div className="intro-content">
                {/* Brand name */}
                <div className={`intro-logo ${step >= 2 ? 'visible' : ''}`}>
                    <div className="brand-icon">
                        <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
                            <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="#54a5ff" fillOpacity="0.9"/>
                            <path d="M2 17L12 22L22 17" stroke="#54a5ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M2 12L12 17L22 12" stroke="#54a5ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                    </div>
                    <h1 className="intro-title">StudyPath</h1>
                </div>

                {/* Timeline line + nodes */}
                <div className={`intro-timeline ${step >= 3 ? 'visible' : ''}`}>
                    <div className="intro-line" />
                    <div className="intro-nodes">
                        {NODES.map((node, i) => (
                            <div
                                key={i}
                                className={`intro-node ${step >= 4 ? 'visible' : ''}`}
                                style={{ animationDelay: `${i * 0.18}s` }}
                            >
                                <div className="node-dot" />
                                <span className="node-label">{node.label}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Tagline */}
                <p className={`intro-tagline ${step >= 5 ? 'visible' : ''}`}>
                    Organize your learning journey
                </p>
            </div>
        </div>
    );
};

export default Intro;
