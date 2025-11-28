import { useState } from 'react';
import { useMultiplayer } from '@/lib/stores/useMultiplayer';
import { X } from 'lucide-react';

export function MultiplayerTestPanel() {
  const { isMultiplayer, roomId, playerId, remotePlayers, playerName, addRemotePlayer } = useMultiplayer();
  const [isOpen, setIsOpen] = useState(true);
  const [testPlayerCount, setTestPlayerCount] = useState(0);

  if (!isMultiplayer || !isOpen) return null;

  const handleAddTestPlayer = () => {
    const newTestPlayer = {
      id: `test_player_${testPlayerCount + 1}`,
      name: `TestPlayer${testPlayerCount + 1}`,
      position: [Math.random() * 20 - 10, 1, Math.random() * 20 - 10] as [number, number, number],
      rotation: [0, Math.random() * Math.PI * 2, 0] as [number, number, number],
      health: 100
    };
    addRemotePlayer(newTestPlayer);
    setTestPlayerCount(testPlayerCount + 1);
  };

  const totalPlayers = remotePlayers.length + 1;

  return (
    <div className="absolute top-20 right-6 bg-slate-900/95 border-2 border-cyan-500 rounded-lg p-4 text-white z-50 max-w-sm font-mono text-sm">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-bold text-cyan-400">🌐 Multiplayer Status</h3>
        <button onClick={() => setIsOpen(false)} className="text-cyan-400 hover:text-cyan-300">
          <X size={16} />
        </button>
      </div>

      <div className="space-y-2 text-slate-300">
        <div className="flex justify-between">
          <span>Connection:</span>
          <span className="text-green-400 font-bold">✓ Online</span>
        </div>
        
        <div className="flex justify-between">
          <span>Your Name:</span>
          <span className="text-blue-400">{playerName}</span>
        </div>

        <div className="flex justify-between">
          <span>Room ID:</span>
          <span className="text-purple-400">{roomId || 'default'}</span>
        </div>

        <div className="flex justify-between">
          <span>Your Player ID:</span>
          <span className="text-yellow-400 text-xs truncate">{playerId?.substring(0, 12)}...</span>
        </div>

        <div className="border-t border-slate-700 pt-2 mt-2">
          <div className="flex justify-between font-bold text-cyan-300">
            <span>Players Online:</span>
            <span className="text-lg">{totalPlayers}</span>
          </div>

          <div className="mt-2 text-xs text-slate-400">
            <div className="font-bold mb-1">Players in room:</div>
            <div className="bg-slate-800 rounded p-2 max-h-24 overflow-y-auto">
              <div className="text-green-400">• You ({playerName})</div>
              {remotePlayers.map(player => (
                <div key={player.id} className="text-blue-400">
                  • {player.name}
                </div>
              ))}
              {remotePlayers.length === 0 && (
                <div className="text-slate-500 italic">No other players yet...</div>
              )}
            </div>
          </div>
        </div>

        <button
          onClick={handleAddTestPlayer}
          className="w-full mt-3 bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-2 px-3 rounded transition text-sm"
        >
          + Add Test Player ({testPlayerCount})
        </button>

        <div className="text-xs text-slate-500 pt-2 border-t border-slate-700">
          Click "Add Test Player" to simulate other players joining and verify multiplayer works!
        </div>
      </div>
    </div>
  );
}
