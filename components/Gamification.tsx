import React from 'react';
import { Badge, LeaderboardEntry, Language } from '../types';
import { UI_TEXT } from '../constants';

interface BadgeListProps {
  badges: Badge[];
  unlockedIds: string[];
  lang: Language;
}

export const BadgeList: React.FC<BadgeListProps> = ({ badges, unlockedIds, lang }) => {
  const t = UI_TEXT[lang];
  return (
    <div className="mb-6">
      <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">{t.badges}</h3>
      <div className="flex flex-wrap gap-2">
        {badges.map((badge) => {
          const isUnlocked = unlockedIds.includes(badge.id);
          return (
            <div 
              key={badge.id} 
              className={`relative group p-2 rounded-lg border ${isUnlocked ? 'bg-gray-800 border-yellow-700/50' : 'bg-gray-900 border-gray-800 opacity-50 grayscale'}`}
            >
               <div className="text-2xl text-center">{badge.icon}</div>
               
               {/* Tooltip */}
               <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-40 p-2 bg-black border border-gray-700 rounded text-xs text-center hidden group-hover:block z-50">
                  <div className={`font-bold ${isUnlocked ? 'text-yellow-400' : 'text-gray-400'}`}>
                    {lang === 'zh' ? badge.name.zh : badge.name.en}
                  </div>
                  <div className="text-gray-400 mt-1">
                    {lang === 'zh' ? badge.description.zh : badge.description.en}
                  </div>
               </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

interface LeaderboardProps {
  entries: LeaderboardEntry[];
  lang: Language;
  currentUserPoints: number;
}

export const Leaderboard: React.FC<LeaderboardProps> = ({ entries, lang, currentUserPoints }) => {
  const t = UI_TEXT[lang];
  
  // Create a merged list with current user if not present or just append for demo
  const userEntry: LeaderboardEntry = { id: 'me', name: t.player + ' (You)', points: currentUserPoints, isUser: true, avatar: '👤' };
  const allEntries = [...entries, userEntry].sort((a, b) => b.points - a.points);

  return (
    <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
      <div className="flex items-center gap-2 mb-4 text-yellow-500 font-bold uppercase text-xs tracking-wider">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
           <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1.323l3.954 1.582 1.599-.8a1 1 0 01.894 1.79l-1.233.616 1.233.617a1 1 0 01-.894 1.788l-1.599-.799L11 10.677V16a1 1 0 01-2 0v-5.323L5.046 8.816l-1.599.799a1 1 0 01-.894-1.789l1.233-.616-1.233-.617a1 1 0 01.894-1.788l1.599.799L9 4.323V3a1 1 0 011-1z" clipRule="evenodd" />
        </svg>
        {t.leaderboard}
      </div>
      <div className="space-y-2">
        {allEntries.slice(0, 5).map((entry, index) => (
          <div key={index} className={`flex items-center justify-between p-2 rounded ${entry.isUser ? 'bg-blue-900/30 border border-blue-800' : 'bg-gray-900/50'}`}>
             <div className="flex items-center gap-3">
                <span className={`text-xs font-mono font-bold w-4 ${index < 3 ? 'text-yellow-400' : 'text-gray-500'}`}>#{index + 1}</span>
                <span className="text-lg">{entry.avatar}</span>
                <span className={`text-sm ${entry.isUser ? 'text-white font-bold' : 'text-gray-400'}`}>{entry.name}</span>
             </div>
             <span className="text-xs text-yellow-600 font-mono font-bold">{entry.points} {t.xp}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
