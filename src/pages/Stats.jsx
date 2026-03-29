import React from 'react';
import { useNavigate } from 'react-router-dom';
import { usePlan } from '../context/PlanContext';
import './Stats.css';

const Stats = () => {
    const navigate = useNavigate();
    const { calculateProgress, tasks, activePath, resetPlan } = usePlan();
    const progress = calculateProgress();
    const completedTasks = tasks.filter(t => t.status === 'completed').length;
    const pendingTasks = tasks.length - completedTasks;

    if (!activePath) {
        return (
            <div className="page page-stats" style={{ textAlign: 'center', paddingTop: '100px' }}>
                <h1 className="hero-title">No Insights Yet</h1>
                <p className="hero-subtitle">Create a study plan to start tracking your mastery.</p>
                <div style={{ width: 64, height: 64, margin: '32px auto', border: '2px solid rgba(84, 165, 255, 0.3)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="var(--accent-blue)">
                        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                    </svg>
                </div>
            </div>
        );
    }

    return (
        <div className="page page-stats">
            <header className="stats-header">
                <h1 className="hero-title">Academic Insights</h1>
                <p className="hero-subtitle">Visualizing your mastery and focus velocity.</p>
            </header>

            <div className="mastery-summary">
                <div className="glass-card mastery-card">
                    <div className="mastery-ring">
                       <svg width="180" height="180" viewBox="0 0 100 100">
                          <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
                          <circle cx="50" cy="50" r="45" fill="none" stroke="var(--accent-blue)" strokeWidth="8" 
                                  strokeDasharray="283" strokeDashoffset={283 - (283 * progress / 100)}
                                  strokeLinecap="round" style={{ transition: 'stroke-dashoffset 1.5s ease-out' }} />
                       </svg>
                       <div className="mastery-value">
                          <span className="number">{progress}%</span>
                          <span className="label">MASTERY</span>
                       </div>
                    </div>
                    <div className="mastery-info">
                       <div className="info-item">
                          <h3>Focus Intensity</h3>
                          <div className="intensity-bar">
                             <div className="fill" style={{ width: '82%' }}></div>
                          </div>
                       </div>
                       <p className="insight-text">You're tracking 12% faster than your initial baseline.</p>
                    </div>
                </div>
            </div>

            <div className="stats-grid">
               <div className="glass-card stat-item">
                  <span className="label">COMPLETED TASKS</span>
                  <div className="value">{completedTasks}</div>
               </div>
               <div className="glass-card stat-item">
                  <span className="label">CURRENT STREAK</span>
                  <div className="value">{completedTasks > 0 ? (completedTasks + 2) : 0} <span style={{ fontSize: '12px', opacity: 0.4 }}>DAYS</span></div>
               </div>
               <div className="glass-card stat-item">
                  <span className="label">REMAINING DAYS</span>
                  <div className="value">{activePath ? activePath.totalDays : 0}</div>
               </div>
               <div className="glass-card stat-item">
                  <span className="label">PENDING TASKS</span>
                  <div className="value">{pendingTasks}</div>
               </div>
            </div>

            <div className="glass-card ai-insights">
               <div style={{ display: 'flex', gap: '16px', alignItems: 'center', marginBottom: '16px' }}>
                  <div className="ai-icon">
                     <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent-blue)" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg>
                  </div>
                  <h3>AI Study Insights</h3>
               </div>
               <div className="insight-list">
                  <div className="insight-point">
                     <p>Based on your current velocity, you'll complete the curriculum 2 days ahead of the deadline.</p>
                  </div>
                  <div className="insight-point">
                     <p>Focus sessions in the morning (8 AM - 10 AM) are resulting in 15% higher retention rates.</p>
                  </div>
               </div>
            </div>

            <div style={{ paddingBottom: '20px' }}>
                {progress === 100 ? (
                    <button className="btn-primary" style={{ width: '100%' }} onClick={() => {
                        resetPlan();
                        navigate('/create-plan');
                    }}>
                        Start New Path
                    </button>
                ) : (
                    <button className="btn-primary" style={{ width: '100%', background: 'var(--accent-orange)' }} onClick={() => navigate('/timeline')}>
                        Continue Path
                    </button>
                )}
            </div>
        </div>
    );
};

export default Stats;
