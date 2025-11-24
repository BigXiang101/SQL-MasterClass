

import React, { useState, useEffect } from 'react';
import { LEVELS, KNOWLEDGE_BASE, UI_TEXT, BADGES, MOCK_LEADERBOARD } from './constants';
import { Level, SqlResult, KnowledgeItem, Language, Domain } from './types';
import { SqlEditor } from './components/SqlEditor';
import { ResultTable } from './components/ResultTable';
import { SchemaViewer } from './components/SchemaViewer';
import { BadgeList, Leaderboard } from './components/Gamification';
import { executeSqlWithAi, getHintFromAi } from './services/geminiService';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('en');
  
  // Domain Selection State
  const [selectedDomain, setSelectedDomain] = useState<Domain | null>(null);
  
  const [currentLevelId, setCurrentLevelId] = useState<number | null>(null);
  const [code, setCode] = useState<string>("");
  const [result, setResult] = useState<SqlResult | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [hint, setHint] = useState<string | null>(null);
  const [hintLoading, setHintLoading] = useState<boolean>(false);
  const [completedLevels, setCompletedLevels] = useState<number[]>([]);
  const [showKnowledge, setShowKnowledge] = useState<boolean>(false);
  
  // Gamification State
  const [points, setPoints] = useState<number>(0);
  const [badges, setBadges] = useState<string[]>([]);
  const [showLevelComplete, setShowLevelComplete] = useState<boolean>(false);
  const [newBadgeAlert, setNewBadgeAlert] = useState<string | null>(null);

  const t = UI_TEXT[lang];

  // Filter levels based on domain
  const domainLevels = LEVELS.filter(l => l.domain === selectedDomain);
  const currentLevel = domainLevels.find((l) => l.id === currentLevelId) || domainLevels[0];

  useEffect(() => {
    if (currentLevel) {
        setCode(currentLevel.initialCode);
        setResult(null);
        setHint(null);
        setShowLevelComplete(false);
    }
  }, [currentLevel]);

  const checkGamification = (levelId: number) => {
    if (!completedLevels.includes(levelId)) {
      setPoints(p => p + 100);
      setCompletedLevels(prev => [...prev, levelId]);
      
      const justCompleted = [...completedLevels, levelId];
      BADGES.forEach(badge => {
        if (!badges.includes(badge.id) && badge.levelRequired && justCompleted.includes(badge.levelRequired)) {
          setBadges(prev => [...prev, badge.id]);
          setNewBadgeAlert(lang === 'zh' ? badge.name.zh : badge.name.en);
          setTimeout(() => setNewBadgeAlert(null), 4000);
        }
      });
    }
    setShowLevelComplete(true);
  };

  const handleRun = async () => {
    if (!code.trim() || !currentLevel) return;
    setLoading(true);
    setResult(null);
    
    const res = await executeSqlWithAi(currentLevel, code, lang);
    setResult(res);
    setLoading(false);

    if (res.isGoalMet && currentLevelId) {
      checkGamification(currentLevelId);
    }
  };

  const handleHint = async () => {
    if (!currentLevel) return;
    setHintLoading(true);
    const h = await getHintFromAi(currentLevel, code, lang);
    setHint(h);
    setHintLoading(false);
  };

  const nextLevel = () => {
    if (!currentLevel) return;
    const currentIndex = domainLevels.findIndex(l => l.id === currentLevel.id);
    if (currentIndex < domainLevels.length - 1) {
      setCurrentLevelId(domainLevels[currentIndex + 1].id);
    }
    setShowLevelComplete(false);
  };
  
  const selectDomain = (d: Domain) => {
      setSelectedDomain(d);
      const firstLevel = LEVELS.find(l => l.domain === d);
      if (firstLevel) setCurrentLevelId(firstLevel.id);
  };

  // ================== RENDER: DOMAIN SELECTION ==================
  if (!selectedDomain) {
      return (
        <div className="min-h-screen bg-[#0d1117] text-gray-100 font-sans p-8 flex flex-col items-center">
            <div className="absolute top-4 right-4 z-10">
                <button 
                    onClick={() => setLang(lang === 'en' ? 'zh' : 'en')}
                    className="text-sm px-3 py-1 bg-gray-800 rounded border border-gray-700 text-gray-400 hover:text-white"
                >
                    {lang === 'en' ? '🇨🇳 中文' : '🇺🇸 EN'}
                </button>
            </div>
            
            <div className="text-center mb-10 mt-8">
                <h1 className="text-5xl font-extrabold mb-4 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                    SQL MasterClass AI
                </h1>
                <p className="text-gray-400 text-lg max-w-lg mx-auto">
                    {t.selectPath}
                </p>
            </div>

            <div className="max-w-6xl w-full space-y-12">
                
                {/* SECTION 1: FOUNDATIONS */}
                <div className="relative">
                  <div className="absolute -left-4 -top-4 bg-yellow-500 text-black font-bold px-3 py-1 rounded shadow-lg transform -rotate-3 z-10">
                    START HERE
                  </div>
                  <h3 className="text-xl font-bold text-gray-300 mb-4 border-b border-gray-800 pb-2">{t.foundationsTitle}</h3>
                  <div 
                    onClick={() => selectDomain(Domain.FOUNDATIONS)}
                    className="group bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-xl p-8 hover:border-yellow-500 hover:shadow-[0_0_30px_rgba(234,179,8,0.2)] transition-all cursor-pointer flex flex-col md:flex-row items-center gap-8"
                  >
                      <div className="text-6xl group-hover:scale-110 transition-transform duration-300">🎓</div>
                      <div className="flex-1">
                        <h2 className="text-3xl font-bold text-white mb-2">{lang === 'zh' ? 'SQL 基础训练营' : 'SQL Bootcamp'}</h2>
                        <p className="text-gray-400 text-lg leading-relaxed mb-4">
                          {t.foundationsDesc}
                        </p>
                        <div className="flex gap-2">
                           <span className="bg-gray-800 text-gray-400 px-2 py-1 rounded text-xs border border-gray-700">SELECT</span>
                           <span className="bg-gray-800 text-gray-400 px-2 py-1 rounded text-xs border border-gray-700">WHERE</span>
                           <span className="bg-gray-800 text-gray-400 px-2 py-1 rounded text-xs border border-gray-700">JOINS</span>
                        </div>
                      </div>
                      <button className="bg-yellow-600 hover:bg-yellow-500 text-white font-bold py-3 px-8 rounded-lg shadow-lg transition-colors">
                        {t.startButton}
                      </button>
                  </div>
                </div>

                {/* SECTION 2: CAREER PATHS */}
                <div>
                   <h3 className="text-xl font-bold text-gray-300 mb-4 border-b border-gray-800 pb-2">{t.careerTitle}</h3>
                   <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      
                      {/* E-Commerce */}
                      <button onClick={() => selectDomain(Domain.ECOMMERCE)} className="group relative bg-[#161b22] border border-gray-700 rounded-xl p-6 hover:border-blue-500 hover:shadow-[0_0_20px_rgba(59,130,246,0.15)] transition-all text-left flex flex-col h-full">
                          <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">🛒</div>
                          <h2 className="text-xl font-bold mb-2 text-blue-100">{lang === 'zh' ? '电商数据分析' : 'E-Commerce Analyst'}</h2>
                          <p className="text-sm text-gray-500 leading-relaxed flex-1">
                              {lang === 'zh' ? '处理用户数据、漏斗分析和营销清洗。' : 'Customer segmentation, funnel analysis, and data cleaning.'}
                          </p>
                          <div className="mt-4 pt-4 border-t border-gray-800 w-full">
                             <span className="text-blue-400 text-sm font-bold group-hover:translate-x-2 transition-transform inline-block">Explore Track →</span>
                          </div>
                      </button>

                      {/* Finance */}
                      <button onClick={() => selectDomain(Domain.FINANCE)} className="group relative bg-[#161b22] border border-gray-700 rounded-xl p-6 hover:border-green-500 hover:shadow-[0_0_20px_rgba(16,185,129,0.15)] transition-all text-left flex flex-col h-full">
                          <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">📈</div>
                          <h2 className="text-xl font-bold mb-2 text-green-100">{lang === 'zh' ? '金融量化' : 'Financial Analyst'}</h2>
                          <p className="text-sm text-gray-500 leading-relaxed flex-1">
                              {lang === 'zh' ? '信贷风险、欺诈检测和窗口函数分析。' : 'Credit risk, fraud detection, and window functions.'}
                          </p>
                          <div className="mt-4 pt-4 border-t border-gray-800 w-full">
                             <span className="text-green-400 text-sm font-bold group-hover:translate-x-2 transition-transform inline-block">Explore Track →</span>
                          </div>
                      </button>

                      {/* Sports */}
                      <button onClick={() => selectDomain(Domain.SPORTS)} className="group relative bg-[#161b22] border border-gray-700 rounded-xl p-6 hover:border-orange-500 hover:shadow-[0_0_20px_rgba(249,115,22,0.15)] transition-all text-left flex flex-col h-full">
                          <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">🏀</div>
                          <h2 className="text-xl font-bold mb-2 text-orange-100">{lang === 'zh' ? '体育数据科学' : 'Sports Scientist'}</h2>
                          <p className="text-sm text-gray-500 leading-relaxed flex-1">
                              {lang === 'zh' ? '寻找明星球员、分析表现与联盟平均对比。' : 'Scout players and compare performance vs league averages.'}
                          </p>
                          <div className="mt-4 pt-4 border-t border-gray-800 w-full">
                             <span className="text-orange-400 text-sm font-bold group-hover:translate-x-2 transition-transform inline-block">Explore Track →</span>
                          </div>
                      </button>
                   </div>
                </div>

            </div>
        </div>
      );
  }

  // ================== RENDER: MAIN APP ==================
  return (
    <div className="flex h-screen bg-[#0d1117] text-gray-300 font-sans">
      {/* Sidebar */}
      <div className="w-72 bg-[#161b22] border-r border-gray-800 flex flex-col shrink-0 overflow-hidden">
        <div className="p-4 border-b border-gray-800 flex items-center justify-between">
          <div className="flex flex-col">
             <button onClick={() => setSelectedDomain(null)} className="flex items-center text-xs text-gray-500 hover:text-white mb-1 transition-colors">
                ← {t.backToHome}
             </button>
             <div className="font-bold text-sm text-white truncate max-w-[150px]">{selectedDomain}</div>
          </div>
          <button 
            onClick={() => setLang(lang === 'en' ? 'zh' : 'en')}
            className="text-xs px-2 py-1 bg-gray-800 rounded border border-gray-700 text-gray-400 hover:text-white"
          >
            {lang === 'en' ? 'CN' : 'EN'}
          </button>
        </div>
        
        {/* User Stats */}
        <div className="p-4 bg-gray-900/50 border-b border-gray-800">
           <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-purple-500 to-blue-500 flex items-center justify-center text-white text-lg">👤</div>
              <div>
                 <div className="text-white font-bold text-sm">Guest User</div>
                 <div className="text-xs text-yellow-500 font-mono">{points} {t.points}</div>
              </div>
           </div>
           <BadgeList badges={BADGES} unlockedIds={badges} lang={lang} />
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          <div>
             <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">{t.curriculum}</h3>
             <div className="space-y-1">
               {domainLevels.map((level, idx) => {
                 const isCompleted = completedLevels.includes(level.id);
                 const isActive = level.id === currentLevelId;
                 return (
                   <button
                     key={level.id}
                     onClick={() => setCurrentLevelId(level.id)}
                     className={`w-full text-left px-3 py-2 rounded-md text-sm transition-all flex items-center justify-between group
                       ${isActive ? 'bg-blue-900/30 text-blue-400 border border-blue-800' : 'hover:bg-gray-800 text-gray-400'}
                     `}
                   >
                     <div className="flex flex-col truncate pr-2">
                        <span className="font-medium truncate">{idx + 1}. {lang === 'zh' ? level.title_zh : level.title}</span>
                     </div>
                     {isCompleted && (
                       <svg className="w-4 h-4 text-green-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                       </svg>
                     )}
                   </button>
                 );
               })}
             </div>
          </div>

          <Leaderboard entries={MOCK_LEADERBOARD} lang={lang} currentUserPoints={points} />
        </div>

        <div className="p-4 border-t border-gray-800">
           <button 
             onClick={() => setShowKnowledge(!showKnowledge)}
             className="w-full flex items-center justify-center gap-2 bg-gray-800 hover:bg-gray-700 text-gray-300 py-2 rounded-md text-sm transition-colors"
           >
             {t.cheatSheet}
           </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden relative">
        
        {/* Knowledge Modal */}
        {showKnowledge && (
           <div className="absolute inset-0 bg-black/50 backdrop-blur-sm z-50 flex justify-end">
              <div className="w-96 bg-[#161b22] h-full shadow-2xl border-l border-gray-700 p-6 overflow-y-auto">
                 <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold text-white">{t.knowledgeBase}</h2>
                    <button onClick={() => setShowKnowledge(false)} className="text-gray-400 hover:text-white">✕</button>
                 </div>
                 <div className="space-y-6">
                    {KNOWLEDGE_BASE.map((item) => (
                      <div key={item.id} className="bg-gray-800 p-4 rounded-lg border border-gray-700">
                         <h3 className="font-bold text-blue-400 mb-1">{lang === 'zh' ? item.title_zh : item.title}</h3>
                         <p className="text-sm text-gray-400 mb-3">{lang === 'zh' ? item.content_zh : item.content}</p>
                         <div className="bg-black/30 p-2 rounded text-xs font-mono text-green-300 mb-1">{item.syntax}</div>
                         <div className="text-xs text-gray-500 italic">Ex: {item.example}</div>
                      </div>
                    ))}
                 </div>
              </div>
           </div>
        )}

        {/* Header with Scenario Context */}
        <header className="px-6 py-4 bg-[#0d1117] border-b border-gray-800">
           <div className="flex justify-between items-start mb-4">
               <div>
                  <div className="flex items-center gap-3 mb-1">
                     <span className={`px-2 py-0.5 rounded text-xs font-bold uppercase tracking-wide
                        ${currentLevel.difficulty === 'Beginner' ? 'bg-green-900/50 text-green-400 border border-green-800' :
                          currentLevel.difficulty === 'Intermediate' ? 'bg-yellow-900/50 text-yellow-400 border border-yellow-800' :
                          'bg-red-900/50 text-red-400 border border-red-800'
                        }
                     `}>{currentLevel.difficulty}</span>
                     <span className="text-xs text-gray-500 uppercase tracking-widest">{currentLevel.domain}</span>
                  </div>
                  <h1 className="text-2xl font-bold text-white">{lang === 'zh' ? currentLevel.title_zh : currentLevel.title}</h1>
               </div>
               <button 
                onClick={handleHint}
                disabled={hintLoading}
                className="text-yellow-500 hover:text-yellow-400 text-sm flex items-center gap-1 transition-colors"
              >
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                   <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                 </svg>
                 {hintLoading ? t.thinking : t.getHint}
              </button>
           </div>

           {/* Scenario Briefing Box */}
           <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
               <div className="col-span-2 bg-gray-800/50 rounded-lg p-3 border border-gray-700/50">
                   <div className="text-xs font-bold text-gray-500 uppercase mb-1">{t.businessContext}</div>
                   <p className="text-gray-300 text-sm leading-relaxed">
                       {lang === 'zh' ? currentLevel.scenario_zh : currentLevel.scenario}
                   </p>
               </div>
               <div className="bg-blue-900/10 rounded-lg p-3 border border-blue-900/30">
                   <div className="text-xs font-bold text-blue-400 uppercase mb-1">{t.whyItMatters}</div>
                   <p className="text-gray-400 text-sm leading-relaxed italic">
                       {lang === 'zh' ? currentLevel.practicalApplication_zh : currentLevel.practicalApplication}
                   </p>
               </div>
           </div>
        </header>

        {/* Goal Banner */}
        <div className="bg-blue-900/20 border-b border-blue-900/30 px-6 py-2 flex items-center gap-3">
           <svg className="w-5 h-5 text-blue-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
           </svg>
           <div className="flex-1">
             <span className="text-blue-300 font-semibold text-sm uppercase tracking-wide mr-2">{t.missionGoal}:</span>
             <span className="text-gray-200 font-medium text-sm">{lang === 'zh' ? currentLevel.goal_zh : currentLevel.goal}</span>
           </div>
        </div>

        {/* Hint Box */}
        {hint && (
          <div className="mx-6 mt-2 p-3 bg-yellow-900/10 border border-yellow-700/50 rounded-md flex gap-3 animate-fade-in">
             <div className="text-yellow-500 text-xl">💡</div>
             <p className="text-yellow-200 text-sm">{hint}</p>
          </div>
        )}

        {/* Workspace */}
        <div className="flex-1 flex overflow-hidden p-6 gap-6 relative">
           {/* Confetti / Success Overlay */}
           {showLevelComplete && (
             <div className="absolute inset-0 z-40 bg-black/60 backdrop-blur-sm flex items-center justify-center animate-fade-in">
                <div className="bg-gradient-to-b from-gray-800 to-gray-900 p-8 rounded-2xl border border-gray-600 shadow-2xl text-center max-w-md w-full transform transition-all scale-100">
                   <div className="text-6xl mb-4 animate-bounce">🎉</div>
                   <h2 className="text-2xl font-bold text-white mb-2">{t.levelComplete}</h2>
                   <p className="text-gray-400 mb-6">{t.levelCompleteDesc}</p>
                   
                   <div className="flex justify-center gap-4 mb-6">
                      <div className="bg-gray-800 p-3 rounded-lg border border-gray-700 min-w-[100px]">
                         <div className="text-xs text-gray-500 uppercase">{t.pointsEarned}</div>
                         <div className="text-xl font-bold text-yellow-400">+100 XP</div>
                      </div>
                   </div>

                   {newBadgeAlert && (
                      <div className="mb-6 p-3 bg-yellow-900/30 border border-yellow-700/50 rounded-lg animate-pulse">
                         <div className="text-yellow-400 font-bold mb-1">{t.badgeUnlocked}</div>
                         <div className="text-white">{newBadgeAlert}</div>
                      </div>
                   )}

                   <div className="flex gap-3">
                     <button 
                       onClick={() => setShowLevelComplete(false)} 
                       className="flex-1 px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors"
                     >
                       Review Code
                     </button>
                     <button 
                       onClick={nextLevel}
                       className="flex-1 px-4 py-2 bg-green-600 hover:bg-green-500 text-white font-bold rounded-lg shadow-lg shadow-green-900/20 transition-all transform hover:scale-105"
                     >
                       {t.nextChallenge} →
                     </button>
                   </div>
                </div>
             </div>
           )}

           {/* Left Column: Schema */}
           <div className="w-64 shrink-0 hidden lg:block h-full">
              <SchemaViewer schema={currentLevel.schema} lang={lang} />
           </div>

           {/* Right Column: Editor & Results */}
           <div className="flex-1 flex flex-col gap-4 min-w-0 h-full">
              <div className="h-1/2 min-h-[200px]">
                 <SqlEditor 
                   code={code} 
                   onChange={setCode} 
                   onRun={handleRun}
                   loading={loading}
                   lang={lang}
                 />
              </div>
              <div className="flex-1 min-h-[200px] bg-[#1e1e1e] rounded-lg border border-gray-700 p-4 overflow-hidden relative flex flex-col">
                 <ResultTable 
                    result={result} 
                    lang={lang} 
                    chartConfig={currentLevel.chartConfig}
                 />
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default App;
