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
      {/* Top Center - Timer Only */}
      <div className="fixed top-2 sm:top-4 left-1/2 transform -translate-x-1/2 z-20 pointer-events-none">
        <div className="bg-slate-900/80 backdrop-blur-md px-4 sm:px-6 py-2 rounded-lg border border-slate-700/50 shadow-lg flex items-center gap-2 text-white text-sm sm:text-base">
          <span className="text-lg sm:text-xl">⏱️</span>
          <span className="font-bold">{formatTime(timeElapsed)}</span>
        </div>
      </div>

      {/* Top Right - Shop and Music Buttons */}
      <div className="fixed top-2 sm:top-4 right-2 sm:right-4 pointer-events-auto z-20 flex gap-1 sm:gap-2">
        <button
          onClick={() => setMusicEnabled(!musicEnabled)}
          className="bg-slate-900/80 backdrop-blur-md p-2 sm:p-3 rounded-lg border border-slate-700/50 shadow-lg text-white hover:bg-slate-800 transition"
          title={musicEnabled ? "Mute music" : "Unmute music"}
        >
          {musicEnabled ? (
            <Music className="w-4 sm:w-5 h-4 sm:h-5" />
          ) : (
            <VolumeX className="w-4 sm:w-5 h-4 sm:h-5" />
          )}
        </button>

        <button
          onClick={() => setShowShop(!showShop)}
          className="bg-gradient-to-r from-purple-600/90 to-pink-600/90 backdrop-blur-md p-2 sm:p-3 rounded-lg border border-purple-400/50 shadow-lg text-white hover:from-purple-700 hover:to-pink-700 transition"
          title="Shop"
        >
          <ShoppingCart className="w-4 sm:w-5 h-4 sm:h-5" />
        </button>
      </div>

      {/* Shop Modal */}
      {showShop && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 pointer-events-auto p-4">
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 sm:p-8 w-full max-w-sm max-h-[90vh] overflow-y-auto border border-purple-500 shadow-2xl">
            <div className="flex items-center gap-3 mb-6">
              <ShoppingCart className="w-5 sm:w-6 h-5 sm:h-6 text-purple-400" />
              <h2 className="text-xl sm:text-2xl font-bold text-white">Shop</h2>
            </div>

            <div className="space-y-3 mb-6">
              <div className="bg-slate-700/50 rounded-lg p-3 sm:p-4 hover:bg-slate-700 transition">
                <div className="flex justify-between items-center gap-2">
                  <span className="text-white font-semibold text-sm sm:text-base">Speed Boost</span>
                  <span className="text-yellow-400 font-bold text-sm">100 🪙</span>
                </div>
                <p className="text-slate-300 text-xs sm:text-sm">Run 20% faster</p>
              </div>

              <div className="bg-slate-700/50 rounded-lg p-3 sm:p-4 hover:bg-slate-700 transition">
                <div className="flex justify-between items-center gap-2">
                  <span className="text-white font-semibold text-sm sm:text-base">Super Jump</span>
                  <span className="text-yellow-400 font-bold text-sm">150 🪙</span>
                </div>
                <p className="text-slate-300 text-xs sm:text-sm">Jump 30% higher</p>
              </div>

              <div className="bg-slate-700/50 rounded-lg p-3 sm:p-4 hover:bg-slate-700 transition">
                <div className="flex justify-between items-center gap-2">
                  <span className="text-white font-semibold text-sm sm:text-base">Shield</span>
                  <span className="text-yellow-400 font-bold text-sm">200 🪙</span>
                </div>
                <p className="text-slate-300 text-xs sm:text-sm">Protection from falls</p>
              </div>
            </div>

            <div className="flex gap-2 sm:gap-3">
              <button
                onClick={() => setShowShop(false)}
                className="flex-1 bg-slate-700 hover:bg-slate-600 text-white font-bold py-2 sm:py-3 rounded-lg transition text-sm sm:text-base"
              >
                Close
              </button>
              <button className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-2 sm:py-3 rounded-lg transition text-sm sm:text-base">
                Buy All
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
