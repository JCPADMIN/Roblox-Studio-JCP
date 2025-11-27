import { useState, useRef, useEffect } from 'react';
import { Send, Code, Lightbulb, Bug, X, Loader, Sparkles, Wand2 } from 'lucide-react';
import { useStudio } from '@/lib/stores/useStudio';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

export function AIAssistant() {
  const { selectedObjectId, objects, updateObject, addObject, addPropGroup, updateWorldSettings } = useStudio();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const selectedObject = objects.find(o => o.id === selectedObjectId);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const executeAICommand = (response: any) => {
    try {
      // Safely execute AI commands with validation
      if (response.commands && Array.isArray(response.commands)) {
        response.commands.forEach((cmd: any) => {
          try {
            switch(cmd.type) {
              case 'addObject':
                // Validate object data before adding
                if (cmd.objectType && cmd.position && cmd.position.length === 3) {
                  const newPos: [number, number, number] = [
                    Number(cmd.position[0]) || 0,
                    Number(cmd.position[1]) || 0,
                    Number(cmd.position[2]) || 0
                  ];
                  addObject(cmd.objectType, newPos);
                }
                break;
              case 'updateObject':
                if (selectedObject && cmd.updates) {
                  // Validate updates
                  const safeUpdates: any = {};
                  if (cmd.updates.color && typeof cmd.updates.color === 'string') {
                    safeUpdates.color = cmd.updates.color;
                  }
                  if (cmd.updates.name && typeof cmd.updates.name === 'string') {
                    safeUpdates.name = cmd.updates.name;
                  }
                  if (Object.keys(safeUpdates).length > 0) {
                    updateObject(selectedObject.id, safeUpdates);
                  }
                }
                break;
              case 'updateLighting':
                if (cmd.settings && typeof cmd.settings === 'object') {
                  updateWorldSettings(cmd.settings);
                }
                break;
            }
          } catch (error) {
            console.error('Error executing AI command:', cmd.type, error);
          }
        });
      }
      
      // Apply script if generated and object is selected
      if (response.code && selectedObject) {
        const applyCode = confirm(`Generated Lua code. Apply to "${selectedObject.name}"?\n\n${response.code.substring(0, 100)}...`);
        if (applyCode) {
          updateObject(selectedObject.id, { script: response.code });
        }
      }
    } catch (error) {
      console.error('Error executing AI commands:', error);
    }
  };

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/ai-assist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: input,
          context: {
            selectedObject: selectedObject ? {
              id: selectedObject.id,
              name: selectedObject.name,
              type: selectedObject.type,
              script: selectedObject.script
            } : null,
            allObjects: objects.map(o => ({
              id: o.id,
              name: o.name,
              type: o.type
            })),
            totalObjects: objects.length
          },
          conversationHistory: messages.slice(-5)
        })
      });

      const data = await response.json();
      
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.response,
        timestamp: Date.now()
      };

      setMessages(prev => [...prev, assistantMessage]);
      
      // Execute any AI commands
      executeAICommand(data);
    } catch (error) {
      console.error('AI request failed:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again.',
        timestamp: Date.now()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const quickActions = [
    { 
      icon: Wand2, 
      label: 'Generate Scene', 
      prompt: 'Create a cozy living room scene with furniture, a window, and nice lighting'
    },
    { 
      icon: Sparkles, 
      label: 'Add Prop', 
      prompt: 'Add a wooden chair to the scene'
    },
    { 
      icon: Lightbulb, 
      label: 'Design Help', 
      prompt: 'How can I improve the atmosphere of my world? Suggest lighting changes'
    },
    { 
      icon: Code, 
      label: 'Write Script', 
      prompt: selectedObject ? `Write a Lua script for "${selectedObject.name}" that...` : 'First select an object, then ask me to write a script'
    },
    { 
      icon: Bug, 
      label: 'Debug', 
      prompt: selectedObject ? `Debug my script for "${selectedObject.name}":` : 'Select an object with a script to debug'
    }
  ];

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-20 right-4 z-40 w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-full shadow-lg flex items-center justify-center transition-all duration-200 hover:scale-110"
        title="AI Assistant - Design & Generate"
      >
        <Sparkles className="w-6 h-6" />
      </button>

      {isOpen && (
        <div className="fixed bottom-0 right-0 z-50 w-96 h-[600px] bg-gradient-to-br from-slate-900 to-slate-800 rounded-tl-2xl shadow-2xl border-l border-t border-slate-700 flex flex-col">
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-4 rounded-tl-2xl flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              <div>
                <h3 className="font-bold text-white">AI Assistant</h3>
                <p className="text-xs text-white/80">Design, Generate & Modify</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white hover:bg-white/20 p-1 rounded transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {selectedObject && (
            <div className="px-4 py-2 bg-slate-800/50 border-b border-slate-700 text-xs text-slate-400">
              Selected: <span className="text-blue-400 font-semibold">{selectedObject.name}</span>
            </div>
          )}

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center">
                <Sparkles className="w-12 h-12 text-purple-500/50 mb-3" />
                <p className="text-slate-400 text-sm mb-4">Ask me to design scenes, generate props, or write scripts!</p>
                <div className="mt-4 space-y-2 w-full">
                  {quickActions.map((action, idx) => (
                    <button
                      key={idx}
                      onClick={() => setInput(action.prompt)}
                      className="w-full text-left px-3 py-2 rounded bg-slate-700/50 hover:bg-slate-700 text-slate-300 hover:text-white transition text-xs flex items-center gap-2"
                    >
                      <action.icon className="w-4 h-4" />
                      <span className="flex-1">{action.label}</span>
                      <span className="text-xs text-slate-500">→</span>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <>
                {messages.map(msg => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-xs px-4 py-2 rounded-lg text-sm ${
                        msg.role === 'user'
                          ? 'bg-purple-600 text-white rounded-br-none'
                          : 'bg-slate-700 text-slate-100 rounded-bl-none'
                      }`}
                    >
                      {msg.content}
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="flex gap-2 items-center text-slate-400">
                    <Loader className="w-4 h-4 animate-spin" />
                    <span className="text-sm">Thinking...</span>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </>
            )}
          </div>

          <form onSubmit={sendMessage} className="border-t border-slate-700 p-4 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Ask me anything about your world..."
              disabled={isLoading}
              className="flex-1 bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="bg-purple-600 hover:bg-purple-700 text-white p-2 rounded-lg transition disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
