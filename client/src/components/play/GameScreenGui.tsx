import React, { useState, useEffect } from 'react';
import { useStudio } from '@/lib/stores/useStudio';
import { Flag, Trophy, Zap } from 'lucide-react';

interface GameScreenGuiProps {
  gameName: string;
  gameDescription?: string;
}

export function GameScreenGui({ gameName, gameDescription }: GameScreenGuiProps) {
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [checkpointCount, setCheckpointCount] = useState(0);
  const [showWelcome, setShowWelcome] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeElapsed(prev => prev + 1);
    }, 1000);
    
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <>
      {/* Welcome overlay */}
      {showWelcome && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-40 pointer-events-auto">
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl p-8 max-w-md border-2 border-purple-500 shadow-2xl text-center">
            <Trophy className="w-16 h-16 mx-auto mb-4 text-yellow-400" />
            <h2 className="text-3xl font-bold text-white mb-2">{gameName}</h2>
            {gameDescription && (
              <p className="text-slate-300 text-sm mb-6">{gameDescription}</p>
            )}
            <div className="space-y-2 text-left mb-6 bg-slate-700/30 rounded-lg p-4">
              <p className="text-slate-200"><span className="font-semibold">Goal:</span> Navigate to the finish!</p>
              <p className="text-slate-200"><span className="font-semibold">Controls:</span> WASD to move, SPACE to jump</p>
              <p className="text-slate-200"><span className="font-semibold">Tip:</span> Hold SHIFT to sprint</p>
            </div>
            <button
              onClick={() => setShowWelcome(false)}
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-3 rounded-lg transition-all"
            >
              Start Game
            </button>
          </div>
        </div>
      )}

      {/* Top HUD - Game Title & Time */}
      <div className="fixed top-4 left-4 right-4 flex justify-between items-center pointer-events-none z-30">
        <div className="bg-gradient-to-r from-purple-600/90 to-pink-600/90 backdrop-blur-md px-6 py-3 rounded-lg border border-purple-400/50 shadow-lg">
          <h1 className="text-white font-bold text-xl">{gameName}</h1>
        </div>
        
        <div className="bg-slate-900/80 backdrop-blur-md px-6 py-3 rounded-lg border border-slate-700/50 shadow-lg flex items-center gap-4">
          <div className="flex items-center gap-2 text-white">
            <Zap className="w-4 h-4 text-yellow-400" />
            <span className="text-sm">Time: <span className="font-bold">{formatTime(timeElapsed)}</span></span>
          </div>
        </div>
      </div>

      {/* Bottom HUD - Stats */}
      <div className="fixed bottom-4 left-4 bg-slate-900/80 backdrop-blur-md px-6 py-4 rounded-lg border border-slate-700/50 shadow-lg pointer-events-none z-30">
        <div className="flex flex-col gap-2 text-white text-sm">
          <div className="flex items-center gap-2">
            <Flag className="w-4 h-4 text-blue-400" />
            <span>Checkpoints: <span className="font-bold">{checkpointCount}</span></span>
          </div>
          <div className="text-xs text-slate-400 mt-1">
            <p>Press ESC to leave game</p>
          </div>
        </div>
      </div>

      {/* Right side - Tips */}
      <div className="fixed right-4 bottom-4 bg-slate-900/70 backdrop-blur-md px-4 py-3 rounded-lg border border-slate-700/50 shadow-lg pointer-events-none z-30">
        <div className="text-xs text-slate-300 max-w-xs">
          <p className="font-semibold text-white mb-2">💡 Tips:</p>
          <ul className="space-y-1 text-slate-400">
            <li>• Look ahead for the next platform</li>
            <li>• Time your jumps carefully</li>
            <li>• Use sprint to reach far platforms</li>
            <li>• Practice makes perfect!</li>
          </ul>
        </div>
      </div>

      {/* Center crosshair for third-person */}
      <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none z-30">
        <div className="w-8 h-8 border-2 border-white/50 rounded-full" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-1 h-1 bg-white/70 rounded-full" />
      </div>
    </>
  );
}
