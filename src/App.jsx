import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { SpeedInsights } from '@vercel/speed-insights/react'
import Layout from './components/Layout'
import Home from './pages/Home'
import CreatePlan from './pages/CreatePlan'
import Loading from './pages/Loading'
import Timeline from './pages/Timeline'
import Focus from './pages/Focus'
import Stats from './pages/Stats'
import Resources from './pages/Resources'
import Profile from './pages/Profile'
import Intro from './pages/Intro'

function App() {
  const [showIntro, setShowIntro] = useState(() => {
    if (sessionStorage.getItem('introSeen')) return false;
    sessionStorage.setItem('introSeen', 'true');
    return true;
  });

  if (showIntro) {
    return <Intro onComplete={() => setShowIntro(false)} />;
  }

  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/create-plan" element={<CreatePlan />} />
          <Route path="/loading" element={<Loading />} />
          <Route path="/timeline" element={<Timeline />} />
          <Route path="/focus" element={<Focus />} />
          <Route path="/stats" element={<Stats />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </Layout>
      <SpeedInsights />
    </Router>
  )
}

export default App
