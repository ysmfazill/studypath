import React, { useState } from 'react';
import './Resources.css';

const Resources = () => {
  const [toast, setToast] = useState('');
  const showToast = (name) => {
    setToast(`Downloading: ${name}...`);
    setTimeout(() => setToast(''), 2500);
  };

  const materials = [
    { name: 'Quantum Mechanics Notes', type: 'PDF', size: '2.4 MB' },
    { name: 'Thermodynamics Lecture', type: 'VIDEO', size: '145 MB' },
    { name: 'Advanced Calculus Exercises', type: 'DOC', size: '1.2 MB' },
    { name: 'Synaptic Plasticity Research', type: 'PDF', size: '4.8 MB' },
  ];

  return (
    <div className="page page-resources">
      {toast && (
        <div style={{ position: 'fixed', top: 80, left: '50%', transform: 'translateX(-50%)', background: 'rgba(74,222,128,0.15)', border: '1px solid rgba(74,222,128,0.4)', color: 'var(--accent-green)', padding: '12px 24px', borderRadius: '12px', fontWeight: 700, fontSize: '14px', zIndex: 9999, backdropFilter: 'blur(12px)' }}>
          {toast}
        </div>
      )}
      <header className="resources-header">
        <h1 className="hero-title" style={{ fontSize: '32px' }}>Study Materials</h1>
        <p className="hero-subtitle">Your personalized library of academic assets.</p>
      </header>

      <div className="glass-card search-bar">
         <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.4">
            <circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>
         </svg>
         <input type="text" placeholder="Search materials..." className="input-field" style={{ padding: 0 }} />
      </div>

      <div className="materials-list">
         {materials.map((m, i) => (
           <div key={i} className="glass-card material-item">
              <div className="material-icon">
                 {m.type === 'PDF' ? (
                   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>
                 ) : m.type === 'VIDEO' ? (
                   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent-orange)" strokeWidth="2"><polygon points="23 7 16 12 23 17 23 7"></polygon><rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect></svg>
                 ) : (
                   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent-blue)" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>
                 )}
              </div>
              <div className="material-info">
                 <h4>{m.name}</h4>
                 <div style={{ display: 'flex', gap: '8px', fontSize: '11px', color: 'rgba(255,255,255,0.4)', fontWeight: 700 }}>
                    <span>{m.type}</span>
                    <span>•</span>
                    <span>{m.size}</span>
                 </div>
              </div>
              <button className="btn-icon" style={{ background: 'rgba(255,255,255,0.05)' }} onClick={() => showToast(m.name)}>
                 <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
              </button>
           </div>
         ))}
      </div>
    </div>
  );
};

export default Resources;
