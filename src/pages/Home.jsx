import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Onboarding from '../components/Onboarding';
import { usePlan } from '../context/PlanContext';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();
  const { activePath, tasks } = usePlan();
  const [activeBars, setActiveBars] = useState([]);

  useEffect(() => {
    if (activePath) {
      const timer = setTimeout(() => {
        setActiveBars([60, 80, 45, 100, 30, 70, 55]);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [activePath]);

  if (!activePath) {
    return <Onboarding onCreate={() => navigate('/create-plan')} />;
  }

  return (
    <div className="page page-home">
      <section className="hero">
        <h1 className="hero-title">Turn your study goals into a <span style={{ color: 'var(--accent-blue)' }}>visual roadmap</span></h1>
        <p className="hero-subtitle">
          The intelligent planner that adapts to your pace and illuminates your academic progress.
        </p>
        <button className="btn-primary" onClick={() => navigate('/create-plan')}>
          Create Your Plan
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </button>
      </section>
      
      <section className="pillars">
        <h2 className="section-title">System Pillars</h2>
        
        <div className="glass-card pillar-card">
          <div className="pillar-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2L2 7L12 12L22 7L12 2Z"/>
              <path d="M2 17L12 22L22 17"/>
              <path d="M2 12L12 17L22 12"/>
            </svg>
          </div>
          <h3>Smart Planning</h3>
          <p>AI-driven schedules that automatically adjust based on your workload and deadlines.</p>
        </div>

        <div className="glass-card pillar-card">
          <div className="pillar-icon" style={{ background: 'rgba(255, 123, 43, 0.1)', color: 'var(--accent-orange)' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
            </svg>
          </div>
          <h3>Visual Timeline</h3>
          <p>See your entire semester at a glance with a fluid, editorial-grade roadmap.</p>
        </div>

        <div className="glass-card pillar-card">
          <div className="pillar-icon" style={{ background: 'rgba(74, 222, 128, 0.1)', color: 'var(--accent-green)' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
            </svg>
          </div>
          <h3>Focus Mode</h3>
          <p>Deep-work timers and distraction-free interfaces to keep you in the flow.</p>
        </div>
      </section>

      <section className="activity-preview">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 className="section-title" style={{ margin: 0 }}>Efficiency</h2>
          <span style={{ color: 'var(--accent-orange)', fontWeight: 700, fontSize: '24px' }}>+24%</span>
        </div>
        <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginTop: '4px' }}>
          Track your weekly study velocity and master complex subjects faster.
        </p>
        
        <div className="chart-container glass-card" style={{ padding: '30px 20px', height: '220px' }}>
           {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
             <div key={i} className="bar-wrapper">
               <div 
                 className={`bar ${i === 3 ? 'active' : ''} ${i === 5 ? 'orange' : ''}`} 
                 style={{ height: `${activeBars[i] || 0}%` }}
               ></div>
               <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.3)', fontWeight: 600 }}>{day}</span>
             </div>
           ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
