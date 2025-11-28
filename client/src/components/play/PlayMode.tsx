import { Canvas } from "@react-three/fiber";
import { Suspense, useState, useEffect } from "react";
import { KeyboardControls } from "@react-three/drei";
import { PlaySceneContainer } from "./PlayScene";
import { PlayHUD } from "./PlayHUD";
import { GameUI } from "./GameUI";
import { GameSettings } from "./GameSettings";
import { SurvivalUI } from "./SurvivalUI";
import { PlayerGuiRenderer } from "./PlayerGuiRenderer";
import { MobileTouchControls } from "./MobileTouchControls";
import { MultiplayerChat } from "./MultiplayerChat";
import { PlayerList } from "./PlayerList";
import { EmotesGUI } from "./EmotesGUI";
import { CarGameScene, CarGameHUD } from "./CarGame";
import CarDealership from "./CarDealership";
import DrivableCity from "./DrivableCity";
import { MultiplayerTestPanel } from "./MultiplayerTestPanel";
import { useMultiplayer } from "@/lib/stores/useMultiplayer";
import { useStudio } from "@/lib/stores/useStudio";
import { useGameSettings } from "@/lib/stores/useGameSettings";
import { useAudio } from "@/lib/stores/useAudio";
import { useCoinCollection } from "@/lib/stores/useCoinCollection";
import { useCarGame } from "@/lib/stores/useCarGame";
import { useProfile } from "@/lib/stores/useProfile";

const controls = [
  { name: "forward", keys: ["KeyW", "ArrowUp"] },
  { name: "backward", keys: ["KeyS", "ArrowDown"] },
  { name: "left", keys: ["KeyA"] },
  { name: "right", keys: ["KeyD"] },
  { name: "jump", keys: ["Space"] },
  { name: "sprint", keys: ["ShiftLeft", "ShiftRight"] },
  { name: "rotateLeft", keys: ["ArrowLeft"] },
  { name: "rotateRight", keys: ["ArrowRight"] }
];

export function PlayMode() {
  const { isMultiplayer, playerName, setPlayerName, joinRoom, roomId } = useMultiplayer();
  const { currentWorld } = useStudio();
  const { settings } = useGameSettings();
  const { setBackgroundMusic, playBackgroundMusic, stopBackgroundMusic } = useAudio();
  const { coinsCollected, reset: resetCoins } = useCoinCollection();
  const { addExperience, recordGameStats } = useProfile();
  const [showRoomSelect, setShowRoomSelect] = useState(false);
  const [playerNameInput, setPlayerNameInput] = useState(playerName);
  const [gameScore, setGameScore] = useState(0);
  const [timeElapsed, setTimeElapsed] = useState(0);

  // Determine game type
  const gameType = currentWorld?.name?.toUpperCase() || '';
  const isSurvivalGame = gameType.includes('SURVIVAL');
  const isObstacleCourse = gameType.includes('OBSTACLE') || gameType.includes('COURSE');
  const isDeathRun = gameType.includes('DEATH');
  const isCoinCollector = gameType.includes('COIN');
  const isCarGame = gameType.includes('RACING') || gameType.includes('CAR') || gameType.includes('RACE');
  const isDealership = gameType.includes('DEALERSHIP') || gameType.includes('SHOWROOM');
  const isCityDrive = gameType.includes('CITY') || gameType.includes('DRIVE');
  const isBuiltInGame = isObstacleCourse || isDeathRun || isCoinCollector || isSurvivalGame || isCarGame || isDealership || isCityDrive;
  
  const { speed: carSpeed, lapCount, checkpointsPassed, lapTime: carLapTime, nitro, score } = useCarGame();

  useEffect(() => {
    if (isCoinCollector) {
      resetCoins();
    }
  }, [isCoinCollector, resetCoins]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeElapsed(t => t + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (isBuiltInGame && isObstacleCourse) {
      // Load and play Crab Rave for Obstacle Course
      const audio = new Audio('/sounds/crab-rave.mp3');
      setBackgroundMusic(audio);
      playBackgroundMusic(true);
      
      return () => {
        stopBackgroundMusic();
      };
    }
  }, [isBuiltInGame, isObstacleCourse, setBackgroundMusic, playBackgroundMusic, stopBackgroundMusic]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        const settingsButton = document.querySelector('[title="Game Settings (ESC)"]') as HTMLButtonElement;
        settingsButton?.click();
      }
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  const handleJoinMultiplayer = async () => {
    setPlayerName(playerNameInput);
    await joinRoom('default', currentWorld);
    setShowRoomSelect(false);
  };

  const recordGameCompletion = (won: boolean = true) => {
    recordGameStats(won);
    addExperience(won ? 50 : 10);
  };

  // Track game completion when ESC is pressed or game ends
  useEffect(() => {
    const recordGameEnd = () => {
      // Record gameplay with bonus XP for time played
      const bonusXp = Math.min(timeElapsed * 0.5, 25);
      recordGameCompletion(false);
    };

    return () => {
      // Optional: could record stats on unmount
    };
  }, []);

  // Auto-join multiplayer when game starts with a random name
  useEffect(() => {
    if (isBuiltInGame && isMultiplayer && !showRoomSelect && !roomId) {
      const randomName = `Player${Math.floor(Math.random() * 10000)}`;
      setPlayerName(randomName);
      joinRoom('default', currentWorld);
      setShowRoomSelect(false);
    }
  }, [isBuiltInGame, isMultiplayer, roomId, showRoomSelect, currentWorld, setPlayerName, joinRoom]);

  // Special game modes don't use Canvas wrapper
  if (isDealership) {
    return <CarDealership />;
  }

  if (isCityDrive) {
    return <DrivableCity />;
  }

  return (
    <div className="w-full h-full relative">
      {showRoomSelect && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm z-50">
          <div className="bg-slate-800 rounded-2xl p-8 max-w-md text-center shadow-2xl border border-slate-700">
            <h2 className="text-2xl font-bold text-white mb-6">Multiplayer</h2>
            
            <div className="mb-6">
              <label className="text-slate-300 text-sm block mb-2">Your Name</label>
              <input
                type="text"
                value={playerNameInput}
                onChange={e => setPlayerNameInput(e.target.value)}
                placeholder="Enter your name"
                maxLength={20}
                className="w-full bg-slate-700 text-white px-4 py-2 rounded-lg border border-slate-600 focus:border-blue-500 outline-none"
              />
            </div>

            <button
              onClick={handleJoinMultiplayer}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg mb-3 transition"
            >
              Join Default Room
            </button>
            
            <button
              onClick={() => setShowRoomSelect(false)}
              className="w-full bg-slate-700 hover:bg-slate-600 text-white font-bold py-3 rounded-lg transition"
            >
              Play Solo
            </button>
          </div>
        </div>
      )}

      <KeyboardControls map={controls}>
        <Canvas
          shadows
          camera={{
            position: [0, 3, 8],
            fov: settings.fov,
            near: 0.1,
            far: 1000
          }}
          gl={{
            antialias: true,
            powerPreference: "default",
            alpha: true
          }}
          onCreated={(state) => {
            // Ensure camera is not being auto-updated by Canvas
            state.camera.userData.autoUpdate = false;
          }}
        >
          {isCarGame ? (
            <Suspense fallback={null}>
              <CarGameScene />
            </Suspense>
          ) : (
            <>
              <color attach="background" args={["#87CEEB"]} />
              <fog attach="fog" args={["#87CEEB", 50, 200]} />
              <Suspense fallback={null}>
                <PlaySceneContainer />
              </Suspense>
            </>
          )}
        </Canvas>
        {!isCarGame && <MobileTouchControls />}
        {!isCarGame && <PlayerGuiRenderer />}
        {!isCarGame && <PlayHUD />}
        {isCarGame && <CarGameHUD speed={carSpeed} lapCount={lapCount} checkpointsPassed={checkpointsPassed} lapTime={carLapTime} nitro={nitro} score={score} />}
        {(isObstacleCourse || isDeathRun || isCoinCollector) && <GameUI score={gameScore} coins={coinsCollected} timeElapsed={timeElapsed} />}
        {isSurvivalGame && <SurvivalUI />}
        <GameSettings />
        {isSurvivalGame && <EmotesGUI />}
        {isMultiplayer && (
          <>
            <MultiplayerChat />
            <PlayerList />
            <MultiplayerTestPanel />
          </>
        )}
      </KeyboardControls>
    </div>
  );
}
