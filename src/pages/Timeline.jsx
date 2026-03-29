import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePlan } from '../context/PlanContext';
import './Timeline.css';

const CheckBadgeIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>;
const ClockIcon = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>;
const CheckNodeIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>;
const PlayNodeIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1"><polygon points="7 5 19 12 7 19"></polygon></svg>;
const LockNodeIcon = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>;
const MilestoneNodeIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.4 7.4L22 10l-6.5 5 2.5 7L12 17.2 6.5 22l2.5-7L2 10l7.6-.6L12 2z"/></svg>;
const LockButtonIcon = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zM9 6c0-1.66 1.34-3 3-3s3 1.34 3 3v2H9V6zm9 14H6V10h12v10zm-6-3c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2z"/></svg>;

const Timeline = () => {
    const navigate = useNavigate();
    const { tasks, activePath, calculateProgress } = usePlan();
    const [focusToggle, setFocusToggle] = useState(true);

    if (!activePath) {
        return (
            <div className="page" style={{ textAlign: 'center', paddingTop: '100px' }}>
                <h1 className="course-title">No Active Path</h1>
                <p style={{ color: 'rgba(255,255,255,0.4)', marginTop: 12 }}>Create a plan to see your roadmap.</p>
                <button className="btn-start-focus" style={{ width: 200, margin: '20px auto' }} onClick={() => navigate('/create-plan')}>
                    Create Plan
                </button>
            </div>
        );
    }

    const progress = calculateProgress();
    const radius = 21;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (progress / 100) * circumference;

    return (
        <div className="page-timeline-pro">
            <div className="timeline-pro-wrapper">
                
                {/* Header Card */}
                <div className="course-header-card">
                    <div className="header-top-row">
                        <div className="header-title-group">
                            <h1 className="course-title">{activePath?.subject || 'Advanced Neurobiology'}</h1>
                            <div className="current-session-badge">
                                <span className="dot pulse"></span> CURRENT SESSION
                            </div>
                        </div>
                        <div className="check-badge-icon">
                            <CheckBadgeIcon />
                        </div>
                    </div>

                    <div className="time-studied">
                        <ClockIcon /> Time Studied: <strong>{Math.floor((activePath?.totalDays || 12) * 1.5)}h 45m</strong>
                    </div>

                    <div className="milestone-progress-card">
                        <div className="progress-ring-mini">
                            <svg width="50" height="50" viewBox="0 0 50 50">
                                <circle cx="25" cy="25" r="21" className="ring-bg" />
                                <circle cx="25" cy="25" r="21" className="ring-progress" strokeDasharray={circumference} strokeDashoffset={offset} />
                            </svg>
                            <span>{progress}%</span>
                        </div>
                        <div className="milestone-info">
                            <div className="label">UPCOMING MILESTONE</div>
                            <div className="title">Unit 01 Assessment</div>
                            <div className="linear-progress-bar">
                                <div className="linear-progress-fill" style={{ width: `${progress}%` }}></div>
                            </div>
                        </div>
                    </div>

                    <div className="focus-toggle-row">
                        <span>FOCUS</span>
                        <div className="toggle-switch" onClick={() => setFocusToggle(!focusToggle)}>
                            <div className="toggle-knob" style={{ transform: focusToggle ? 'translateX(0)' : 'translateX(-26px)', right: focusToggle ? 4 : 'auto', left: focusToggle ? 'auto' : 4, background: focusToggle ? 'var(--accent-blue)' : '#444' }}></div>
                        </div>
                    </div>
                </div>

                {/* Timeline List */}
                <div className="timeline-list">
                    <div className="timeline-glow-line"></div>

                    {tasks.map((task, idx) => {
                        const isLast = idx === tasks.length - 1;
                        let statusClass = '';
                        let MarkerContent = null;
                        
                        if (task.status === 'completed') {
                            statusClass = 'completed';
                            MarkerContent = <CheckNodeIcon />;
                        } else if (task.status === 'active') {
                            statusClass = 'active-pulse';
                            MarkerContent = <PlayNodeIcon />;
                        } else if (isLast) {
                            statusClass = 'milestone';
                            MarkerContent = <MilestoneNodeIcon />;
                        } else {
                            statusClass = 'pending';
                            MarkerContent = <LockNodeIcon />;
                        }

                        return (
                            <div key={task.id} className="timeline-node-pro" style={{ animationDelay: `${0.2 + idx * 0.15}s` }}>
                                <div className={`node-marker-pro ${statusClass}`}>
                                    {MarkerContent}
                                </div>
                                <div className={`node-content-pro ${task.status === 'active' ? 'active-card' : isLast ? 'milestone-card' : ''}`}>
                                    
                                    {task.status === 'active' ? (
                                        <>
                                            <span className="day-label">ACTIVE OBJECTIVE</span>
                                            <h2 className="title">{task.topic}</h2>
                                            <p className="desc">{task.description} Estimated focus: 45m.</p>
                                            
                                            <button className="btn-start-focus" onClick={() => navigate('/focus', { state: { taskId: task.id } })}>
                                                <LockButtonIcon /> START FOCUS
                                            </button>
                                            <button className="btn-explore" onClick={() => navigate('/resources')}>
                                                Explore Assets
                                            </button>
                                        </>
                                    ) : isLast ? (
                                        <>
                                            <span className="day-label"><span className="dot"></span> MAJOR MILESTONE</span>
                                            <h2 className="title">{task.topic}</h2>
                                            <p className="desc">Includes comprehensive quiz and virtual lab experiment simulation.</p>
                                        </>
                                    ) : (
                                        <>
                                            <span className="day-label">DAY 0{task.day}</span>
                                            <h3 className="title">{task.topic}</h3>
                                            {task.status === 'completed' && (
                                                <p className="desc">Mastery achieved: 92%. Review session suggested in 5 days.</p>
                                            )}
                                        </>
                                    )}

                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Floating Add Button matches the screenshot bottom right */}
                <button className="fab-create" onClick={() => navigate('/create-plan')}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="12" y1="5" x2="12" y2="19"></line>
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                    </svg>
                </button>

            </div>
        </div>
    );
};

export default Timeline;
