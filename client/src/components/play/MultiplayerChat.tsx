import { useRef, useEffect, useState } from 'react';
import { Send, X } from 'lucide-react';
import { useMultiplayer } from '@/lib/stores/useMultiplayer';
import { filterChatMessage, isValidChatMessage } from '@/lib/chatFilter';

export function MultiplayerChat() {
  const { chatMessages, sendChat, isMultiplayer } = useMultiplayer();
  const [input, setInput] = useState('');
  const [isOpen, setIsOpen] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidChatMessage(input)) return;

    const filtered = filterChatMessage(input);
    sendChat(filtered);
    setInput('');
  };

  if (!isMultiplayer) return null;

  return (
    <>
      {isOpen ? (
        <div className="fixed bottom-4 right-4 w-80 h-96 bg-slate-900/95 rounded-lg shadow-xl border border-slate-700 flex flex-col z-40">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-3 rounded-t-lg flex items-center justify-between">
            <h3 className="text-white font-bold">Multiplayer Chat</h3>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white hover:bg-white/20 p-1 rounded transition"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {chatMessages.map(msg => (
              <div key={msg.id} className="text-sm">
                <p className="text-blue-400 font-semibold">{msg.playerName}:</p>
                <p className="text-slate-100 break-words">{msg.message}</p>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <form onSubmit={handleSendChat} className="border-t border-slate-700 p-3 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Type message..."
              className="flex-1 bg-slate-800 text-white px-3 py-2 rounded text-sm border border-slate-600 focus:border-blue-500 outline-none"
              maxLength={500}
            />
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded transition"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-4 right-4 z-40 w-12 h-12 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg flex items-center justify-center transition-all duration-200 hover:scale-110"
          title="Open Chat"
        >
          💬
        </button>
      )}
    </>
  );
}
