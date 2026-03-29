import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { usePlan } from '../context/PlanContext';
import './Focus.css';

const Focus = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { tasks, updateTaskStatus, isLoaded, activePath } = usePlan();

    const getSessionDuration = () => {
        if (activePath?.commitment) {
            const hours = parseInt(activePath.commitment);
            if (!isNaN(hours) && hours > 0) {
                return hours >= 4 ? 50 * 60 : 25 * 60;
            }
        }
        return 45 * 60; // 45 minutes to match screenshot default
    };

    const initialTime = getSessionDuration();
    const [timeLeft, setTimeLeft] = useState(initialTime);
    const [isActive, setIsActive] = useState(false);
    const [isExiting, setIsExiting] = useState(false);
    const [currentTask, setCurrentTask] = useState(null);
    const [nextTask, setNextTask] = useState(null);

    const handleExit = (path) => {
        setIsExiting(true);
        setTimeout(() => navigate(path), 350); // Matches focusZoomOut
    };

    useEffect(() => {
        if (!isLoaded) return;

        const initialTaskId = location.state?.taskId;
        let mainTask = null;
        
        if (initialTaskId) {
            const specificTask = tasks.find(t => t.id === initialTaskId);
            // Only force the specific task if it hasn't been completed yet
            if (specificTask && specificTask.status !== 'completed') {
                mainTask = specificTask;
            }
        }
        
        // Fallback to active or next pending
        if (!mainTask) {
            mainTask = tasks.find(t => t.status === 'active') || tasks.find(t => t.status === 'pending');
        }

        if (mainTask) {
            // Only update state if the derived task differs from currentTask.
            // This prevents the useEffect from immediately overwriting handleComplete's local state updates
            setCurrentTask(mainTask);
            const sortedTasks = [...tasks].sort((a, b) => a.day - b.day);
            const currentIndex = sortedTasks.findIndex(t => t.id === mainTask.id);
            const nxt = sortedTasks.slice(currentIndex + 1).find(t => t.status === 'pending');
            setNextTask(nxt);
        } else {
            handleExit('/stats');
        }
    }, [location.state, tasks, navigate, isLoaded]);

    useEffect(() => {
        let timer;
        if (isActive && timeLeft > 0) {
            timer = setInterval(() => {
                setTimeLeft(prev => prev - 1);
            }, 1000);
        } else if (timeLeft === 0) {
            handleComplete();
        }
        return () => clearInterval(timer);
    }, [isActive, timeLeft]);

    const toggleTimer = () => {
        if (!isActive && currentTask) {
            updateTaskStatus(currentTask.id, 'active');
        }
        setIsActive(!isActive);
    };

    const handlePause = () => {
        setIsActive(false);
    };

    const handleComplete = () => {
        if (currentTask) {
            // Drop location.state so initialTaskId stops overriding the natural progression
            if (location.state?.taskId) {
                navigate(location.pathname, { replace: true });
            }

            updateTaskStatus(currentTask.id, 'completed');
            setIsActive(false);

            if (nextTask) {
                setCurrentTask(nextTask);
                setTimeLeft(initialTime);
                
                const sortedTasks = [...tasks].sort((a, b) => a.day - b.day);
                const currentIndex = sortedTasks.findIndex(t => t.id === nextTask.id);
                const nxt = sortedTasks.slice(currentIndex + 1).find(t => t.status === 'pending');
                setNextTask(nxt);
            } else {
                handleExit('/stats');
            }
        }
    };

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const progress = (timeLeft / initialTime);
    const radius = 106; // Adjusted to match SVG perfectly
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference * (1 - progress);

    return (
        <div className={`page-focus-pro ${isExiting ? 'exiting' : ''} ${isActive ? 'distraction-free' : ''}`}>
            <div className="focus-content">
                
                {/* Top Bar */}
                <div className="focus-top-bar">
                    <div className="active-session-badge">
                        <span className="dot"></span> ACTIVE SESSION
                    </div>
                    <button className="close-btn" onClick={() => handleExit('/timeline')} style={{ pointerEvents: isActive ? 'none' : 'auto' }}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                        </svg>
                    </button>
                </div>

                {/* Title */}
                <div className="focus-title-area">
                    <h1>Complete {currentTask?.topic || 'Chapter'}</h1>
                    <p>{Math.round(initialTime / 60)} minutes of pure concentration.</p>
                </div>

                {/* Timer Ring */}
                <div className="timer-ring-container">
                    <svg width="280" height="280" viewBox="0 0 280 280" className="timer-svg">
                        <circle cx="140" cy="140" r="106" className="timer-track" />
                        <circle cx="140" cy="140" r="106" className="timer-progress" 
                            style={{ strokeDasharray: circumference, strokeDashoffset }} />
                    </svg>
                    <div className="timer-numbers">
                        <div className="time">{formatTime(timeLeft)}</div>
                        <div className="label-remaining">REMAINING</div>
                    </div>
                </div>

                {/* Controls Area */}
                <div className="focus-controls-area">
                    {/* Pause Button */}
                    <div className="control-item">
                        <button className="btn-icon-large" onClick={handlePause}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                <rect x="6" y="4" width="4" height="16" rx="2"></rect>
                                <rect x="14" y="4" width="4" height="16" rx="2"></rect>
                            </svg>
                        </button>
                        <span className="label">PAUSE</span>
                    </div>

                    {/* Main Start / Resume Button */}
                    <button className="btn-main-action" onClick={toggleTimer}>
                        {isActive ? (
                            <>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1"></rect><rect x="14" y="4" width="4" height="16" rx="1"></rect></svg>
                                Pause Session
                            </>
                        ) : (
                            <>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M5 3l14 9-14 9V3z"></path></svg>
                                {timeLeft < initialTime ? "Resume Session" : "Start Session"}
                            </>
                        )}
                    </button>

                    {/* Complete Button */}
                    <div className="control-item">
                        <button className="btn-icon-large btn-complete" onClick={handleComplete} disabled={timeLeft > 0}>
                            <div className="tick-circle">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="20 6 9 17 4 12"></polyline>
                                </svg>
                            </div>
                        </button>
                        <span className="label">COMPLETE</span>
                    </div>
                </div>

                {/* Up Next Pill */}
                {nextTask && (
                    <div className="focus-up-next">
                        <div className="next-icon-wrapper">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                                <polygon points="13 19 22 12 13 5 13 19"></polygon>
                                <polygon points="2 19 11 12 2 5 2 19"></polygon>
                            </svg>
                        </div>
                        <div className="next-info">
                            <span className="label">UP NEXT</span>
                            <span className="title">{nextTask.topic}</span>
                        </div>
                    </div>
                )}

                {/* Footer status text */}
                <div className="focus-footer">
                    FOCUS MODE ACTIVE &middot; NO NOTIFICATIONS
                </div>

            </div>
        </div>
    );
};

export default Focus;
