import React from 'react';
import { LayoutDashboard, Target, CalendarDays, Book, ClipboardList, Menu, X, Sparkles, Globe } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface LayoutProps {
  children: React.ReactNode;
  activePage: string;
  onNavigate: (page: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activePage, onNavigate }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const { t, language, setLanguage } = useLanguage();

  const navItems = [
    { id: 'dashboard', label: t.nav.dashboard, icon: LayoutDashboard },
    { id: 'trackers', label: t.nav.trackers, icon: Target },
    { id: 'events', label: t.nav.events, icon: CalendarDays },
    { id: 'journal', label: t.nav.journal, icon: Book },
    { id: 'reflection', label: t.nav.reflection, icon: ClipboardList },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 text-slate-100 transform transition-transform duration-200 ease-in-out ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 md:static`}>
        <div className="p-6 border-b border-slate-800 flex justify-between items-center">
          <div className="flex items-center space-x-2">
             <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">TBS</span>
             </div>
             <h1 className="text-lg font-bold tracking-tight">{t.shortTitle}</h1>
          </div>
          <button onClick={() => setIsMobileMenuOpen(false)} className="md:hidden">
            <X className="w-6 h-6" />
          </button>
        </div>

        <nav className="p-4 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                  activePage === item.id
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/20'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="absolute bottom-0 w-full p-4 space-y-4">
           {/* Language Toggle */}
           <div className="bg-slate-800 rounded-lg p-2 flex items-center justify-between">
              <div className="flex items-center text-slate-400 text-sm">
                 <Globe className="w-4 h-4 mr-2" />
                 {language === 'en' ? 'Language' : '語言'}
              </div>
              <div className="flex bg-slate-700 rounded p-0.5">
                 <button 
                   onClick={() => setLanguage('en')}
                   className={`px-2 py-0.5 text-xs rounded transition-colors ${language === 'en' ? 'bg-slate-500 text-white' : 'text-slate-400 hover:text-slate-200'}`}
                 >
                   EN
                 </button>
                 <button 
                   onClick={() => setLanguage('zh')}
                   className={`px-2 py-0.5 text-xs rounded transition-colors ${language === 'zh' ? 'bg-slate-500 text-white' : 'text-slate-400 hover:text-slate-200'}`}
                 >
                   中文
                 </button>
              </div>
           </div>

           <div className="bg-slate-800 rounded-xl p-4 flex items-center space-x-3">
              <div className="p-2 bg-slate-700 rounded-full">
                <Sparkles className="w-4 h-4 text-amber-400" />
              </div>
              <div className="text-xs text-slate-400">
                <p className="font-semibold text-slate-200">Life Balance</p>
                <p>Architect AI Ready</p>
              </div>
           </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Header (Mobile only mainly) */}
        <header className="bg-white border-b border-slate-200 p-4 md:hidden flex justify-between items-center sticky top-0 z-40">
           <div className="font-bold text-slate-800">{t.appTitle}</div>
           <button onClick={() => setIsMobileMenuOpen(true)}>
             <Menu className="w-6 h-6 text-slate-600" />
           </button>
        </header>

        <main className="flex-1 overflow-y-auto p-4 md:p-8">
           {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;