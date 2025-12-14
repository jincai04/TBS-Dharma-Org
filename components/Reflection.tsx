import React, { useState } from 'react';
import { WeeklyReflection, Pillar } from '../types';
import { CheckCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface ReflectionProps {
  onSave: (reflection: WeeklyReflection) => void;
}

const Reflection: React.FC<ReflectionProps> = ({ onSave }) => {
  const { t } = useLanguage();
  const [bestPillar, setBestPillar] = useState<Pillar>(Pillar.HEALTH);
  const [attentionPillar, setAttentionPillar] = useState<Pillar>(Pillar.CAREER);
  const [changes, setChanges] = useState(['', '', '']);
  const [score, setScore] = useState(5);
  const [submitted, setSubmitted] = useState(false);

  const handlePillarChange = (setter: React.Dispatch<React.SetStateAction<Pillar>>, value: string) => {
    setter(value as Pillar);
  };

  const handleChangeText = (index: number, value: string) => {
    const newChanges = [...changes];
    newChanges[index] = value;
    setChanges(newChanges);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      id: Date.now().toString(),
      weekStartDate: new Date().toISOString(),
      bestPillar,
      needsAttentionPillar: attentionPillar,
      actionableChanges: changes,
      score,
    });
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center p-12 bg-white rounded-xl shadow-sm border border-slate-100 text-center animate-fade-in">
        <CheckCircle className="w-16 h-16 text-emerald-500 mb-4" />
        <h2 className="text-2xl font-bold text-slate-800">{t.reflection.savedTitle}</h2>
        <p className="text-slate-600 mt-2">{t.reflection.savedMessage}</p>
        <button 
          onClick={() => setSubmitted(false)}
          className="mt-6 text-emerald-600 font-medium hover:text-emerald-700 underline"
        >
          {t.reflection.submitAnother}
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow-sm border border-slate-100">
      <h2 className="text-2xl font-bold text-slate-800 mb-6">{t.reflection.title}</h2>
      
      <form onSubmit={handleSubmit} className="space-y-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              {t.reflection.bestPillar}
            </label>
            <select
              value={bestPillar}
              onChange={(e) => handlePillarChange(setBestPillar, e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {Object.values(Pillar).map(p => <option key={p} value={p}>{t.pillars[p] || p}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              {t.reflection.attentionPillar}
            </label>
            <select
              value={attentionPillar}
              onChange={(e) => handlePillarChange(setAttentionPillar, e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {Object.values(Pillar).map(p => <option key={p} value={p}>{t.pillars[p] || p}</option>)}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-3">
            {t.reflection.actionableChanges}
          </label>
          <div className="space-y-3">
            {changes.map((change, idx) => (
              <div key={idx} className="flex items-center">
                <span className="text-slate-400 font-bold mr-3">{idx + 1}.</span>
                <input
                  type="text"
                  value={change}
                  onChange={(e) => handleChangeText(idx, e.target.value)}
                  placeholder={t.reflection.placeholders.change}
                  required
                  className="flex-1 px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            {t.reflection.score} <span className="text-indigo-600 font-bold text-lg ml-2">{score}</span>
          </label>
          <input
            type="range"
            min="1"
            max="10"
            value={score}
            onChange={(e) => setScore(Number(e.target.value))}
            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
          />
          <div className="flex justify-between text-xs text-slate-400 mt-1">
            <span>{t.reflection.needsImprovement}</span>
            <span>{t.reflection.balanced}</span>
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg shadow-md transition-all transform hover:-translate-y-0.5"
        >
          {t.reflection.save}
        </button>
      </form>
    </div>
  );
};

export default Reflection;