import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import Trackers from './components/Trackers';
import EventsPage from './components/EventsPage';
import Journal from './components/Journal';
import Reflection from './components/Reflection';
import { TrackerEntry, JournalEntry, WeeklyReflection, EventItem, Pillar } from './types';
import { Sparkles, Loader2 } from 'lucide-react';
import { getAIInsight } from './services/geminiService';
import { useLanguage } from './contexts/LanguageContext';

// Mock Data
const MOCK_EVENTS: EventItem[] = [
  { id: '1', date: new Date().toISOString(), title: 'Kalachakra Homa', venue: 'Rainbow Temple / YouTube Stream', link: 'https://youtube.com' },
  { id: '2', date: new Date(Date.now() + 86400000 * 5).toISOString(), title: 'New Year Wealth God Token', venue: 'Online Registration', link: 'https://en.tbsn.org' },
  { id: '3', date: new Date(Date.now() + 86400000 * 10).toISOString(), title: 'Grand Master Lu Dharma Talk', venue: 'Seattle Lei Tsang Temple', link: 'https://en.tbsn.org' },
];

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const { t, language } = useLanguage();
  
  // App State
  const [trackerEntries, setTrackerEntries] = useState<TrackerEntry[]>([]);
  const [journalEntries, setJournalEntries] = useState<JournalEntry[]>([]);
  const [reflections, setReflections] = useState<WeeklyReflection[]>([]);
  
  // AI State
  const [showAI, setShowAI] = useState(false);
  const [aiResponse, setAiResponse] = useState('');
  const [aiLoading, setAiLoading] = useState(false);

  const handleAddTrackerEntry = (entry: TrackerEntry) => {
    setTrackerEntries(prev => [entry, ...prev]);
  };

  const handleAddJournalEntry = (entry: JournalEntry) => {
    setJournalEntries(prev => [entry, ...prev]);
  };

  const handleSaveReflection = (reflection: WeeklyReflection) => {
    setReflections(prev => [reflection, ...prev]);
  };

  const askArchitect = async () => {
    setAiLoading(true);
    setShowAI(true);
    
    // Construct context
    const context = `
      Current Page: ${currentPage}.
      Recent Activities: ${trackerEntries.slice(0, 5).map(e => e.activity).join(', ')}.
      Latest Reflection Score: ${reflections[0]?.score || 'N/A'}.
    `;
    
    const data = currentPage === 'journal' ? journalEntries.slice(0, 3) : trackerEntries.slice(0, 5);
    
    // Pass current language to AI service
    const insight = await getAIInsight(context, data, language);
    setAiResponse(insight);
    setAiLoading(false);
  };

  const renderContent = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard entries={trackerEntries} />;
      case 'trackers':
        return <Trackers onAddEntry={handleAddTrackerEntry} entries={trackerEntries} />;
      case 'events':
        return <EventsPage events={MOCK_EVENTS} />;
      case 'journal':
        return <Journal entries={journalEntries} onAddEntry={handleAddJournalEntry} />;
      case 'reflection':
        return <Reflection onSave={handleSaveReflection} />;
      default:
        return <Dashboard entries={trackerEntries} />;
    }
  };

  // Helper to get display title for current page
  const getPageTitle = (pageId: string) => {
     switch(pageId) {
        case 'dashboard': return t.nav.dashboard;
        case 'trackers': return t.nav.trackers;
        case 'events': return t.nav.events;
        case 'journal': return t.nav.journal;
        case 'reflection': return t.nav.reflection;
        default: return pageId;
     }
  };

  return (
    <Layout activePage={currentPage} onNavigate={setCurrentPage}>
      <div className="relative">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-slate-800 capitalize">
            {getPageTitle(currentPage)}
          </h1>
          <button
            onClick={askArchitect}
            className="flex items-center space-x-2 bg-gradient-to-r from-violet-600 to-indigo-600 text-white px-4 py-2 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105"
          >
            <Sparkles className="w-4 h-4" />
            <span className="font-medium text-sm">{t.ai.button}</span>
          </button>
        </div>

        {/* AI Insight Overlay/Modal */}
        {showAI && (
          <div className="mb-6 bg-violet-50 border border-violet-100 p-6 rounded-xl relative animate-fade-in shadow-inner">
             <button 
               onClick={() => setShowAI(false)}
               className="absolute top-2 right-2 text-violet-400 hover:text-violet-600"
             >
               ×
             </button>
             <div className="flex items-start space-x-4">
               <div className="p-3 bg-violet-100 rounded-full shrink-0">
                  <Sparkles className="w-6 h-6 text-violet-600" />
               </div>
               <div className="flex-1">
                 <h3 className="font-bold text-violet-900 mb-2">{t.ai.title}</h3>
                 {aiLoading ? (
                   <div className="flex items-center text-violet-600">
                     <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                     {t.ai.loading}
                   </div>
                 ) : (
                   <p className="text-violet-800 leading-relaxed italic">
                     "{aiResponse}"
                   </p>
                 )}
               </div>
             </div>
          </div>
        )}

        {renderContent()}
      </div>
    </Layout>
  );
};

export default App;