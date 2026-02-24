import React from 'react';

const NoticeCard = ({ notice }) => {
  // Dynamic styling based on category
  const getCardStyle = () => {
    switch (notice.category) {
      case 'Alert':
        return 'from-cyan-500 to-blue-600';
      case 'Event':
        return 'from-orange-500 to-pink-600';
      case 'Exam':
        return 'from-red-500 to-orange-600';
      case 'Sports':
        return 'from-blue-500 to-purple-600';
      case 'Placement':
        return 'from-purple-500 to-pink-600';
      default:
        return 'from-blue-500 to-purple-600';
    }
  };

  const getBadgeColor = () => {
    switch (notice.category) {
      case 'Alert':
        return 'bg-green-500';
      case 'Event':
        return 'bg-orange-500';
      case 'Exam':
        return 'bg-red-500';
      case 'Sports':
        return 'bg-blue-500';
      case 'Placement':
        return 'bg-purple-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <div className="bg-dark-secondary rounded-lg overflow-hidden border border-gray-700 hover:scale-[1.02] transition-transform mb-4">
      {/* Card Header */}
      <div className={`h-2 bg-gradient-to-r ${getCardStyle()}`}></div>
      
      <div className="p-4">
        {/* Category Badge & Verified Icon */}
        <div className="flex items-center justify-between mb-3">
          <span className={`${getBadgeColor()} text-white text-xs font-bold px-3 py-1 rounded-full`}>
            {notice.category}
          </span>
          {notice.verified && (
            <div className="flex items-center gap-1 text-green-400">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="text-xs font-medium">Verified</span>
            </div>
          )}
        </div>

        {/* Title */}
        <h3 className="text-white font-bold text-lg mb-3 line-clamp-2">
          {notice.title}
        </h3>

        {/* Summary */}
        <ul className="space-y-2 mb-4">
          {notice.summary.map((point, index) => (
            <li key={index} className="text-gray-300 text-sm flex items-start gap-2">
              <span className="text-cyan-400 mt-1">•</span>
              <span>{point}</span>
            </li>
          ))}
        </ul>

        {/* Deadline & Actions */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-700">
          <div className="text-gray-400 text-sm">
            <span className="font-medium">Deadline:</span>{' '}
            <span className={notice.deadline !== 'Not specified' ? 'text-orange-400' : ''}>
              {notice.deadline}
            </span>
          </div>
          {notice.addToCalendar && (
            <button className="text-cyan-400 hover:text-cyan-300 text-sm font-medium flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              Add to Calendar
            </button>
          )}
        </div>

        {/* Poster Thumbnail */}
        {notice.imageUrl && (
          <div className="mt-4 rounded-lg overflow-hidden">
            <img
              src={notice.imageUrl}
              alt={notice.title}
              className="w-full h-48 object-cover hover:scale-105 transition-transform cursor-pointer"
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default NoticeCard;
