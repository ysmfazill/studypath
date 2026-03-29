import React from 'react';
import './Onboarding.css';

const Onboarding = ({ onCreate }) => {
  return (
    <div className="page-onboarding">
      <div className="onboarding-graphic">
        <svg width="240" height="240" viewBox="0 0 240 240">
           <circle cx="120" cy="120" r="80" stroke="rgba(255,255,255,0.05)" strokeWidth="1" fill="none" />
           <circle cx="120" cy="120" r="50" stroke="rgba(255,255,255,0.1)" strokeWidth="1" fill="none" />
           <path d="M70 170 C 90 150, 130 140, 170 110" stroke="url(#onboardingGradient)" strokeWidth="2" strokeLinecap="round" strokeDasharray="5,5" fill="none" />
           <circle cx="70" cy="170" r="4" fill="var(--accent-blue)" stroke="rgba(84, 165, 255, 0.4)" strokeWidth="8" />
           <circle cx="170" cy="110" r="4" fill="var(--accent-orange)" stroke="rgba(255, 123, 43, 0.4)" strokeWidth="8" />
           <line x1="120" y1="120" x2="140" y2="80" stroke="var(--accent-blue)" strokeWidth="2" />
           <circle cx="120" cy="120" r="3" fill="var(--accent-blue)" />
           <defs>
              <linearGradient id="onboardingGradient" x1="0%" y1="100%" x2="100%" y2="0%">
                 <stop offset="0%" stopColor="#54a5ff" />
                 <stop offset="100%" stopColor="#ff7b2b" />
              </linearGradient>
           </defs>
        </svg>
      </div>
      
      <h1 className="hero-title">Create your first study path</h1>
      <p className="hero-subtitle">Turn your goals into a clear, visual roadmap.</p>
      
      <button className="btn-primary" onClick={onCreate} style={{ width: '70%', padding: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', fontSize: '18px' }}>
         Create Plan
         <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="12 5 19 12 12 19"></polyline><line x1="5" y1="12" x2="19" y2="12"></line>
         </svg>
      </button>
      <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.3)', fontWeight: 600 }}>Takes less than 10 seconds</span>
    </div>
  );
};

export default Onboarding;
