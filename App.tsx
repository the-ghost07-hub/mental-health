
import React, { useState, useEffect } from 'react';
import MoodTracker from './components/MoodTracker';
import BreathingExercise from './components/BreathingExercise';
import ChatInterface from './components/ChatInterface';
import { Mood, MoodLog } from './types';
import { RESOURCES } from './constants';

const App: React.FC = () => {
  const [moodLogs, setMoodLogs] = useState<MoodLog[]>([]);
  const [activeTab, setActiveTab] = useState<'home' | 'chat' | 'resources'>('home');

  useEffect(() => {
    // Initial demo logs
    const mockLogs: MoodLog[] = [
      { date: new Date(Date.now() - 4 * 86400000).toISOString(), mood: 'Okay' },
      { date: new Date(Date.now() - 3 * 86400000).toISOString(), mood: 'Good' },
      { date: new Date(Date.now() - 2 * 86400000).toISOString(), mood: 'Down' },
      { date: new Date(Date.now() - 1 * 86400000).toISOString(), mood: 'Great' },
    ];
    setMoodLogs(mockLogs);
  }, []);

  const handleLogMood = (mood: Mood) => {
    const newLog: MoodLog = {
      date: new Date().toISOString(),
      mood
    };
    setMoodLogs([...moodLogs, newLog]);
  };

  return (
    <div className="min-h-screen pb-24 lg:pb-0 lg:flex">
      {/* Sidebar - Desktop Only */}
      <aside className="hidden lg:flex flex-col w-64 bg-white border-r border-slate-100 p-6 fixed h-full">
        <div className="flex items-center gap-3 mb-10">
          <div className="bg-indigo-600 text-white p-2 rounded-xl">
            <i className="fa-solid fa-leaf text-lg"></i>
          </div>
          <h1 className="text-xl font-bold text-slate-800">ZenCampus</h1>
        </div>

        <nav className="space-y-2 flex-1">
          <button 
            onClick={() => setActiveTab('home')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all ${activeTab === 'home' ? 'bg-indigo-50 text-indigo-600 font-semibold' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            <i className="fa-solid fa-house"></i> Dashboard
          </button>
          <button 
            onClick={() => setActiveTab('chat')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all ${activeTab === 'chat' ? 'bg-indigo-50 text-indigo-600 font-semibold' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            <i className="fa-solid fa-comment-dots"></i> ZenBot AI
          </button>
          <button 
            onClick={() => setActiveTab('resources')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all ${activeTab === 'resources' ? 'bg-indigo-50 text-indigo-600 font-semibold' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            <i className="fa-solid fa-book-open"></i> Resources
          </button>
        </nav>

        <div className="mt-auto pt-6 border-t border-slate-50">
          <div className="bg-orange-50 p-4 rounded-2xl">
            <p className="text-xs text-orange-800 font-semibold mb-1">In an emergency?</p>
            <a href="tel:988" className="text-sm text-orange-600 font-bold flex items-center gap-1 hover:underline">
              Call 988 (Crisis Line) <i className="fa-solid fa-phone text-[10px]"></i>
            </a>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 lg:ml-64 p-4 md:p-8 lg:p-12 max-w-6xl mx-auto w-full">
        {/* Mobile Header */}
        <div className="lg:hidden flex justify-between items-center mb-6">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 text-white p-2 rounded-lg">
              <i className="fa-solid fa-leaf text-sm"></i>
            </div>
            <h1 className="text-lg font-bold text-slate-800">ZenCampus</h1>
          </div>
          <div className="w-8 h-8 rounded-full bg-slate-200 border-2 border-white shadow-sm" />
        </div>

        {activeTab === 'home' && (
          <div className="space-y-8 animate-fade-in">
            <header>
              <h2 className="text-3xl font-bold text-slate-900">Welcome back, Alex</h2>
              <p className="text-slate-500 mt-1">"The best time for new beginnings is now."</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <MoodTracker logs={moodLogs} onLogMood={handleLogMood} />
              <BreathingExercise />
            </div>

            <section>
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold text-slate-800">Recent Resources</h3>
                <button onClick={() => setActiveTab('resources')} className="text-sm font-semibold text-indigo-600 hover:text-indigo-700">View All</button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {RESOURCES.slice(0, 4).map(res => (
                  <div key={res.id} className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow group">
                    <span className={`inline-block px-2 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider mb-3 ${
                      res.category === 'Article' ? 'bg-blue-50 text-blue-600' :
                      res.category === 'Hotline' ? 'bg-red-50 text-red-600' : 'bg-emerald-50 text-emerald-600'
                    }`}>
                      {res.category}
                    </span>
                    <h4 className="font-bold text-slate-800 mb-2 group-hover:text-indigo-600 transition-colors">{res.title}</h4>
                    <p className="text-xs text-slate-500 line-clamp-2 mb-4">{res.description}</p>
                    <a href={res.link} className="text-xs font-bold text-indigo-600 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      Explore <i className="fa-solid fa-arrow-right text-[10px]"></i>
                    </a>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {activeTab === 'chat' && (
          <div className="max-w-3xl mx-auto animate-fade-in">
            <header className="mb-6">
              <h2 className="text-3xl font-bold text-slate-900">ZenBot AI</h2>
              <p className="text-slate-500 mt-1">Safe space. No judgment. Just someone who listens.</p>
            </header>
            <ChatInterface />
          </div>
        )}

        {activeTab === 'resources' && (
          <div className="space-y-8 animate-fade-in">
             <header>
              <h2 className="text-3xl font-bold text-slate-900">Student Resource Hub</h2>
              <p className="text-slate-500 mt-1">A curated collection of tools and support networks.</p>
            </header>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {RESOURCES.map(res => (
                <div key={res.id} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col">
                  <div className="flex justify-between items-start mb-4">
                     <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                      res.category === 'Article' ? 'bg-blue-50 text-blue-600' :
                      res.category === 'Hotline' ? 'bg-red-50 text-red-600' : 'bg-emerald-50 text-emerald-600'
                    }`}>
                      {res.category}
                    </span>
                    <i className="fa-regular fa-bookmark text-slate-300 hover:text-indigo-400 cursor-pointer"></i>
                  </div>
                  <h4 className="text-lg font-bold text-slate-800 mb-2">{res.title}</h4>
                  <p className="text-sm text-slate-500 mb-6 flex-1">{res.description}</p>
                  <a href={res.link} className="w-full bg-slate-50 text-slate-700 py-3 rounded-2xl text-sm font-bold text-center hover:bg-slate-100 transition-colors">
                    Access {res.category === 'Hotline' ? 'Now' : 'Content'}
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Bottom Nav - Mobile Only */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 px-6 py-3 flex justify-between items-center z-50">
        <button 
          onClick={() => setActiveTab('home')}
          className={`flex flex-col items-center gap-1 ${activeTab === 'home' ? 'text-indigo-600' : 'text-slate-400'}`}
        >
          <i className="fa-solid fa-house text-xl"></i>
          <span className="text-[10px] font-medium">Home</span>
        </button>
        <button 
          onClick={() => setActiveTab('chat')}
          className={`flex flex-col items-center gap-1 ${activeTab === 'chat' ? 'text-indigo-600' : 'text-slate-400'}`}
        >
          <i className="fa-solid fa-comment-dots text-xl"></i>
          <span className="text-[10px] font-medium">ZenBot</span>
        </button>
        <button 
          onClick={() => setActiveTab('resources')}
          className={`flex flex-col items-center gap-1 ${activeTab === 'resources' ? 'text-indigo-600' : 'text-slate-400'}`}
        >
          <i className="fa-solid fa-book-open text-xl"></i>
          <span className="text-[10px] font-medium">Resources</span>
        </button>
      </nav>
    </div>
  );
};

export default App;
