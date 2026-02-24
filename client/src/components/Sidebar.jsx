import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar = ({ activeNav, setActiveNav }) => {
  const navItems = [
    { name: 'Feed', path: '/feed', icon: '🏠' },
    { name: 'Timeline', path: '/timeline', icon: '📅' },
    { name: 'Saved', path: '/saved', icon: '⭐' },
    { name: 'Settings', path: '/settings', icon: '⚙️' }
  ];

  return (
    <div className="fixed left-0 top-0 h-screen w-64 bg-dark-secondary border-r border-gray-700 flex flex-col">
      {/* Logo Section */}
      <div className="p-6 border-b border-gray-700">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          Campus Hub AI
        </h1>
        <p className="text-gray-400 text-sm mt-1">Smart Notice Board</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            onClick={() => setActiveNav(item.name)}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
              activeNav === item.name
                ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg'
                : 'text-gray-300 hover:bg-gray-700'
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span className="font-medium">{item.name}</span>
          </Link>
        ))}
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-gray-700">
        <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-700">
          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold">
            S
          </div>
          <div>
            <p className="text-white font-medium">Student</p>
            <p className="text-gray-400 text-xs">student@campus.edu</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
