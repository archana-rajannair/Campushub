import React from 'react';

const Timeline = () => {
  return (
    <div className="p-6">
      <div className="max-w-2xl mx-auto text-center py-20">
        <div className="mb-6">
          <svg className="w-24 h-24 mx-auto text-cyan-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
        <h1 className="text-4xl font-bold text-white mb-4">Timeline View</h1>
        <p className="text-gray-400 text-lg mb-6">
          Interactive calendar view with deadline tracking and event visualization
        </p>
        <div className="inline-block bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-6 py-3 rounded-lg">
          Coming Soon
        </div>
      </div>
    </div>
  );
};

export default Timeline;
