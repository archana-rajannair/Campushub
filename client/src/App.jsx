import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Feed from './pages/Feed';
import Timeline from './pages/Timeline';
import Saved from './pages/Saved';
import Settings from './pages/Settings';
import Chat from './pages/Chat';
import Search from './pages/Search';

function App() {
  const [activeNav, setActiveNav] = useState('Feed');

  return (
    <Router>
      <div className="flex h-screen bg-dark-primary">
        {/* Sidebar */}
        <Sidebar activeNav={activeNav} setActiveNav={setActiveNav} />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col ml-64">
          {/* Header */}
          <Header />

          {/* Page Content */}
          <main className="flex-1 overflow-y-auto">
            <Routes>
              <Route path="/" element={<Navigate to="/feed" replace />} />
              <Route path="/feed" element={<Feed />} />
              <Route path="/timeline" element={<Timeline />} />
              <Route path="/saved" element={<Saved />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/chat" element={<Chat />} />
              <Route path="/search" element={<Search />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;
