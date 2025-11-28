import { useState } from 'react';
import { useStudio } from '@/lib/stores/useStudio';
import { useProfile } from '@/lib/stores/useProfile';
import { generateObbyGame } from '@/lib/games/obbyGenerator';
import { generateDeathrunGame } from '@/lib/games/deathrunGenerator';
import { generateCoinCollectorGame } from '@/lib/games/coinCollectorGenerator';
import { generateSurvivalGame } from '@/lib/games/survivalGenerator';
import { generateRacingGame } from '@/lib/games/racingGenerator';
import { Gamepad2, Users, Trophy } from 'lucide-react';

interface Game {
  id: string;
  name: string;
  description: string;
  icon: string;
  playerCount: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  type: 'builtin' | 'custom';
  generator?: () => any;
}

export function GamesHub() {
  const { setMode, setObjects, newWorld } = useStudio();
  const { profile } = useProfile();
  const [selectedGame, setSelectedGame] = useState<string | null>(null);

  const builtinGames: Game[] = [
    {
      id: 'obby',
      name: 'Obstacle Course',
      description: 'Navigate through challenging platforms to reach the finish',
      icon: '🏃',
      playerCount: 12,
      difficulty: 'Medium',
      type: 'builtin',
      generator: generateObbyGame
    },
    {
      id: 'deathrun',
      name: 'Death Run',
      description: 'Race through deadly traps to survive',
      icon: '⚠️',
      playerCount: 8,
      difficulty: 'Hard',
      type: 'builtin',
      generator: generateDeathrunGame
    },
    {
      id: 'racing',
      name: 'Racing',
      description: 'High-speed racing game - drive laps and complete checkpoints',
      icon: '🏎️',
      playerCount: 18,
      difficulty: 'Medium',
      type: 'builtin',
      generator: generateRacingGame
    },
    {
      id: 'simulator',
      name: 'Coin Collector',
      description: 'Collect coins in a fun sandbox world',
      icon: '🪙',
      playerCount: 20,
      difficulty: 'Easy',
      type: 'builtin',
      generator: generateCoinCollectorGame
    },
    {
      id: 'survival',
      name: 'Survival',
      description: 'Survive in the wilderness with food, health, and stamina',
      icon: '🏕️',
      playerCount: 15,
      difficulty: 'Medium',
      type: 'builtin',
      generator: generateSurvivalGame
    },
    {
      id: 'dealership',
      name: 'Dealership',
      description: 'Browse and purchase premium vehicles in an elegant 3D showroom',
      icon: '🏪',
      playerCount: 10,
      difficulty: 'Easy',
      type: 'builtin',
      generator: () => []
    },
    {
      id: 'citydrive',
      name: 'City Drive',
      description: 'Drive freely through a procedurally generated city with roads and buildings',
      icon: '🏙️',
      playerCount: 8,
      difficulty: 'Easy',
      type: 'builtin',
      generator: () => []
    },
  ];

  const handlePlayGame = (game: Game) => {
    if (game.generator) {
      newWorld();
      const objects = game.generator();
      setObjects(objects);
      // Set the current world with the game name so audio system can detect it
      const { setCurrentWorld, getCurrentWorld } = useStudio.getState();
      const currentWorldData = getCurrentWorld();
      currentWorldData.name = game.name;
      setCurrentWorld(currentWorldData);
    }
    setMode('play');
  };

  return (
    <div className="w-full h-full bg-gradient-to-b from-slate-950 to-slate-900 overflow-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 px-8 py-12 text-white">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">Games Hub</h1>
          <div className="flex gap-6">
            <div className="flex items-center gap-2">
              <Gamepad2 className="w-6 h-6" />
              <span>{builtinGames.length} Games</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-6 h-6" />
              <span>{builtinGames.reduce((sum, g) => sum + g.playerCount, 0)} Players Online</span>
            </div>
            {profile && (
              <div className="flex items-center gap-2">
                <Trophy className="w-6 h-6" />
                <span>Level {profile.level}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Games Grid */}
      <div className="max-w-6xl mx-auto px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {builtinGames.map(game => (
            <div
              key={game.id}
              className="bg-slate-800 rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition border border-slate-700 hover:border-purple-500"
            >
              <div className="aspect-video bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center text-6xl">
                {game.icon}
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2">{game.name}</h3>
                <p className="text-slate-300 text-sm mb-4">{game.description}</p>

                <div className="flex gap-3 mb-4">
                  <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    game.difficulty === 'Easy' ? 'bg-green-900/50 text-green-300' :
                    game.difficulty === 'Medium' ? 'bg-yellow-900/50 text-yellow-300' :
                    'bg-red-900/50 text-red-300'
                  }`}>
                    {game.difficulty}
                  </div>
                  <div className="bg-slate-700 text-slate-300 px-3 py-1 rounded-full text-xs">
                    {game.playerCount} players
                  </div>
                </div>

                <button
                  onClick={() => handlePlayGame(game)}
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-3 rounded-lg transition"
                >
                  Play Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
