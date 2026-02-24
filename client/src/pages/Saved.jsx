import React from 'react';

const Saved = () => {
  return (
    <div className="p-6">
      <div className="max-w-2xl mx-auto text-center py-20">
        <div className="mb-6">
          <svg className="w-24 h-24 mx-auto text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
          </svg>
        </div>
        <h1 className="text-4xl font-bold text-white mb-4">Saved Notices</h1>
        <p className="text-gray-400 text-lg mb-6">
          Bookmark important notices and access them anytime
        </p>
        <div className="inline-block bg-gradient-to-r from-yellow-500 to-orange-600 text-white px-6 py-3 rounded-lg">
          Coming Soon
        </div>
      </div>
    </div>
  );
};

export default Saved;
