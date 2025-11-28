import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense, useRef, useState, useEffect } from "react";
import * as THREE from "three";
import { generateCity, CityData } from "@/lib/games/cityGenerator";

interface CitySceneProps {
  cityData: CityData;
}

function CitySceneContent({ cityData }: CitySceneProps) {
  const carRef = useRef<THREE.Group>(null);
  const [carPos, setCarPos] = useState<[number, number, number]>([0, 1, 0]);
  const [carVel, setCarVel] = useState<[number, number, number]>([0, 0, 0]);
  const [carRot, setCarRot] = useState(0);
  const [cameraAngle, setCameraAngle] = useState(0);
  const { camera } = useThree();
  const keysPressed = useRef<Record<string, boolean>>({});

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      keysPressed.current[e.key.toLowerCase()] = true;
    };
    const handleKeyUp = (e: KeyboardEvent) => {
      keysPressed.current[e.key.toLowerCase()] = false;
    };
    
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, []);

  useFrame(() => {
    if (!carRef.current) return;

    // Car controls (WASD only)
    const keys = keysPressed.current;
    let acc = 0;
    let steering = 0;

    if (keys["w"]) acc = 0.3;
    if (keys["s"]) acc = -0.15;
    if (keys["a"]) steering = 0.05;
    if (keys["d"]) steering = -0.05;

    // Camera rotation (arrow keys)
    let cameraRotSpeed = 0;
    if (keys["arrowleft"]) cameraRotSpeed = 0.05;
    if (keys["arrowright"]) cameraRotSpeed = -0.05;

    // Arrow keys also work for forward/reverse (up/down)
    if (keys["arrowup"]) acc = 0.3;
    if (keys["arrowdown"]) acc = -0.15;

    // Update camera angle
    setCameraAngle((prev) => prev + cameraRotSpeed);

    // Update car physics
    setCarVel((prev) => {
      let speed = Math.sqrt(prev[0] ** 2 + prev[2] ** 2);
      speed = Math.min(speed + acc, 0.5);
      speed *= 0.95; // Friction
      return [
        Math.sin(carRot) * speed,
        prev[1],
        Math.cos(carRot) * speed
      ];
    });

    setCarRot((prev) => prev + steering * (Math.sqrt(carVel[0] ** 2 + carVel[2] ** 2) / 0.5));

    // Update position
    setCarPos((prev) => {
      const newX = Math.max(-120, Math.min(120, prev[0] + carVel[0]));
      const newZ = Math.max(-120, Math.min(120, prev[2] + carVel[2]));
      return [newX, 1, newZ];
    });

    // Update car visual and camera
    if (carRef.current) {
      carRef.current.position.set(carPos[0], carPos[1], carPos[2]);
      carRef.current.rotation.y = carRot;

      // Camera orbits around car with arrow key rotation
      const baseAngle = carRot + Math.PI / 2;
      const finalAngle = baseAngle + cameraAngle;
      
      camera.position.lerp(
        new THREE.Vector3(carPos[0] + Math.sin(finalAngle) * 8, carPos[1] + 6, carPos[2] + Math.cos(finalAngle) * 8),
        0.1
      );
      camera.lookAt(carPos[0], carPos[1] + 1, carPos[2]);
    }
  });

  return (
    <>
      <ambientLight intensity={0.9} />
      <directionalLight position={[50, 50, 30]} intensity={1} castShadow />
      <color attach="background" args={["#87CEEB"]} />

      {/* Ground */}
      <mesh position={[0, -1, 0]} scale={[300, 1, 300]} receiveShadow>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#90EE90" />
      </mesh>

      {/* Roads */}
      {cityData.roads.map((road, idx) => (
        <mesh key={`road_${idx}`} position={road.position} scale={road.scale} receiveShadow>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color={road.color} />
        </mesh>
      ))}

      {/* Buildings */}
      {cityData.buildings.map((building) => (
        <group key={building.id} position={building.position}>
          {/* Main building body */}
          <mesh scale={building.scale} castShadow receiveShadow>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color={building.color} roughness={0.7} metalness={0.1} />
          </mesh>
          
          {/* Roof */}
          <mesh position={[0, building.scale[1] / 2 + 0.2, 0]} scale={[building.scale[0], 0.4, building.scale[2]]} castShadow>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color={building.roofColor} roughness={0.8} />
          </mesh>
          
          {/* Windows on front face */}
          {Array.from({ length: building.windowsPerSide }).map((_, wIdx) => {
            const winY = (wIdx + 0.5) * (building.scale[1] / building.windowsPerSide) - building.scale[1] / 2 + 0.3;
            return (
              <mesh
                key={`win_front_${wIdx}`}
                position={[0, winY, building.scale[2] / 2 + 0.1]}
                castShadow
              >
                <boxGeometry args={[0.6, 0.6, 0.1]} />
                <meshStandardMaterial color={building.windowColor} emissive={building.windowColor} emissiveIntensity={0.3} metalness={0.8} />
              </mesh>
            );
          })}
          
          {/* Windows on back face */}
          {Array.from({ length: building.windowsPerSide }).map((_, wIdx) => {
            const winY = (wIdx + 0.5) * (building.scale[1] / building.windowsPerSide) - building.scale[1] / 2 + 0.3;
            return (
              <mesh
                key={`win_back_${wIdx}`}
                position={[0, winY, -building.scale[2] / 2 - 0.1]}
                castShadow
              >
                <boxGeometry args={[0.6, 0.6, 0.1]} />
                <meshStandardMaterial color={building.windowColor} emissive={building.windowColor} emissiveIntensity={0.3} metalness={0.8} />
              </mesh>
            );
          })}
          
          {/* Windows on right face */}
          {Array.from({ length: building.windowsPerSide }).map((_, wIdx) => {
            const winY = (wIdx + 0.5) * (building.scale[1] / building.windowsPerSide) - building.scale[1] / 2 + 0.3;
            return (
              <mesh
                key={`win_right_${wIdx}`}
                position={[building.scale[0] / 2 + 0.1, winY, 0]}
                castShadow
              >
                <boxGeometry args={[0.1, 0.6, 0.6]} />
                <meshStandardMaterial color={building.windowColor} emissive={building.windowColor} emissiveIntensity={0.3} metalness={0.8} />
              </mesh>
            );
          })}
          
          {/* Windows on left face */}
          {Array.from({ length: building.windowsPerSide }).map((_, wIdx) => {
            const winY = (wIdx + 0.5) * (building.scale[1] / building.windowsPerSide) - building.scale[1] / 2 + 0.3;
            return (
              <mesh
                key={`win_left_${wIdx}`}
                position={[-building.scale[0] / 2 - 0.1, winY, 0]}
                castShadow
              >
                <boxGeometry args={[0.1, 0.6, 0.6]} />
                <meshStandardMaterial color={building.windowColor} emissive={building.windowColor} emissiveIntensity={0.3} metalness={0.8} />
              </mesh>
            );
          })}
          
          {/* Door on front face */}
          <mesh position={[0, -building.scale[1] / 2 + 1, building.scale[2] / 2 + 0.1]} castShadow>
            <boxGeometry args={[0.5, 2, 0.1]} />
            <meshStandardMaterial color={building.doorColor} roughness={0.6} />
          </mesh>
          
          {/* Balconies if enabled */}
          {building.hasBalconies && Array.from({ length: Math.floor(building.windowsPerSide / 2) }).map((_, bIdx) => {
            const balconyY = (bIdx * 2 + 1.5) * (building.scale[1] / building.windowsPerSide) - building.scale[1] / 2 + 0.3;
            return (
              <mesh
                key={`balcony_${bIdx}`}
                position={[0, balconyY, building.scale[2] / 2 + 0.3]}
                castShadow
                receiveShadow
              >
                <boxGeometry args={[building.scale[0] - 1, 0.2, 0.6]} />
                <meshStandardMaterial color="#8B8B7A" roughness={0.7} metalness={0.2} />
              </mesh>
            );
          })}
        </group>
      ))}

      {/* Player car */}
      <group ref={carRef} castShadow>
        {/* Body */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[2, 1, 4]} />
          <meshStandardMaterial color="#FF0000" />
        </mesh>
        {/* Cabin */}
        <mesh position={[0, 0.8, -0.5]}>
          <boxGeometry args={[1.6, 0.8, 1.5]} />
          <meshStandardMaterial color="#DD0000" />
        </mesh>
        {/* Wheels */}
        <mesh position={[-0.8, -0.5, -1]}>
          <cylinderGeometry args={[0.4, 0.4, 0.4, 16]} />
          <meshStandardMaterial color="#222222" />
        </mesh>
        <mesh position={[0.8, -0.5, -1]}>
          <cylinderGeometry args={[0.4, 0.4, 0.4, 16]} />
          <meshStandardMaterial color="#222222" />
        </mesh>
        <mesh position={[-0.8, -0.5, 1]}>
          <cylinderGeometry args={[0.4, 0.4, 0.4, 16]} />
          <meshStandardMaterial color="#222222" />
        </mesh>
        <mesh position={[0.8, -0.5, 1]}>
          <cylinderGeometry args={[0.4, 0.4, 0.4, 16]} />
          <meshStandardMaterial color="#222222" />
        </mesh>
      </group>
    </>
  );
}

export function DrivableCity() {
  const [cityData] = useState(() => generateCity());

  return (
    <div className="w-full h-full bg-gradient-to-b from-blue-300 to-blue-100 relative">
      <Canvas camera={{ position: [0, 8, 15], fov: 60 }}>
        <CitySceneContent cityData={cityData} />
      </Canvas>

      {/* HUD */}
      <div className="absolute top-6 left-6 bg-black/70 text-white px-6 py-4 rounded-lg font-bold z-10">
        <div className="text-yellow-400 text-xl mb-3">🚗 CITY DRIVE</div>
        <div className="text-sm space-y-1">
          <div><span className="text-green-300">W/↑</span> Forward • <span className="text-green-300">S/↓</span> Reverse</div>
          <div><span className="text-green-300">A</span> Turn Left • <span className="text-green-300">D</span> Turn Right</div>
          <div><span className="text-cyan-300">←/→</span> Rotate Camera</div>
          <div className="text-xs text-gray-300 mt-2">Explore the city!</div>
        </div>
      </div>

      {/* Speed display */}
      <div className="absolute bottom-8 left-8 bg-black/70 text-white px-6 py-4 rounded-lg font-bold border-2 border-red-500 z-10">
        <div className="text-gray-400 text-xs uppercase">Speed</div>
        <div className="text-3xl text-red-400">0 km/h</div>
      </div>
    </div>
  );
}

export default DrivableCity;
