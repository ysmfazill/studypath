import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Loading.css';

const Loading = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    // Simulate steps processing
    const timers = [
       setTimeout(() => setCurrentStep(1), 2000), // Step 1: Mapping
       setTimeout(() => setCurrentStep(2), 4000), // Step 2: Finalization
       setTimeout(() => {
           setIsExiting(true);
           setTimeout(() => navigate('/timeline'), 600);
       }, 6000) // All done!
    ];
    return () => timers.forEach(t => clearTimeout(t));
  }, [navigate]);

  return (
    <div className={`page-loading ${isExiting ? 'exiting' : ''}`}>
      <div className="processing-badge">
         <span className="dot"></span>
         System Processing
      </div>
      
      <h1 className="loading-title">Creating your personalized study path...</h1>
      <p className="hero-subtitle">AI-optimized schedule generation in progress.</p>

      <div className="timeline-skeleton">
         <div className="skeleton-line"></div>
         
         <div className={`skeleton-node ${currentStep >= 0 ? 'visible' : ''}`} style={{ top: '15%' }}>
            <div className="skeleton-marker"></div>
            <div className="skeleton-content">
               <div className="s-line short"></div>
               <div className="s-line"></div>
            </div>
         </div>

         <div className={`skeleton-node ${currentStep >= 1 ? 'visible' : ''}`} style={{ top: '45%' }}>
            <div className="skeleton-marker"></div>
            <div className="skeleton-content">
               <div className="s-line short"></div>
               <div className="s-line"></div>
               <div className="s-line"></div>
            </div>
         </div>

         <div className={`skeleton-node ${currentStep >= 2 ? 'visible' : ''}`} style={{ top: '75%' }}>
            <div className="skeleton-marker" style={{ background: 'var(--accent-orange)' }}></div>
            <div className="skeleton-content">
               <div className="s-line short" style={{ background: 'rgba(255, 123, 43, 0.2)' }}></div>
               <div className="s-line"></div>
            </div>
         </div>
      </div>

      <div className="steps-list">
         <div className={`glass-card step-card ${currentStep === 0 ? 'active' : 'completed'}`}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="var(--accent-blue)">
               <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
            </svg>
            <h3 style={{ fontSize: '16px' }}>Analyzing Content</h3>
            <div className="progress-bar-mini">
                <div className="progress-fill-mini" style={currentStep > 0 ? { width: '100%' } : {}}></div>
            </div>
         </div>

         <div className={`glass-card step-card ${currentStep === 1 ? 'active' : currentStep > 1 ? 'completed' : ''}`}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent-orange)" strokeWidth="2">
               <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
            </svg>
            <h3 style={{ fontSize: '16px' }}>Mapping Milestones</h3>
            <div className="progress-bar-mini">
                <div className="progress-fill-mini" style={currentStep > 1 ? { width: '100%' } : {}}></div>
            </div>
         </div>

         <div className={`glass-card step-card ${currentStep === 2 ? 'active' : ''}`}>
            <div style={{ width: 24, height: 24, borderRadius: '50%', background: 'rgba(74, 222, 128, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-green)' }}>
               <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                 <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
               </svg>
            </div>
            <span style={{ fontSize: '9px', fontWeight: 800, opacity: 0.5 }}>POWERED BY SYNCING PATH ENGINE V4.2</span>
            <h3 style={{ fontSize: '16px' }}>AI Finalization</h3>
            <div className="progress-bar-mini">
                <div className="progress-fill-mini"></div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default Loading;
