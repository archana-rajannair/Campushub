import React, { useState } from 'react';

const Chat = () => {
  const [muteNonOfficial, setMuteNonOfficial] = useState(false);

  const channels = [
    { name: "CSE 3rd Year - Official", verified: true, members: 142, unread: 5 },
    { name: "Placement Cell", verified: true, members: 856, unread: 12 },
    { name: "Sports Committee", verified: true, members: 234, unread: 0 },
    { name: "Tech Club", verified: false, members: 89, unread: 3 },
    { name: "Cultural Committee", verified: true, members: 456, unread: 7 },
    { name: "Study Group - AI/ML", verified: false, members: 45, unread: 2 },
    { name: "Campus Events", verified: true, members: 678, unread: 15 },
    { name: "Hostel Updates", verified: false, members: 234, unread: 1 }
  ];

  const filteredChannels = muteNonOfficial 
    ? channels.filter(c => c.verified) 
    : channels;

  return (
    <div className="p-6">
      {/* Page Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-white">Community Channels</h1>
          <p className="text-gray-400 mt-1">Stay connected with campus groups</p>
        </div>
        
        {/* Mute Toggle */}
        <button
          onClick={() => setMuteNonOfficial(!muteNonOfficial)}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            muteNonOfficial
              ? 'bg-cyan-500 text-white'
              : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
          }`}
        >
          {muteNonOfficial ? '🔕 Muted Non-Official' : '🔔 Show All'}
        </button>
      </div>

      {/* Channel Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredChannels.map((channel, index) => (
          <div
            key={index}
            className="bg-dark-secondary rounded-lg p-4 border border-gray-700 hover:border-cyan-500 transition-colors cursor-pointer"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-xl">
                  {channel.name[0]}
                </div>
                <div>
                  <h3 className="text-white font-semibold">{channel.name}</h3>
                  {channel.verified && (
                    <span className="text-green-400 text-xs flex items-center gap-1">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                      Verified
                    </span>
                  )}
                </div>
              </div>
              {channel.unread > 0 && (
                <span className="bg-cyan-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                  {channel.unread}
                </span>
              )}
            </div>
            
            <div className="flex items-center justify-between text-sm text-gray-400">
              <span>{channel.members} members</span>
              <button className="text-cyan-400 hover:text-cyan-300 font-medium">
                Open →
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Chat;
