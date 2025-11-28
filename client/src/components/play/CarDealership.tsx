import { Canvas } from "@react-three/fiber";
import { Suspense, useState } from "react";
import { useGLTF, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { useCarDealership, DealershipCar } from "@/lib/stores/useCarDealership";

function CarModel({ modelPath }: { modelPath: string }) {
  try {
    const { scene } = useGLTF(modelPath);
    return <primitive object={scene.clone()} scale={2} />;
  } catch {
    // Fallback placeholder car while model loads
    return (
      <group>
        <mesh position={[0, 0.5, 0]}>
          <boxGeometry args={[2, 1, 4]} />
          <meshStandardMaterial color="#FF4444" />
        </mesh>
        <mesh position={[-0.8, 0, -1]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.4, 0.4, 0.4, 16]} />
          <meshStandardMaterial color="#333333" />
        </mesh>
        <mesh position={[0.8, 0, -1]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.4, 0.4, 0.4, 16]} />
          <meshStandardMaterial color="#333333" />
        </mesh>
        <mesh position={[-0.8, 0, 1]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.4, 0.4, 0.4, 16]} />
          <meshStandardMaterial color="#333333" />
        </mesh>
        <mesh position={[0.8, 0, 1]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.4, 0.4, 0.4, 16]} />
          <meshStandardMaterial color="#333333" />
        </mesh>
      </group>
    );
  }
}

function DealershipScene({ selectedCar }: { selectedCar: DealershipCar | null }) {
  return (
    <Canvas camera={{ position: [7, 4, 10], fov: 50 }}>
      {/* Premium lighting setup */}
      <ambientLight intensity={0.9} color="#ffffff" />
      <directionalLight position={[15, 15, 8]} intensity={1.2} castShadow color="#fff9e6" />
      <directionalLight position={[-15, 8, -5]} intensity={0.6} color="#e6f2ff" />
      <pointLight position={[0, 8, 0]} intensity={0.8} color="#ffffff" />
      
      {/* Background gradient */}
      <color attach="background" args={["#0f1419"]} />
      
      {/* Elegant showroom floor - white marble effect */}
      <mesh position={[0, -2, 0]} scale={[30, 1, 30]} receiveShadow>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial 
          color="#f5f5f5" 
          metalness={0.3}
          roughness={0.2}
        />
      </mesh>

      {/* Floor glossy accent strip */}
      <mesh position={[0, -1.95, 0]} scale={[30, 0.1, 2]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial 
          color="#d4af37"
          metalness={0.8}
          roughness={0.1}
        />
      </mesh>

      {/* Back wall - gradient effect with panels */}
      <mesh position={[0, 3, -15]} scale={[30, 8, 0.5]} receiveShadow>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#1a1f2e" />
      </mesh>

      {/* Left wall - dark accent */}
      <mesh position={[-15, 3, 0]} scale={[0.5, 8, 30]} receiveShadow>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#151a24" />
      </mesh>

      {/* Right wall - dark accent */}
      <mesh position={[15, 3, 0]} scale={[0.5, 8, 30]} receiveShadow>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#151a24" />
      </mesh>

      {/* Premium ceiling light */}
      <mesh position={[0, 9, 0]} scale={[30, 1, 30]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshBasicMaterial color="#ffffff" intensity={0.2} />
      </mesh>

      {/* Display car */}
      {selectedCar && (
        <Suspense fallback={null}>
          <group position={[0, 0, 0]} castShadow>
            <CarModel modelPath={selectedCar.modelPath} />
          </group>
        </Suspense>
      )}

      <OrbitControls autoRotate autoRotateSpeed={2} />
    </Canvas>
  );
}

export function CarDealership() {
  const { balance, inventory, selectedCar, buyCar, selectCar, ownedCars } = useCarDealership();
  const [showDetails, setShowDetails] = useState(false);
  
  const selected = inventory.find((c) => c.id === selectedCar) || inventory[0];

  const handleBuy = () => {
    if (balance >= selected.price && !ownedCars.includes(selected.id)) {
      buyCar(selected.id);
    }
  };

  return (
    <div className="w-full h-full bg-gradient-to-br from-slate-950 via-slate-900 to-black flex">
      {/* 3D Showroom */}
      <div className="flex-1 relative overflow-hidden">
        <DealershipScene selectedCar={selected} />
        
        {/* Premium Dealership Logo */}
        <div className="absolute top-6 left-6 z-10">
          <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 px-6 py-3 rounded-lg shadow-lg border border-yellow-400/50">
            <div className="text-slate-900 font-bold text-xl">🏎️ ELITE MOTORS</div>
            <div className="text-slate-800 text-xs font-semibold">PREMIUM AUTOMOTIVE</div>
          </div>
        </div>

        {/* Ambient glow effect */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/30 to-transparent"></div>
      </div>

      {/* Inventory & Details Panel */}
      <div className="w-96 bg-gradient-to-b from-slate-800/98 to-slate-900/98 border-l border-yellow-500/20 flex flex-col overflow-hidden shadow-2xl">
        {/* Balance - Premium Header */}
        <div className="bg-gradient-to-r from-yellow-600 via-yellow-500 to-orange-500 p-6 border-b border-yellow-400/30 shadow-lg">
          <div className="text-slate-900 text-xs uppercase font-bold tracking-wider">Account Balance</div>
          <div className="text-4xl font-bold text-slate-900 mt-1">
            ${(balance / 1000).toFixed(1)}K
          </div>
          <div className="text-slate-800 text-xs font-semibold mt-1">Available to spend</div>
        </div>

        {/* Inventory List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
          <div className="text-yellow-300 font-bold mb-4 text-sm uppercase tracking-wide">🚗 Available Inventory</div>
          {inventory.map((car) => (
            <button
              key={car.id}
              onClick={() => selectCar(car.id)}
              className={`w-full p-3.5 rounded-lg transition text-left border-2 ${
                selectedCar === car.id
                  ? 'bg-gradient-to-r from-yellow-500/30 to-orange-500/30 border-yellow-400 shadow-lg'
                  : 'bg-slate-700/50 hover:bg-slate-600/50 border-slate-600/50 hover:border-slate-500'
              }`}
            >
              <div className="flex justify-between items-start">
                <div>
                  <div className="font-bold text-white">{car.name}</div>
                  <div className="text-xs text-gray-400 capitalize font-medium">{car.type}</div>
                </div>
                <div className="text-yellow-400 font-bold text-right text-sm">
                  ${(car.price / 1000).toFixed(0)}K
                </div>
              </div>
              {ownedCars.includes(car.id) && (
                <div className="text-xs text-green-400 mt-1 font-semibold">✓ Owned</div>
              )}
            </button>
          ))}
        </div>

        {/* Selected Car Details */}
        <div className="p-5 border-t border-yellow-500/20 bg-gradient-to-b from-slate-800/50 to-slate-900/50">
          <div className="mb-4">
            <div className="text-yellow-300 font-bold mb-2 text-lg">{selected.name}</div>
            <div className="text-gray-300 text-xs leading-relaxed">{selected.description}</div>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-5 text-xs">
            <div className="bg-slate-700/50 p-3 rounded-lg border border-slate-600/50">
              <div className="text-gray-400 font-semibold uppercase text-xs">Type</div>
              <div className="text-white font-bold capitalize mt-1">{selected.type}</div>
            </div>
            <div className="bg-slate-700/50 p-3 rounded-lg border border-slate-600/50">
              <div className="text-gray-400 font-semibold uppercase text-xs">Price</div>
              <div className="text-yellow-300 font-bold mt-1">${(selected.price / 1000).toFixed(0)}K</div>
            </div>
          </div>

          {!ownedCars.includes(selected.id) ? (
            <button
              onClick={handleBuy}
              disabled={balance < selected.price}
              className={`w-full py-3 rounded-lg font-bold transition duration-200 ${
                balance >= selected.price
                  ? 'bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-slate-900 shadow-lg hover:shadow-xl'
                  : 'bg-gray-700/50 text-gray-500 cursor-not-allowed'
              }`}
            >
              {balance >= selected.price ? `🛒 PURCHASE - $${(selected.price / 1000).toFixed(0)}K` : 'Insufficient Funds'}
            </button>
          ) : (
            <button
              disabled
              className="w-full py-3 rounded-lg font-bold bg-gradient-to-r from-green-600 to-emerald-600 text-white"
            >
              ✓ Already Owned
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default CarDealership;
