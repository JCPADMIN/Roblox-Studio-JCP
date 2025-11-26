import { useMultiplayer } from '@/lib/stores/useMultiplayer';
import { Users, RotateCw } from 'lucide-react';

export function PlayerList() {
  const { isMultiplayer, remotePlayers } = useMultiplayer();

  if (!isMultiplayer) return null;

  return (
    <div className="fixed top-20 right-4 bg-slate-900/95 rounded-lg shadow-xl border border-slate-700 p-4 max-w-xs z-30">
      <div className="flex items-center gap-2 mb-3">
        <Users className="w-5 h-5 text-blue-400" />
        <h3 className="text-white font-bold">Players ({remotePlayers.length})</h3>
      </div>

      <div className="space-y-2 max-h-48 overflow-y-auto">
        {remotePlayers.map(player => (
          <div
            key={player.id}
            className="bg-slate-800 rounded-lg p-2 text-sm"
          >
            <div className="flex items-center justify-between">
              <span className="text-blue-300 font-semibold">{player.name}</span>
              <span className={`text-xs px-2 py-1 rounded ${
                player.health > 50 ? 'bg-green-900/50 text-green-300' :
                player.health > 25 ? 'bg-yellow-900/50 text-yellow-300' :
                'bg-red-900/50 text-red-300'
              }`}>
                {Math.floor(player.health)}
              </span>
            </div>
            <div className="w-full h-2 bg-slate-700 rounded-full mt-1 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-green-500 to-red-500 transition-all duration-200"
                style={{ width: `${Math.max(0, player.health)}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
