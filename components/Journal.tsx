import React, { useState, useRef } from 'react';
import { Camera, MapPin, Save, Image as ImageIcon, Loader2 } from 'lucide-react';
import { JournalEntry } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface JournalProps {
  entries: JournalEntry[];
  onAddEntry: (entry: JournalEntry) => void;
}

const Journal: React.FC<JournalProps> = ({ entries, onAddEntry }) => {
  const { t } = useLanguage();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [location, setLocation] = useState<{lat: number, lng: number} | null>(null);
  const [isLocating, setIsLocating] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser.");
      return;
    }
    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
        setIsLocating(false);
      },
      (error) => {
        console.error(error);
        alert("Unable to retrieve your location.");
        setIsLocating(false);
      }
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newEntry: JournalEntry = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      title,
      content,
      imageUrl: imagePreview || undefined,
      location: location || undefined,
    };
    onAddEntry(newEntry);
    
    // Reset form
    setTitle('');
    setContent('');
    setImagePreview(null);
    setLocation(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full">
      {/* Compose */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col h-full">
        <h2 className="text-xl font-bold text-slate-800 mb-6">{t.journal.title}</h2>
        <form onSubmit={handleSubmit} className="flex flex-col flex-1 space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">{t.journal.titleFocus}</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={t.journal.placeholders.title}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
              required
            />
          </div>
          
          <div className="flex-1">
            <label className="block text-sm font-medium text-slate-700 mb-1">{t.journal.entryLabel}</label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full h-full min-h-[200px] px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
              placeholder={t.journal.placeholders.content}
              required
            ></textarea>
          </div>

          {/* Integration Tools */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <input
              type="file"
              accept="image/*"
              className="hidden"
              ref={fileInputRef}
              onChange={handleImageUpload}
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-sm font-medium transition-colors"
            >
              <Camera className="w-4 h-4 mr-2" />
              {t.journal.capture}
            </button>

            <button
              type="button"
              onClick={handleGetLocation}
              disabled={isLocating}
              className="flex items-center px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
            >
              {isLocating ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <MapPin className="w-4 h-4 mr-2" />}
              {location ? t.journal.locationTagged : t.journal.geoTag}
            </button>
          </div>

          {/* Previews */}
          {(imagePreview || location) && (
            <div className="flex items-center gap-4 p-3 bg-slate-50 rounded-lg border border-slate-100">
               {imagePreview && (
                 <div className="relative w-16 h-16 rounded overflow-hidden border border-slate-200">
                   <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                 </div>
               )}
               {location && (
                 <div className="text-xs text-slate-500">
                   <p className="font-semibold text-slate-700">{t.journal.locationTagged}</p>
                   <p>Lat: {location.lat.toFixed(4)}</p>
                   <p>Lng: {location.lng.toFixed(4)}</p>
                 </div>
               )}
            </div>
          )}

          <button
            type="submit"
            className="w-full flex items-center justify-center py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-semibold transition-colors shadow-sm mt-4"
          >
            <Save className="w-4 h-4 mr-2" />
            {t.journal.save}
          </button>
        </form>
      </div>

      {/* History */}
      <div className="space-y-4 overflow-y-auto max-h-[800px] pr-2">
        <h3 className="text-lg font-semibold text-slate-700 sticky top-0 bg-[#f8fafc] pb-2 z-10">{t.journal.recentEntries}</h3>
        {entries.length === 0 ? (
          <div className="text-center p-10 bg-white rounded-xl border border-dashed border-slate-300">
            <p className="text-slate-400">{t.journal.empty}</p>
          </div>
        ) : (
          entries.map(entry => (
            <div key={entry.id} className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-bold text-slate-800 text-lg">{entry.title}</h4>
                <span className="text-xs text-slate-500 whitespace-nowrap">{new Date(entry.date).toLocaleDateString()}</span>
              </div>
              <p className="text-slate-600 mb-4 whitespace-pre-wrap">{entry.content}</p>
              
              <div className="flex items-center gap-4 mt-2">
                {entry.imageUrl && (
                  <div className="relative group cursor-pointer">
                    <img src={entry.imageUrl} alt="Attachment" className="w-20 h-20 object-cover rounded-lg border border-slate-200" />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors rounded-lg"></div>
                  </div>
                )}
                {entry.location && (
                  <div className="flex items-center text-xs text-slate-400 bg-slate-50 px-2 py-1 rounded-full">
                    <MapPin className="w-3 h-3 mr-1" />
                    {entry.location.lat.toFixed(2)}, {entry.location.lng.toFixed(2)}
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Journal;