import React, { useState, useEffect } from 'react';
import { Coins, ShoppingCart, Music, Volume2, VolumeX } from 'lucide-react';

interface GameUIProps {
  score?: number;
  coins?: number;
  timeElapsed?: number;
}

export function GameUI({ score = 0, coins = 0, timeElapsed = 0 }: GameUIProps) {
  const [musicEnabled, setMusicEnabled] = useState(true);
  const [showShop, setShowShop] = useState(false);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <>
      {/* Top HUD */}
      <div className="fixed top-4 left-4 right-4 flex justify-between items-start z-30 pointer-events-none">
        <div className="bg-gradient-to-r from-purple-600/90 to-pink-600/90 backdrop-blur-md px-6 py-3 rounded-lg border border-purple-400/50 shadow-lg">
          <h1 className="text-white font-bold text-xl">Obstacle Course</h1>
          <p className="text-purple-200 text-sm">Complete all sections to finish!</p>
        </div>

        <div className="space-y-2">
          <div className="bg-slate-900/80 backdrop-blur-md px-6 py-3 rounded-lg border border-slate-700/50 shadow-lg flex items-center gap-4 text-white">
            <div className="flex items-center gap-2">
              <span className="text-yellow-400">⏱️</span>
              <span className="font-bold">{formatTime(timeElapsed)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom HUD - Score & Controls */}
      <div className="fixed bottom-4 left-4 bg-slate-900/80 backdrop-blur-md px-6 py-4 rounded-lg border border-slate-700/50 shadow-lg pointer-events-none z-30">
        <div className="flex flex-col gap-3 text-white">
          <div className="flex items-center gap-3">
            <Coins className="w-5 h-5 text-yellow-400" />
            <span className="font-bold text-lg">{score.toLocaleString()}</span>
          </div>
          <div className="text-xs text-slate-400 space-y-1">
            <p>WASD - Move | SPACE - Jump</p>
            <p>SHIFT - Sprint | ESC - Exit</p>
          </div>
        </div>
      </div>

      {/* Bottom Right - Settings */}
      <div className="fixed bottom-4 right-4 flex gap-2 pointer-events-auto z-30">
        <button
          onClick={() => setMusicEnabled(!musicEnabled)}
          className="bg-slate-900/80 backdrop-blur-md p-3 rounded-lg border border-slate-700/50 shadow-lg text-white hover:bg-slate-800 transition"
          title={musicEnabled ? "Mute music" : "Unmute music"}
        >
          {musicEnabled ? (
            <Music className="w-5 h-5" />
          ) : (
            <VolumeX className="w-5 h-5" />
          )}
        </button>

        <button
          onClick={() => setShowShop(!showShop)}
          className="bg-gradient-to-r from-purple-600/90 to-pink-600/90 backdrop-blur-md p-3 rounded-lg border border-purple-400/50 shadow-lg text-white hover:from-purple-700 hover:to-pink-700 transition"
          title="Shop"
        >
          <ShoppingCart className="w-5 h-5" />
        </button>
      </div>

      {/* Shop Modal */}
      {showShop && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 pointer-events-auto">
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 max-w-md border border-purple-500 shadow-2xl">
            <div className="flex items-center gap-3 mb-6">
              <ShoppingCart className="w-6 h-6 text-purple-400" />
              <h2 className="text-2xl font-bold text-white">Shop</h2>
            </div>

            <div className="space-y-3 mb-6">
              <div className="bg-slate-700/50 rounded-lg p-4 hover:bg-slate-700 transition">
                <div className="flex justify-between items-center">
                  <span className="text-white font-semibold">Speed Boost</span>
                  <span className="text-yellow-400 font-bold">100 coins</span>
                </div>
                <p className="text-slate-300 text-sm">Run 20% faster</p>
              </div>

              <div className="bg-slate-700/50 rounded-lg p-4 hover:bg-slate-700 transition">
                <div className="flex justify-between items-center">
                  <span className="text-white font-semibold">Super Jump</span>
                  <span className="text-yellow-400 font-bold">150 coins</span>
                </div>
                <p className="text-slate-300 text-sm">Jump 30% higher</p>
              </div>

              <div className="bg-slate-700/50 rounded-lg p-4 hover:bg-slate-700 transition">
                <div className="flex justify-between items-center">
                  <span className="text-white font-semibold">Shield</span>
                  <span className="text-yellow-400 font-bold">200 coins</span>
                </div>
                <p className="text-slate-300 text-sm">Protection from falls</p>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowShop(false)}
                className="flex-1 bg-slate-700 hover:bg-slate-600 text-white font-bold py-2 rounded-lg transition"
              >
                Close
              </button>
              <button className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-2 rounded-lg transition">
                Buy All
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
