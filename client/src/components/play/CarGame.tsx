import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef, useState, useMemo } from "react";
import { useKeyboardControls } from "@react-three/drei";
import * as THREE from "three";
import { useCarGame, TrackType } from "@/lib/stores/useCarGame";
import { useGameSettings } from "@/lib/stores/useGameSettings";

interface Checkpoint {
  position: [number, number, number];
  passed: boolean;
  id: number;
}

interface CarState {
  position: [number, number, number];
  velocity: [number, number, number];
  rotation: [number, number, number];
  speed: number;
  steering: number;
}

const TRACK_RADIUS = 25;
const CHECKPOINTS_COUNT = 8;
const CAR_SPEED = 0.3;
const CAR_FRICTION = 0.92;
const MAX_SPEED = 0.5;
const NITRO_SPEED_BOOST = 0.15;
const POWER_UP_COUNT = 5;
const OBSTACLE_COUNT = 8;
const AI_CAR_COUNT = 2;
const AI_BASE_SPEED = 0.25;

interface PowerUp {
  id: number;
  position: [number, number, number];
  collected: boolean;
}

interface Obstacle {
  id: number;
  position: [number, number, number];
}

interface AICar {
  id: number;
  position: [number, number, number];
  rotation: [number, number, number];
  speed: number;
  targetCheckpoint: number;
  color: string;
}

function CarGameScene() {
  const { camera } = useThree();
  const { settings } = useGameSettings();
  const carRef = useRef<THREE.Group>(null);
  const [carState, setCarState] = useState<CarState>({
    position: [0, 1, 0],
    velocity: [0, 0, 0],
    rotation: [0, 0, 0],
    speed: 0,
    steering: 0,
  });
  
  const [checkpoints, setCheckpoints] = useState<Checkpoint[]>([]);
  const [lapTime, setLapTime] = useState(0);
  const [checkpointsPassed, setCheckpointsPassed] = useState(0);
  const [lapCount, setLapCount] = useState(0);
  const [powerUps, setPowerUps] = useState<PowerUp[]>([]);
  const [obstacles] = useState<Obstacle[]>([]);
  const [nitro, setLocalNitro] = useState(100);
  const [isBoostActive, setIsBoostActive] = useState(false);
  const [score, setScore] = useState(0);
  const [aiCars, setAICars] = useState<AICar[]>([]);
  const aiCarsRef = useRef<THREE.Group[]>([]);
  const startTimeRef = useRef(Date.now());
  const engineSoundRef = useRef<HTMLAudioElement | null>(null);
  
  // Update global car game state for HUD
  const { setSpeed, setLapCount: setGlobalLapCount, setCheckpointsPassed: setGlobalCheckpoints, setLapTime: setGlobalLapTime, setNitro: setGlobalNitro, setScore: setGlobalScore, saveBestTime, trackType } = useCarGame();

  // Initialize checkpoints, power-ups, and obstacles
  useEffect(() => {
    const newCheckpoints: Checkpoint[] = [];
    for (let i = 0; i < CHECKPOINTS_COUNT; i++) {
      const angle = (i / CHECKPOINTS_COUNT) * Math.PI * 2;
      newCheckpoints.push({
        position: [
          Math.cos(angle) * TRACK_RADIUS,
          1,
          Math.sin(angle) * TRACK_RADIUS,
        ],
        passed: false,
        id: i,
      });
    }
    setCheckpoints(newCheckpoints);

    // Initialize power-ups
    const newPowerUps: PowerUp[] = [];
    for (let i = 0; i < POWER_UP_COUNT; i++) {
      const angle = (i / POWER_UP_COUNT) * Math.PI * 2;
      const dist = TRACK_RADIUS - 5;
      newPowerUps.push({
        id: i,
        position: [Math.cos(angle) * dist, 0.5, Math.sin(angle) * dist],
        collected: false,
      });
    }
    setPowerUps(newPowerUps);

    // Initialize AI cars
    const colors = ["#0099FF", "#00FF99"];
    const newAICars: AICar[] = [];
    for (let i = 0; i < AI_CAR_COUNT; i++) {
      const startAngle = (i / AI_CAR_COUNT) * Math.PI * 2 + (Math.PI * 0.5);
      newAICars.push({
        id: i,
        position: [Math.cos(startAngle) * TRACK_RADIUS, 1, Math.sin(startAngle) * TRACK_RADIUS],
        rotation: [0, startAngle + Math.PI / 2, 0],
        speed: AI_BASE_SPEED,
        targetCheckpoint: 0,
        color: colors[i % colors.length],
      });
    }
    setAICars(newAICars);

    // Initialize engine sound
    engineSoundRef.current = new Audio('/sounds/hit.mp3');
    engineSoundRef.current.volume = 0.3;
  }, []);

  // Get keyboard state
  const [, getKeys] = useKeyboardControls<any>();

  useFrame(() => {
    const keys = getKeys();
    
    // Get car steering input
    let steering = 0;
    if (keys.left) steering = 1;
    if (keys.right) steering = -1;

    // Get acceleration input
    let accel = 0;
    if (keys.forward) accel = 1;
    if (keys.backward) accel = -0.5;

    // Nitro boost (Space key)
    if (keys.jump && nitro > 10) {
      accel = 1.5;
      setLocalNitro((n) => n - 1);
      setIsBoostActive(true);
    } else {
      setIsBoostActive(false);
      setLocalNitro((n) => Math.min(100, n + 0.3)); // Regenerate slowly
    }

    // Update car physics
    setCarState((prev) => {
      let newVelocity = [...prev.velocity] as [number, number, number];
      let newSpeed = prev.speed;

      // Apply acceleration
      newSpeed = Math.min(newSpeed + accel * CAR_SPEED, MAX_SPEED);
      newSpeed = Math.max(newSpeed, -MAX_SPEED * 0.5);

      // Apply friction
      newSpeed *= CAR_FRICTION;

      // Calculate direction based on rotation
      const angle = prev.rotation[1];
      const dirX = Math.sin(angle);
      const dirZ = Math.cos(angle);

      newVelocity = [dirX * newSpeed, 0, dirZ * newSpeed];

      // Update rotation with sensitivity setting
      let newRotation = [...prev.rotation] as [number, number, number];
      newRotation[1] += steering * settings.carSteeringSensitivity;

      // Update position
      let newPos: [number, number, number] = [
        prev.position[0] + newVelocity[0],
        prev.position[1],
        prev.position[2] + newVelocity[2],
      ];

      // Keep car on track (simple boundary)
      const distFromCenter = Math.sqrt(newPos[0] ** 2 + newPos[2] ** 2);
      if (distFromCenter > TRACK_RADIUS + 15) {
        const scale = (TRACK_RADIUS + 15) / distFromCenter;
        newPos = [newPos[0] * scale, newPos[1], newPos[2] * scale];
        newSpeed *= 0.5; // Lose speed if out of bounds
      }

      return {
        position: newPos,
        velocity: newVelocity,
        rotation: newRotation,
        speed: newSpeed,
        steering,
      };
    });

    // Check checkpoint collisions
    if (carRef.current) {
      setCheckpoints((prev) => {
        let passed = 0;
        let allPassed = true;
        const updated = prev.map((cp) => {
          const carPos = carRef.current!.position;
          const dist = Math.sqrt(
            (carPos.x - cp.position[0]) ** 2 +
              (carPos.z - cp.position[2]) ** 2
          );

          if (dist < 3 && !cp.passed) {
            passed++;
            return { ...cp, passed: true };
          }
          if (!cp.passed) allPassed = false;
          return cp;
        });

        if (passed > 0) {
          setCheckpointsPassed((p) => p + passed);
        }

        if (allPassed && checkpointsPassed + passed > 0) {
          setLapCount((l) => l + 1);
          setCheckpointsPassed(0);
          // Reset checkpoints for next lap
          return prev.map((cp) => ({ ...cp, passed: false }));
        }

        return updated;
      });
    }

    // Update lap time
    const newLapTime = Math.floor((Date.now() - startTimeRef.current) / 1000);
    setLapTime(newLapTime);
    
    // Update global car game state
    setSpeed(Math.abs(carState.speed));
    setGlobalLapCount(lapCount);
    setGlobalCheckpoints(checkpointsPassed);
    setGlobalLapTime(newLapTime);
    setGlobalNitro(nitro);
    setGlobalScore(score);

    // Update AI cars
    setAICars((prevAI) =>
      prevAI.map((ai) => {
        const targetCP = checkpoints[ai.targetCheckpoint];
        if (!targetCP) return ai;

        const cpPos = new THREE.Vector3(...targetCP.position);
        const aiPos = new THREE.Vector3(...ai.position);
        const dist = aiPos.distanceTo(cpPos);

        let newSpeed = ai.speed;
        let newTargetCP = ai.targetCheckpoint;

        // If close to checkpoint, go to next
        if (dist < 3) {
          newTargetCP = (ai.targetCheckpoint + 1) % CHECKPOINTS_COUNT;
          newSpeed = AI_BASE_SPEED + Math.random() * 0.1;
        }

        // Move toward checkpoint
        const direction = cpPos.sub(aiPos).normalize();
        const newPos: [number, number, number] = [
          ai.position[0] + direction.x * newSpeed,
          ai.position[1],
          ai.position[2] + direction.z * newSpeed,
        ];

        // Calculate rotation
        const newRot = Math.atan2(direction.x, direction.z);

        return {
          ...ai,
          position: newPos,
          rotation: [0, newRot, 0],
          speed: newSpeed,
          targetCheckpoint: newTargetCP,
        };
      })
    );

    // Render AI cars
    aiCars.forEach((ai, idx) => {
      if (aiCarsRef.current[idx]) {
        aiCarsRef.current[idx].position.set(...ai.position);
        aiCarsRef.current[idx].rotation.order = "YXZ";
        aiCarsRef.current[idx].rotation.y = ai.rotation[1];
      }
    });

    // Check power-up collisions
    if (carRef.current) {
      setPowerUps((prev) =>
        prev.map((pu) => {
          if (!pu.collected) {
            const carPos = carRef.current!.position;
            const dist = Math.sqrt(
              (carPos.x - pu.position[0]) ** 2 + (carPos.z - pu.position[2]) ** 2
            );
            if (dist < 2) {
              setLocalNitro((n) => Math.min(100, n + 30));
              setScore((s) => s + 100);
              engineSoundRef.current?.play();
              return { ...pu, collected: true };
            }
          }
          return pu;
        })
      );
    }

    // Update car mesh
    if (carRef.current) {
      carRef.current.position.set(
        carState.position[0],
        carState.position[1],
        carState.position[2]
      );
      carRef.current.rotation.y = carState.rotation[1];
    }

    // Camera follow car
    if (carRef.current) {
      const followDistance = 8;
      const followHeight = 4;
      const angle = carState.rotation[1];
      
      const targetX = carState.position[0] - Math.sin(angle) * followDistance;
      const targetZ = carState.position[2] - Math.cos(angle) * followDistance;

      camera.position.lerp(
        new THREE.Vector3(targetX, carState.position[1] + followHeight, targetZ),
        0.1
      );

      camera.lookAt(
        carState.position[0],
        carState.position[1] + 1,
        carState.position[2]
      );
    }
  });

  return (
    <>
      {/* Sky */}
      <color attach="background" args={["#87CEEB"]} />
      
      {/* Lighting */}
      <directionalLight position={[50, 50, 50]} intensity={1} castShadow />
      <ambientLight intensity={0.5} />

      {/* Ground */}
      <mesh position={[0, -0.5, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[200, 200]} />
        <meshStandardMaterial color="#2d5016" />
      </mesh>

      {/* Track rings */}
      {[...Array(8)].map((_, i) => {
        const angle = (i / 8) * Math.PI * 2;
        const x = Math.cos(angle) * TRACK_RADIUS;
        const z = Math.sin(angle) * TRACK_RADIUS;
        return (
          <mesh key={`ring_${i}`} position={[x, 0.1, z]}>
            <cylinderGeometry args={[2, 2, 0.2, 32]} />
            <meshStandardMaterial color="#333333" />
          </mesh>
        );
      })}

      {/* Track center line */}
      {useMemo(() => {
        const points = [];
        for (let i = 0; i <= 64; i++) {
          const angle = (i / 64) * Math.PI * 2;
          points.push(
            Math.cos(angle) * TRACK_RADIUS,
            0,
            Math.sin(angle) * TRACK_RADIUS
          );
        }
        const geo = new THREE.BufferGeometry().setAttribute(
          "position",
          new THREE.BufferAttribute(new Float32Array(points), 3)
        );
        return (
          <lineSegments position={[0, 0.15, 0]} geometry={geo}>
            <lineBasicMaterial color="#FFFF00" />
          </lineSegments>
        );
      }, [])}

      {/* Checkpoints */}
      {checkpoints.map((cp) => (
        <mesh key={cp.id} position={cp.position} castShadow>
          <cylinderGeometry args={[2, 2, 0.5, 32]} />
          <meshStandardMaterial
            color={cp.passed ? "#00FF00" : "#FF6B6B"}
            emissive={cp.passed ? "#00AA00" : "#FF4444"}
          />
        </mesh>
      ))}

      {/* Power-ups (Speed Boost) - Rotating glowing spheres */}
      {powerUps.map((pu, idx) => !pu.collected && (
        <group key={`powerup_${pu.id}`} position={pu.position}>
          {/* Outer rotating ring */}
          <mesh rotation={[0, (Date.now() / 2000 + idx) * Math.PI * 2, 0]}>
            <torusGeometry args={[0.5, 0.1, 16, 32]} />
            <meshStandardMaterial 
              color="#FFD700"
              emissive="#FFAA00"
              metalness={0.6}
            />
          </mesh>
          {/* Center glowing sphere */}
          <mesh castShadow>
            <sphereGeometry args={[0.35, 32, 32]} />
            <meshStandardMaterial 
              color="#FFF44F"
              emissive="#FFD700"
              metalness={0.8}
              roughness={0.2}
            />
          </mesh>
        </group>
      ))}

      {/* Obstacles (Traffic Cones) - Red with white stripe */}
      {[...Array(OBSTACLE_COUNT)].map((_, i) => {
        const angle = (i / OBSTACLE_COUNT) * Math.PI * 2 + 0.15;
        const dist = TRACK_RADIUS;
        return (
          <group key={`obstacle_${i}`} position={[Math.cos(angle) * dist, 0, Math.sin(angle) * dist]}>
            {/* Red cone base */}
            <mesh position={[0, 0.6, 0]} castShadow>
              <coneGeometry args={[0.45, 1.2, 16]} />
              <meshStandardMaterial color="#EE3333" />
            </mesh>
            {/* White stripe */}
            <mesh position={[0, 0.55, 0.3]} castShadow>
              <boxGeometry args={[0.9, 0.3, 0.15]} />
              <meshStandardMaterial color="#FFFFFF" />
            </mesh>
          </group>
        );
      })}

      {/* AI Cars */}
      {aiCars.map((aiCar) => (
        <group 
          key={`aicar_${aiCar.id}`} 
          ref={(el) => {
            if (el) aiCarsRef.current[aiCar.id] = el;
          }} 
          castShadow
        >
          {/* Body */}
          <mesh position={[0, 0, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.6, 0.8, 3.5]} />
            <meshStandardMaterial color={aiCar.color} />
          </mesh>

          {/* Cabin */}
          <mesh position={[0, 0.5, -0.2]} castShadow receiveShadow>
            <boxGeometry args={[1.3, 0.7, 1.2]} />
            <meshStandardMaterial color={aiCar.color} />
          </mesh>

          {/* Windows */}
          <mesh position={[0, 0.8, -0.2]} receiveShadow>
            <boxGeometry args={[1.1, 0.4, 1]} />
            <meshStandardMaterial color="#87CEEB" transparent opacity={0.5} />
          </mesh>

          {/* Wheels */}
          <mesh position={[-0.7, -0.4, -0.9]} castShadow>
            <cylinderGeometry args={[0.35, 0.35, 0.25, 16]} />
            <meshStandardMaterial color="#222222" />
          </mesh>
          <mesh position={[0.7, -0.4, -0.9]} castShadow>
            <cylinderGeometry args={[0.35, 0.35, 0.25, 16]} />
            <meshStandardMaterial color="#222222" />
          </mesh>
          <mesh position={[-0.7, -0.4, 0.9]} castShadow>
            <cylinderGeometry args={[0.4, 0.4, 0.3, 16]} />
            <meshStandardMaterial color="#111111" />
          </mesh>
          <mesh position={[0.7, -0.4, 0.9]} castShadow>
            <cylinderGeometry args={[0.4, 0.4, 0.3, 16]} />
            <meshStandardMaterial color="#111111" />
          </mesh>
        </group>
      ))}

      {/* Player Car */}
      <group ref={carRef} castShadow>
        {/* Body */}
        <mesh position={[0, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.8, 0.9, 4]} />
          <meshStandardMaterial color="#FF0000" />
        </mesh>

        {/* Cabin */}
        <mesh position={[0, 0.6, -0.3]} castShadow receiveShadow>
          <boxGeometry args={[1.5, 0.8, 1.5]} />
          <meshStandardMaterial color="#DD0000" />
        </mesh>

        {/* Windows */}
        <mesh position={[0, 0.9, -0.3]} receiveShadow>
          <boxGeometry args={[1.3, 0.5, 1.3]} />
          <meshStandardMaterial color="#87CEEB" transparent opacity={0.6} />
        </mesh>

        {/* Front Left Wheel */}
        <mesh position={[-0.9, -0.5, -1.2]} castShadow receiveShadow>
          <cylinderGeometry args={[0.4, 0.4, 0.3, 16]} />
          <meshStandardMaterial color="#222222" />
        </mesh>

        {/* Front Right Wheel */}
        <mesh position={[0.9, -0.5, -1.2]} castShadow receiveShadow>
          <cylinderGeometry args={[0.4, 0.4, 0.3, 16]} />
          <meshStandardMaterial color="#222222" />
        </mesh>

        {/* Rear Left Wheel */}
        <mesh position={[-0.9, -0.5, 1.2]} castShadow receiveShadow>
          <cylinderGeometry args={[0.45, 0.45, 0.35, 16]} />
          <meshStandardMaterial color="#111111" />
        </mesh>

        {/* Rear Right Wheel */}
        <mesh position={[0.9, -0.5, 1.2]} castShadow receiveShadow>
          <cylinderGeometry args={[0.45, 0.45, 0.35, 16]} />
          <meshStandardMaterial color="#111111" />
        </mesh>

        {/* Headlights */}
        <mesh position={[-0.6, 0.3, -2]} castShadow>
          <sphereGeometry args={[0.15, 8, 8]} />
          <meshStandardMaterial color="#FFFF00" emissive="#FFFF00" />
        </mesh>

        <mesh position={[0.6, 0.3, -2]} castShadow>
          <sphereGeometry args={[0.15, 8, 8]} />
          <meshStandardMaterial color="#FFFF00" emissive="#FFFF00" />
        </mesh>
      </group>
    </>
  );
}

export function CarGameHUD({
  speed,
  lapCount,
  checkpointsPassed,
  lapTime,
  nitro,
  score,
}: {
  speed: number;
  lapCount: number;
  checkpointsPassed: number;
  lapTime: number;
  nitro: number;
  score: number;
}) {
  return (
    <div className="absolute inset-0 pointer-events-none">
      {/* Speed display */}
      <div className="absolute bottom-8 left-8 bg-black/70 text-white px-6 py-4 rounded-lg font-bold text-xl border-2 border-red-500">
        <div className="text-gray-400 text-xs uppercase">Speed</div>
        <div className="text-3xl text-red-400">{Math.round(speed * 100)} km/h</div>
      </div>

      {/* Nitro Bar */}
      <div className="absolute bottom-8 left-8 ml-40 bg-black/70 text-white px-6 py-4 rounded-lg font-bold border-2 border-orange-500 w-32">
        <div className="text-gray-400 text-xs uppercase">Nitro</div>
        <div className="w-full bg-gray-700 rounded h-4 mt-2 overflow-hidden">
          <div 
            className="bg-gradient-to-r from-orange-500 to-yellow-400 h-full transition-all duration-100"
            style={{ width: `${Math.max(0, nitro)}%` }}
          />
        </div>
        <div className="text-xs text-orange-300 mt-1">Press SPACE</div>
      </div>

      {/* Score */}
      <div className="absolute top-8 left-8 bg-black/70 text-white px-6 py-4 rounded-lg font-bold border-2 border-purple-500">
        <div className="text-gray-400 text-xs uppercase">Score</div>
        <div className="text-3xl text-purple-400">{score}</div>
      </div>

      {/* Lap info */}
      <div className="absolute bottom-8 right-8 bg-black/70 text-white px-6 py-4 rounded-lg font-bold border-2 border-blue-500">
        <div className="text-gray-400 text-xs uppercase">Lap</div>
        <div className="text-2xl text-blue-400">{lapCount}</div>
        <div className="text-xs text-gray-300 mt-2">Checkpoints: {checkpointsPassed}/8</div>
      </div>

      {/* Time display */}
      <div className="absolute top-8 right-8 bg-black/70 text-white px-6 py-4 rounded-lg font-bold border-2 border-yellow-500">
        <div className="text-gray-400 text-xs uppercase">Time</div>
        <div className="text-2xl text-yellow-400">{lapTime}s</div>
      </div>

      {/* Leaderboard - Best Times */}
      <div className="absolute top-1/2 right-8 transform -translate-y-1/2 bg-black/80 text-white px-4 py-3 rounded-lg font-bold border-2 border-cyan-500 max-w-xs">
        <div className="text-cyan-400 text-sm mb-2">🏆 BEST TIMES</div>
        <div className="space-y-1 text-xs">
          <div className="flex justify-between gap-2">
            <span>🔵 Circular:</span>
            <span className="text-green-400">--:--</span>
          </div>
          <div className="flex justify-between gap-2">
            <span>🟡 Figure-8:</span>
            <span className="text-green-400">--:--</span>
          </div>
          <div className="flex justify-between gap-2">
            <span>🔴 Street:</span>
            <span className="text-green-400">--:--</span>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="absolute top-8 left-1/2 transform -translate-x-1/2 bg-black/70 text-white px-4 py-3 rounded-lg text-sm border-2 border-green-500">
        <div className="font-bold text-green-400 mb-2">🏎️ RACING CONTROLS</div>
        <div className="text-xs space-y-1">
          <div><span className="text-green-300">W/↑</span> Forward • <span className="text-green-300">S/↓</span> Reverse</div>
          <div><span className="text-green-300">A/←</span> Turn Left • <span className="text-green-300">D/→</span> Turn Right</div>
          <div><span className="text-yellow-300">SPACE</span> NITRO BOOST • <span className="text-orange-300">🟡 Collect</span> Power-ups</div>
        </div>
      </div>
    </div>
  );
}

export function CarGame() {
  return (
    <>
      <CarGameScene />
      {/* HUD is rendered inside CarGameScene via useFrame */}
    </>
  );
}

export { CarGameScene };
