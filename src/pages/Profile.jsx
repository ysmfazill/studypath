import React, { useState } from 'react';
import './Profile.css';

const Profile = () => {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState('Alex Rivera');
  const [tempName, setTempName] = useState(name);

  const handleSave = () => {
    setName(tempName);
    setEditing(false);
  };
  return (
    <div className="page page-profile">
      <header className="profile-header">
        <div className="avatar-large">
          <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Profile" />
          <div className="avatar-badge">LVL 12</div>
        </div>
        <h1 className="hero-title" style={{ fontSize: '28px', marginBottom: '4px' }}>
          {editing ? (
            <input value={tempName} onChange={e => setTempName(e.target.value)} autoFocus
              style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '8px', color: '#fff', fontSize: '24px', fontWeight: 800, padding: '4px 12px', outline: 'none', width: '100%' }}
            />
          ) : name}
        </h1>
        <p className="hero-subtitle" style={{ fontSize: '14px' }}>Quantum Physics | 3rd Year Undergraduate</p>
      </header>

      <div className="stats-grid">
         <div className="glass-card profile-stat">
            <span className="label">Focus Hours</span>
            <div className="value">124.5 <span style={{ fontSize: '12px', opacity: 0.4 }}>HRS</span></div>
         </div>
         <div className="glass-card profile-stat">
            <span className="label">Milestones</span>
            <div className="value">18 <span style={{ fontSize: '12px', opacity: 0.4 }}>SOLVED</span></div>
         </div>
         <div className="glass-card profile-stat">
            <span className="label">Rank</span>
            <div className="value">#4 <span style={{ fontSize: '12px', opacity: 0.4 }}>CLASS</span></div>
         </div>
         <div className="glass-card profile-stat">
            <span className="label">Streak</span>
            <div className="value">12 <span style={{ fontSize: '12px', opacity: 0.4 }}>DAYS</span></div>
         </div>
      </div>

      <div className="glass-card achievement-section">
         <h3 className="section-title" style={{ fontSize: '16px', marginBottom: '16px' }}>Recent Achievements</h3>
         <div className="achievement-list">
            <div className="achievement-item">
               <div className="achievement-icon" style={{ background: 'rgba(255, 123, 43, 0.1)', color: 'var(--accent-orange)' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path><path d="M4 22h16"></path><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"></path><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"></path><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"></path></svg>
               </div>
               <div className="achievement-info">
                  <h4>Early Bird</h4>
                  <p>Completed 5 sessions before 9:00 AM.</p>
               </div>
            </div>
            <div className="achievement-item">
               <div className="achievement-icon" style={{ background: 'rgba(74, 222, 128, 0.1)', color: 'var(--accent-green)' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>
               </div>
               <div className="achievement-info">
                  <h4>Deep Focus</h4>
                  <p>Stayed concentrated for 3 hours without a break.</p>
               </div>
            </div>
         </div>
      </div>

      {editing ? (
        <div style={{ display: 'flex', gap: '12px', width: '100%' }}>
          <button className="btn-primary" style={{ flex: 1 }} onClick={handleSave}>Save Changes</button>
          <button className="btn-outline" style={{ flex: 1 }} onClick={() => setEditing(false)}>Cancel</button>
        </div>
      ) : (
        <button className="btn-primary" style={{ background: 'rgba(255,255,255,0.05)', color: '#fff', border: '1px solid rgba(255,255,255,0.1)' }} onClick={() => setEditing(true)}>
          Edit Profile
        </button>
      )}
    </div>
  );
};

export default Profile;
