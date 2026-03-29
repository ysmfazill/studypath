import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { usePlan } from '../context/PlanContext';
import BottomNav from './BottomNav';
import './Layout.css';

const Layout = ({ children }) => {
  const location = useLocation();
  const { activePath } = usePlan();
  const hideNav = location.pathname === '/loading';

  return (
    <div className="app-container">
      <header className="app-header">
        <Link to="/" className="logo" style={{ textDecoration: 'none' }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="var(--accent-blue)" fillOpacity="0.8"/>
            <path d="M2 17L12 22L22 17" stroke="var(--accent-blue)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M2 12L12 17L22 12" stroke="var(--accent-blue)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span className="logo-text">Study Path</span>
        </Link>
        <div className="header-actions">
           {!activePath && location.pathname === '/' ? (
             <Link to="/create-plan" className="btn-primary" style={{ padding: '8px 16px', fontSize: '13px', borderRadius: '10px' }}>
                Get Started
             </Link>
           ) : (
             <Link to="/profile" className="profile-pill">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="profile" />
             </Link>
           )}
        </div>
      </header>
      
      <main className="content-area">
        {children}
      </main>
      
      {!hideNav && <BottomNav />}
    </div>
  );
};

export default Layout;
