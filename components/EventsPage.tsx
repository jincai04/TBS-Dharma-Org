import React from 'react';
import { Calendar, ExternalLink, MapPin } from 'lucide-react';
import { EventItem } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface EventsPageProps {
  events: EventItem[];
}

const EventsPage: React.FC<EventsPageProps> = ({ events }) => {
  const { t } = useLanguage();
  
  const handleCalendarSync = (event: EventItem) => {
    const startDate = new Date(event.date);
    const endDate = new Date(startDate.getTime() + 60 * 60 * 1000); // +1 hour
    
    const formatDate = (date: Date) => date.toISOString().replace(/-|:|\.\d\d\d/g, "");

    const url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(event.title)}&dates=${formatDate(startDate)}/${formatDate(endDate)}&details=${encodeURIComponent("TBSN Event")}&location=${encodeURIComponent(event.venue)}`;
    
    window.open(url, '_blank');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between bg-gradient-to-r from-amber-600 to-orange-600 text-white p-6 rounded-xl shadow-md">
        <div>
          <h2 className="text-2xl font-bold mb-2">{t.events.title}</h2>
          <p className="text-amber-100">{t.events.subtitle}</p>
        </div>
        <a 
          href="https://en.tbsn.org" 
          target="_blank" 
          rel="noreferrer"
          className="mt-4 md:mt-0 flex items-center bg-white text-amber-600 px-4 py-2 rounded-lg font-semibold hover:bg-amber-50 transition-colors w-fit"
        >
          {t.events.visitTBSN} <ExternalLink className="w-4 h-4 ml-2" />
        </a>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 text-slate-600 text-sm uppercase tracking-wider">
                <th className="p-4 font-semibold">{t.events.headers.date}</th>
                <th className="p-4 font-semibold">{t.events.headers.event}</th>
                <th className="p-4 font-semibold">{t.events.headers.venue}</th>
                <th className="p-4 font-semibold">{t.events.headers.action}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {events.map((event) => (
                <tr key={event.id} className="hover:bg-slate-50 transition-colors">
                  <td className="p-4 whitespace-nowrap text-slate-700 font-medium">
                    {new Date(event.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                    <div className="text-xs text-slate-500">{new Date(event.date).toLocaleTimeString(undefined, {hour: '2-digit', minute:'2-digit'})}</div>
                  </td>
                  <td className="p-4 text-slate-800 font-semibold">{event.title}</td>
                  <td className="p-4 text-slate-600">
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-1.5 text-slate-400" />
                      {event.venue}
                    </div>
                  </td>
                  <td className="p-4">
                    <button
                      onClick={() => handleCalendarSync(event)}
                      className="flex items-center text-sm text-blue-600 hover:text-blue-800 font-medium bg-blue-50 px-3 py-1.5 rounded-lg border border-blue-100 hover:border-blue-200 transition-all"
                    >
                      <Calendar className="w-4 h-4 mr-1.5" />
                      {t.events.syncCalendar}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default EventsPage;