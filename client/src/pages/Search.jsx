import React from 'react';
import { useLocation } from 'react-router-dom';

const Search = () => {
  const location = useLocation();
  const query = location.state?.query || '';
  const voiceMode = location.state?.voiceMode || false;

  return (
    <div className="p-6">
      <div className="max-w-2xl mx-auto text-center py-20">
        <div className="mb-6">
          <svg className="w-24 h-24 mx-auto text-cyan-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <h1 className="text-4xl font-bold text-white mb-4">
          {voiceMode ? '🎤 Voice Search' : '🔍 Search Results'}
        </h1>
        {query && (
          <p className="text-gray-400 text-lg mb-6">
            Searching for: <span className="text-cyan-400 font-semibold">"{query}"</span>
          </p>
        )}
        <p className="text-gray-400 text-lg mb-6">
          AI-powered search with natural language understanding
        </p>
        <div className="inline-block bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-6 py-3 rounded-lg">
          Coming Soon
        </div>
      </div>
    </div>
  );
};

export default Search;
