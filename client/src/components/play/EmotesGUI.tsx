import { useState } from 'react';
import { emotes } from '@/lib/emotes/emoteDefinitions';
import { useEmote } from '@/lib/stores/useEmote';
import { Smile } from 'lucide-react';

export function EmotesGUI() {
  const [isOpen, setIsOpen] = useState(false);
  const { activeEmote, startEmote } = useEmote();

  const handleEmoteClick = (emoteId: string) => {
    const emote = emotes.find(e => e.id === emoteId);
    if (emote) {
      startEmote(emoteId, emote.duration);
      
      // Auto-close menu after emote is played
      setTimeout(() => {
        setIsOpen(false);
      }, emote.duration * 1000 + 200);
    }
  };

  return (
    <div className="fixed bottom-24 sm:bottom-20 right-2 sm:right-4 z-50 lg:bottom-8">
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full transition-all pointer-events-auto ${
          activeEmote
            ? 'bg-purple-500 shadow-lg shadow-purple-500/50'
            : 'bg-purple-600 hover:bg-purple-500'
        }`}
        title="Emotes"
      >
        <Smile className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-white" />
      </button>

      {/* Emotes Menu */}
      {isOpen && (
        <div className="absolute bottom-14 sm:bottom-16 right-0 bg-slate-800 rounded-lg shadow-lg p-1.5 sm:p-2 md:p-3 w-40 sm:w-48 md:w-56 max-h-60 sm:max-h-64 overflow-y-auto border border-slate-700 pointer-events-auto">
          <h3 className="text-xs sm:text-sm font-bold text-white mb-2 px-2">Emotes</h3>
          <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
            {emotes.map((emote) => (
              <button
                key={emote.id}
                onClick={() => handleEmoteClick(emote.id)}
                disabled={activeEmote === emote.id}
                className={`p-1.5 sm:p-2 md:p-3 rounded text-left text-xs sm:text-sm transition-all ${
                  activeEmote === emote.id
                    ? 'bg-purple-500 text-white'
                    : 'bg-slate-700 text-slate-100 hover:bg-slate-600'
                } disabled:opacity-75`}
              >
                <div className="font-semibold truncate">{emote.name}</div>
                <div className="text-xs opacity-75 truncate">{emote.description}</div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
