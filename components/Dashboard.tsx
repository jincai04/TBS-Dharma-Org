import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend } from 'recharts';
import { TrackerEntry, Pillar } from '../types';
import { Leaf, BookOpen, Sun, Briefcase } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface DashboardProps {
  entries: TrackerEntry[];
}

const COLORS = ['#10B981', '#3B82F6', '#F59E0B', '#6366F1'];

const Dashboard: React.FC<DashboardProps> = ({ entries }) => {
  const { t } = useLanguage();
  
  const stats = useMemo(() => {
    const counts = {
      [Pillar.HEALTH]: 0,
      [Pillar.GROWTH]: 0,
      [Pillar.SPIRITUAL]: 0,
      [Pillar.CAREER]: 0,
    };
    
    entries.forEach(e => {
      if (counts[e.pillar] !== undefined) {
        counts[e.pillar] += e.duration;
      }
    });

    return Object.keys(counts).map((key) => ({
      name: t.pillars[key as Pillar] || key, // Translate the pillar name for display
      originalKey: key as Pillar,
      value: counts[key as Pillar],
    }));
  }, [entries, t]);

  const recentActivity = entries.slice(0, 5);

  const getIcon = (pillarKey: Pillar) => {
    switch (pillarKey) {
      case Pillar.HEALTH: return <Leaf className="w-5 h-5 text-emerald-500" />;
      case Pillar.GROWTH: return <BookOpen className="w-5 h-5 text-blue-500" />;
      case Pillar.SPIRITUAL: return <Sun className="w-5 h-5 text-amber-500" />;
      case Pillar.CAREER: return <Briefcase className="w-5 h-5 text-indigo-500" />;
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div key={stat.name} className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex flex-col justify-between">
            <div className="flex items-center space-x-2 mb-2">
              {getIcon(stat.originalKey)}
              <h3 className="font-semibold text-slate-700 text-sm">{stat.name}</h3>
            </div>
            <p className="text-2xl font-bold text-slate-900">{stat.value} <span className="text-xs font-normal text-slate-500">{t.dashboard.mins}</span></p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">{t.dashboard.balanceOverview}</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={stats}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  fill="#8884d8"
                  paddingAngle={5}
                  dataKey="value"
                >
                  {stats.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">{t.dashboard.recentLogs}</h3>
          <div className="space-y-3">
            {recentActivity.length === 0 ? (
              <p className="text-slate-400 text-sm">{t.dashboard.noActivities}</p>
            ) : (
              recentActivity.map((entry) => (
                <div key={entry.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-white rounded-full shadow-sm">
                      {getIcon(entry.pillar)}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-800">{entry.activity}</p>
                      <p className="text-xs text-slate-500">{new Date(entry.date).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-slate-600">{entry.duration}m</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;