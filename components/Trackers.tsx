import React, { useState } from 'react';
import { Pillar, TrackerEntry } from '../types';
import { Plus, Timer, Star } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface TrackersProps {
  onAddEntry: (entry: TrackerEntry) => void;
  entries: TrackerEntry[];
}

const Trackers: React.FC<TrackersProps> = ({ onAddEntry, entries }) => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'spiritual' | 'growth'>('spiritual');
  
  // Form State
  const [activity, setActivity] = useState('');
  const [duration, setDuration] = useState(30);
  const [focusLevel, setFocusLevel] = useState(3);
  const [notes, setNotes] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newEntry: TrackerEntry = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      pillar: activeTab === 'spiritual' ? Pillar.SPIRITUAL : Pillar.GROWTH,
      activity,
      duration,
      focusLevel: activeTab === 'spiritual' ? focusLevel : undefined,
      valueTakeaway: activeTab === 'growth' ? notes : undefined,
      notes: activeTab === 'spiritual' ? notes : undefined,
    };
    onAddEntry(newEntry);
    setActivity('');
    setNotes('');
    setDuration(30);
    setFocusLevel(3);
  };

  const filteredEntries = entries.filter(e => 
    activeTab === 'spiritual' ? e.pillar === Pillar.SPIRITUAL : e.pillar === Pillar.GROWTH
  );

  return (
    <div className="space-y-6">
      <div className="flex space-x-1 bg-slate-100 p-1 rounded-lg w-fit">
        <button
          onClick={() => setActiveTab('spiritual')}
          className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${
            activeTab === 'spiritual' ? 'bg-white text-amber-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          {t.trackers.spiritualTab}
        </button>
        <button
          onClick={() => setActiveTab('growth')}
          className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${
            activeTab === 'growth' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          {t.trackers.growthTab}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Entry Form */}
        <div className="lg:col-span-1 bg-white p-6 rounded-xl shadow-sm border border-slate-100 h-fit">
          <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center">
            <Plus className="w-5 h-5 mr-2" />
            {activeTab === 'spiritual' ? t.trackers.logPractice : t.trackers.logActivity}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                {activeTab === 'spiritual' ? t.trackers.practiceType : t.trackers.activity}
              </label>
              <input
                type="text"
                required
                value={activity}
                onChange={(e) => setActivity(e.target.value)}
                placeholder={activeTab === 'spiritual' ? t.trackers.placeholders.practice : t.trackers.placeholders.activity}
                className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                {t.trackers.duration}
              </label>
              <div className="flex items-center space-x-2">
                <Timer className="w-4 h-4 text-slate-400" />
                <input
                  type="number"
                  min="1"
                  value={duration}
                  onChange={(e) => setDuration(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>
            </div>

            {activeTab === 'spiritual' && (
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  {t.trackers.focusLevel}
                </label>
                <div className="flex space-x-2">
                  {[1, 2, 3, 4, 5].map((level) => (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setFocusLevel(level)}
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                        focusLevel === level
                          ? 'bg-amber-500 text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                {activeTab === 'spiritual' ? t.trackers.reflectionInsights : t.trackers.valueTakeaway}
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
                className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
                placeholder={t.trackers.placeholders.notes}
              ></textarea>
            </div>

            <button
              type="submit"
              className={`w-full py-2 px-4 rounded-md text-white font-medium shadow-sm transition-colors ${
                activeTab === 'spiritual' ? 'bg-amber-600 hover:bg-amber-700' : 'bg-blue-600 hover:bg-blue-700'
              }`}
            >
              {t.trackers.addEntry}
            </button>
          </form>
        </div>

        {/* List */}
        <div className="lg:col-span-2 space-y-4">
           <h3 className="text-lg font-semibold text-slate-800">{t.dashboard.recentLogs}</h3>
           <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
             {filteredEntries.length === 0 ? (
               <div className="p-8 text-center text-slate-500">
                 {t.trackers.noEntries}
               </div>
             ) : (
               <div className="divide-y divide-slate-100">
                 {filteredEntries.map((entry) => (
                   <div key={entry.id} className="p-4 hover:bg-slate-50 transition-colors">
                     <div className="flex justify-between items-start mb-2">
                       <div>
                         <h4 className="font-medium text-slate-900">{entry.activity}</h4>
                         <p className="text-xs text-slate-500">{new Date(entry.date).toLocaleString()}</p>
                       </div>
                       <div className="flex items-center space-x-3">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800">
                            {entry.duration} {t.dashboard.mins}
                          </span>
                          {entry.focusLevel && (
                             <span className="flex items-center text-xs font-medium text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">
                               <Star className="w-3 h-3 mr-1 fill-current" /> {entry.focusLevel}
                             </span>
                          )}
                       </div>
                     </div>
                     {(entry.notes || entry.valueTakeaway) && (
                       <p className="text-sm text-slate-600 bg-slate-50 p-2 rounded border border-slate-100">
                         {entry.notes || entry.valueTakeaway}
                       </p>
                     )}
                   </div>
                 ))}
               </div>
             )}
           </div>
        </div>
      </div>
    </div>
  );
};

export default Trackers;