import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePlan } from '../context/PlanContext';
import './CreatePlan.css';

const CreatePlan = () => {
  const navigate = useNavigate();
  const { generatePlan } = usePlan();
  const [subject, setSubject] = useState('');
  const [topics, setTopics] = useState(['Mechanics', 'Thermodynamics']);
  const [newTopic, setNewTopic] = useState('');
  const [deadline, setDeadline] = useState('');
  const [commitment, setCommitment] = useState('');
  const [errors, setErrors] = useState({});
  const [showErrorBanner, setShowErrorBanner] = useState(false);

  const handleAddTopic = () => {
    if (newTopic.trim()) {
      setTopics([...topics, newTopic.trim()]);
      setNewTopic('');
      if (errors.topics) setErrors({ ...errors, topics: null });
    }
  };

  const handleRemoveTopic = (index) => {
    setTopics(topics.filter((_, i) => i !== index));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!subject.trim()) newErrors.subject = "Subject is required";
    if (topics.length === 0) newErrors.topics = "Please add at least one topic";
    if (!deadline) newErrors.deadline = "Please set a final deadline";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setShowErrorBanner(true);
    } else {
      setErrors({});
      setShowErrorBanner(false);
      generatePlan({ subject, topics, deadline, commitment });
      navigate('/loading'); // Navigate to the processing screen
    }
  };

  return (
    <div className="page page-create-plan">
      <header className="create-header">
        <span className="journey-badge">New Journey</span>
        <h1 className="hero-title" style={{ fontSize: '32px' }}>Design your path.</h1>
        <p className="hero-subtitle">Define your objective and let the algorithm carve out your daily study trajectory.</p>
      </header>

      {showErrorBanner && (
        <div className="error-banner">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            <p>Please complete all required fields before generating a plan</p>
        </div>
      )}

      <form className="glass-card form-container" onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="label">Subject Identity</label>
          <div className={`input-wrapper ${errors.subject ? 'error' : ''}`}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
            <input 
              className="input-field" 
              placeholder="e.g. Quantum Physics" 
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            />
          </div>
          {errors.subject && <div className="error-msg"><span className="dot" style={{ width: 6, height: 6, animation: 'none' }}></span> {errors.subject}</div>}
        </div>

        <div className="form-group">
          <label className="label">Core Topics</label>
          <div className={`input-wrapper ${errors.topics ? 'error' : ''}`} style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '8px' }}>
            <div className="tag-container">
               {topics.map((topic, index) => (
                 <div key={index} className="topic-tag">
                   {topic}
                   <span className="remove-tag" onClick={() => handleRemoveTopic(index)}>×</span>
                 </div>
               ))}
            </div>
            <input 
               className="input-field" 
               placeholder="Add topic..." 
               value={newTopic}
               onChange={(e) => setNewTopic(e.target.value)}
               onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTopic())}
            />
            <button type="button" onClick={handleAddTopic} style={{ background: 'rgba(84,165,255,0.15)', border: '1px solid rgba(84,165,255,0.3)', color: 'var(--accent-blue)', borderRadius: '10px', padding: '8px 16px', fontWeight: 700, fontSize: '14px', cursor: 'pointer', marginTop: '4px', alignSelf: 'flex-end' }}>+ Add Topic</button>
          </div>
          {errors.topics && <div className="error-msg"><span className="dot" style={{ width: 6, height: 6, animation: 'none' }}></span> {errors.topics}</div>}
        </div>

        <div className="stats-grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="form-group">
                <label className="label">Final Deadline</label>
                <div className={`input-wrapper ${errors.deadline ? 'error' : ''}`}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line>
                    </svg>
                    <input
                        type="date"
                        className="input-field"
                        style={{ colorScheme: 'dark', cursor: 'pointer' }}
                        value={deadline}
                        min={new Date().toISOString().split('T')[0]}
                        onClick={(e) => {
                            try { e.target.showPicker && e.target.showPicker(); } catch(err) {}
                        }}
                        onChange={(e) => {
                            setDeadline(e.target.value);
                            if (errors.deadline) setErrors({ ...errors, deadline: null });
                        }}
                    />
                </div>
                {errors.deadline && <div className="error-msg"><span className="dot" style={{ width: 6, height: 6, animation: 'none' }}></span> {errors.deadline}</div>}
            </div>
            <div className="form-group">
                <label className="label">Daily Commitment</label>
                <div className="input-wrapper">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline>
                    </svg>
                    <input className="input-field" placeholder="e.g. 4 hours" value={commitment} onChange={(e) => setCommitment(e.target.value)} />
                </div>
            </div>
        </div>

        <button type="submit" className={`btn-primary ${showErrorBanner ? '' : 'glow-blue'}`} style={{ marginTop: '20px', background: showErrorBanner ? '#ef4444' : 'var(--accent-blue)', opacity: 1 }}>
          <span style={{ color: showErrorBanner ? '#fff' : '#000' }}>Generate Plan</span>
          <svg width="20" height="20" viewBox="0 0 24 24" fill={showErrorBanner ? '#fff' : '#000'}>
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
          </svg>
        </button>
        
        <p style={{ textAlign: 'center', fontSize: '10px', color: 'rgba(255,255,255,0.3)', fontWeight: 700, letterSpacing: '1px' }}>
          AI-OPTIMIZED SCHEDULE GENERATION
        </p>
      </form>
      
      <div style={{ alignSelf: 'center', opacity: 0.1, margin: '20px 0' }}>
         <svg width="2" height="100" viewBox="0 0 2 100">
            <line x1="1" y1="0" x2="1" y2="100" stroke="var(--accent-blue)" strokeWidth="2" />
         </svg>
      </div>

      <div style={{ width: 64, height: 64, border: '2px solid rgba(255,123,43,0.3)', borderRadius: '50%', alignSelf: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
         <svg width="24" height="24" viewBox="0 0 24 24" fill="var(--accent-orange)">
           <path d="M12 2L2 7L12 12L22 7L12 2Z"></path>
           <path d="M2 17L12 22L22 17" opacity="0.5"></path>
           <path d="M2 12L12 17L22 12" opacity="0.5"></path>
         </svg>
      </div>
    </div>
  );
};

export default CreatePlan;
