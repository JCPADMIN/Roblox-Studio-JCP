import { useStudio } from "@/lib/stores/useStudio";
import { Pencil, Home, MousePointer, Heart, Zap } from "lucide-react";
import { useState, useEffect } from "react";
import { gameMechanics } from "@/lib/gameMechanics";

interface PlayHUDProps {
  nearChairId?: string | null;
}

export function PlayHUD({ nearChairId }: PlayHUDProps = {}) {
  const { setMode, currentWorld, seatedOnChairId, setSeat } = useStudio();
  const [isLocked, setIsLocked] = useState(false);
  const [showInstructions, setShowInstructions] = useState(false);
  const [playerHealth, setPlayerHealth] = useState(100);
  const [projectileCount, setProjectileCount] = useState(0);
  
  useEffect(() => {
    const handleLockChange = () => {
      setIsLocked(document.pointerLockElement !== null);
      if (document.pointerLockElement !== null) {
        setShowInstructions(false);
      }
    };
    
    const handleEscapeKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && document.pointerLockElement) {
        document.exitPointerLock();
      }
      if ((e.key === 'e' || e.key === 'E') && seatedOnChairId) {
        setSeat(null);
      }
    };
    
    const updateGameState = () => {
      const health = gameMechanics.getHealth('player');
      setPlayerHealth(health.current);
      const projectiles = gameMechanics.getProjectiles();
      setProjectileCount(projectiles.length);
    };

    const interval = setInterval(updateGameState, 100);
    
    document.addEventListener('pointerlockchange', handleLockChange);
    document.addEventListener('keydown', handleEscapeKey);
    return () => {
      document.removeEventListener('pointerlockchange', handleLockChange);
      document.removeEventListener('keydown', handleEscapeKey);
      clearInterval(interval);
    };
  }, []);
  
  const requestLock = async () => {
    try {
      const canvas = document.querySelector('canvas');
      if (canvas) {
        await canvas.requestPointerLock();
      }
    } catch (e) {
      console.error('Pointer lock error:', e);
    }
  };
  
  const handleExit = () => {
    document.exitPointerLock();
    setMode("studio");
  };
  
  return (
    <>
      {isLocked && (
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none z-20">
          <div className="w-6 h-6 relative">
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-white/80 -translate-y-1/2" />
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-white/80 -translate-x-1/2" />
          </div>
        </div>
      )}

      {seatedOnChairId && (
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-pulse pointer-events-none">
          <div className="px-4 py-2 bg-blue-600/90 text-white rounded text-sm font-semibold">
            Sitting comfortably... Press E to Stand
          </div>
        </div>
      )}
      {!seatedOnChairId && nearChairId && (
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce pointer-events-none">
          <div className="px-4 py-2 bg-green-600/90 text-white rounded text-sm font-semibold">
            Press E to Sit
          </div>
        </div>
      )}
      
      <div className="absolute top-2 sm:top-4 left-2 sm:left-4 right-2 sm:right-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 z-10">
        <div className="flex gap-3 flex-col sm:flex-row w-full sm:w-auto">
          <div className="bg-black/70 backdrop-blur-sm px-4 py-2 rounded-lg border border-slate-600">
            <h1 className="text-white font-bold text-sm sm:text-base truncate">
              🎮 {currentWorld?.name || "Untitled World"}
            </h1>
            <p className="text-xs text-slate-400 mt-1">Press ESC to open settings | Click to lock camera</p>
          </div>
          
          <div className="flex gap-2 flex-wrap">
            <div className="bg-green-600/20 border border-green-600/50 px-3 py-2 rounded-lg text-green-300 text-xs font-medium">
              ❤️ Health: {playerHealth}/100
            </div>
            <div className="bg-blue-600/20 border border-blue-600/50 px-3 py-2 rounded-lg text-blue-300 text-xs font-medium">
              ⚡ Ammo: {projectileCount}
            </div>
          </div>
        </div>
        
        <div className="flex gap-1 sm:gap-2">
          <button
            onClick={() => {
              document.exitPointerLock();
              setMode("home");
            }}
            className="bg-black/70 backdrop-blur-sm px-2 sm:px-4 py-1 sm:py-2 rounded-lg text-white hover:bg-black/90 transition flex items-center gap-1 sm:gap-2 text-xs sm:text-sm border border-slate-600"
          >
            <Home className="w-3 sm:w-4 h-3 sm:h-4" />
            <span className="hidden sm:inline">Home</span>
          </button>
          
          <button
            onClick={handleExit}
            className="bg-blue-600/80 backdrop-blur-sm px-2 sm:px-4 py-1 sm:py-2 rounded-lg text-white hover:bg-blue-500 transition flex items-center gap-1 sm:gap-2 text-xs sm:text-sm font-medium border border-blue-500"
          >
            <Pencil className="w-3 sm:w-4 h-3 sm:h-4" />
            <span className="hidden sm:inline">Edit</span>
          </button>
        </div>
      </div>
      
      {showInstructions && !isLocked && (
        <div 
          className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm cursor-pointer p-4"
          onClick={requestLock}
        >
          <div className="bg-slate-800 rounded-2xl p-4 sm:p-8 max-w-md text-center shadow-2xl border border-slate-700" onClick={(e) => e.stopPropagation()}>
            <MousePointer className="w-12 sm:w-16 h-12 sm:h-16 mx-auto mb-3 sm:mb-4 text-blue-400" />
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">Click to Play</h2>
            <p className="text-sm sm:text-base text-slate-300 mb-4 sm:mb-6">
              Click anywhere to start exploring your world
            </p>
            
            <div className="hidden sm:grid grid-cols-2 gap-3 sm:gap-4 text-left mb-4 sm:mb-6">
              <div className="bg-slate-700/50 rounded-lg p-2 sm:p-3">
                <div className="flex items-center gap-2 mb-1 sm:mb-2">
                  <kbd className="bg-slate-600 px-2 py-1 rounded text-xs text-white">W A S D</kbd>
                </div>
                <p className="text-xs sm:text-sm text-slate-400">Move around</p>
              </div>
              
              <div className="bg-slate-700/50 rounded-lg p-2 sm:p-3">
                <div className="flex items-center gap-2 mb-1 sm:mb-2">
                  <kbd className="bg-slate-600 px-2 py-1 rounded text-xs text-white">SPACE</kbd>
                </div>
                <p className="text-xs sm:text-sm text-slate-400">Jump</p>
              </div>
              
              <div className="bg-slate-700/50 rounded-lg p-2 sm:p-3">
                <div className="flex items-center gap-2 mb-1 sm:mb-2">
                  <kbd className="bg-slate-600 px-2 py-1 rounded text-xs text-white">SHIFT</kbd>
                </div>
                <p className="text-xs sm:text-sm text-slate-400">Sprint</p>
              </div>
              
              <div className="bg-slate-700/50 rounded-lg p-2 sm:p-3">
                <div className="flex items-center gap-2 mb-1 sm:mb-2">
                  <kbd className="bg-slate-600 px-2 py-1 rounded text-xs text-white">ESC</kbd>
                </div>
                <p className="text-xs sm:text-sm text-slate-400">Unlock cursor</p>
              </div>
            </div>
            
            <div className="block sm:hidden text-left mb-4 space-y-2">
              <p className="text-xs text-slate-400">Use on-screen buttons to move and jump</p>
              <p className="text-xs text-slate-400">Swipe/tap to look around</p>
            </div>
            
            <p className="text-slate-500 text-xs sm:text-sm">
              Press ESC anytime to unlock your cursor
            </p>
          </div>
        </div>
      )}
      
      {isLocked && (
        <>
          <div className="hidden sm:block absolute bottom-4 left-4 bg-black/50 backdrop-blur-sm px-4 py-2 rounded-lg text-white/70 text-xs sm:text-sm">
            <p>Press <kbd className="bg-white/20 px-2 py-0.5 rounded mx-1">ESC</kbd> to unlock cursor</p>
          </div>
          
          <div className="absolute bottom-20 sm:bottom-4 right-2 sm:right-20 flex flex-col sm:flex-row gap-2 sm:gap-4">
            <div className="bg-black/60 backdrop-blur-sm px-3 sm:px-4 py-2 sm:py-3 rounded-lg flex items-center gap-2 sm:gap-3">
              <Heart className="w-4 sm:w-5 h-4 sm:h-5 text-red-500" />
              <div className="w-16 sm:w-24 h-5 sm:h-6 bg-slate-700 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-green-500 to-red-500 transition-all duration-200"
                  style={{ width: `${Math.max(0, playerHealth)}%` }}
                />
              </div>
              <span className="text-white font-semibold text-xs sm:text-sm">{Math.max(0, Math.floor(playerHealth))}</span>
            </div>
            
            {projectileCount > 0 && (
              <div className="bg-black/60 backdrop-blur-sm px-3 sm:px-4 py-2 sm:py-3 rounded-lg flex items-center gap-2">
                <Zap className="w-4 sm:w-5 h-4 sm:h-5 text-yellow-400" />
                <span className="text-white font-semibold text-xs sm:text-sm">{projectileCount}</span>
              </div>
            )}
          </div>
        </>
      )}
    </>
  );
}
