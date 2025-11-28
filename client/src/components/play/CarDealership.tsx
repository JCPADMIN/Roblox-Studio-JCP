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
    <Canvas camera={{ position: [5, 3, 8], fov: 50 }}>
      <ambientLight intensity={0.8} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <directionalLight position={[-10, -10, -5]} intensity={0.4} />
      
      {/* Showroom floor */}
      <mesh position={[0, -2, 0]} scale={[20, 1, 20]} receiveShadow>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#333333" />
      </mesh>

      {/* Walls */}
      <mesh position={[0, 3, -10]} scale={[20, 6, 1]} receiveShadow>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>

      {/* Lighting box */}
      <mesh position={[0, 5, 0]}>
        <boxGeometry args={[20, 0.5, 20]} />
        <meshBasicMaterial color="#ffffff" />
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
    <div className="w-full h-full bg-gradient-to-br from-slate-900 to-slate-950 flex">
      {/* 3D Showroom */}
      <div className="flex-1 relative">
        <DealershipScene selectedCar={selected} />
        
        {/* Dealership Logo */}
        <div className="absolute top-4 left-4 bg-black/70 px-4 py-2 rounded-lg">
          <div className="text-yellow-400 font-bold text-lg">🏎️ ELITE MOTORS</div>
          <div className="text-gray-300 text-xs">Premium Car Dealership</div>
        </div>
      </div>

      {/* Inventory & Details Panel */}
      <div className="w-96 bg-slate-800/95 border-l border-slate-700 flex flex-col overflow-hidden">
        {/* Balance */}
        <div className="bg-gradient-to-r from-purple-900 to-indigo-900 p-4 border-b border-slate-700">
          <div className="text-gray-300 text-xs uppercase">Account Balance</div>
          <div className="text-3xl font-bold text-yellow-400">
            ${(balance / 1000).toFixed(1)}K
          </div>
        </div>

        {/* Inventory List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          <div className="text-white font-bold mb-4">Available Inventory</div>
          {inventory.map((car) => (
            <button
              key={car.id}
              onClick={() => selectCar(car.id)}
              className={`w-full p-3 rounded-lg transition text-left ${
                selectedCar === car.id
                  ? 'bg-cyan-600/70 border-2 border-cyan-400'
                  : 'bg-slate-700 hover:bg-slate-600 border border-slate-600'
              }`}
            >
              <div className="flex justify-between items-start">
                <div>
                  <div className="font-bold text-white">{car.name}</div>
                  <div className="text-xs text-gray-300 capitalize">{car.type}</div>
                </div>
                <div className="text-green-400 font-bold text-right">
                  ${(car.price / 1000).toFixed(0)}K
                </div>
              </div>
              {ownedCars.includes(car.id) && (
                <div className="text-xs text-yellow-300 mt-1">✓ Owned</div>
              )}
            </button>
          ))}
        </div>

        {/* Selected Car Details */}
        <div className="p-4 border-t border-slate-700 bg-slate-900/50">
          <div className="mb-4">
            <div className="text-yellow-400 font-bold mb-2">{selected.name}</div>
            <div className="text-gray-300 text-sm">{selected.description}</div>
          </div>

          <div className="grid grid-cols-2 gap-2 mb-4 text-xs">
            <div className="bg-slate-800 p-2 rounded">
              <div className="text-gray-400">Type</div>
              <div className="text-white font-bold capitalize">{selected.type}</div>
            </div>
            <div className="bg-slate-800 p-2 rounded">
              <div className="text-gray-400">Price</div>
              <div className="text-green-400 font-bold">${(selected.price / 1000).toFixed(0)}K</div>
            </div>
          </div>

          {!ownedCars.includes(selected.id) ? (
            <button
              onClick={handleBuy}
              disabled={balance < selected.price}
              className={`w-full py-3 rounded-lg font-bold transition ${
                balance >= selected.price
                  ? 'bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white'
                  : 'bg-gray-700 text-gray-500 cursor-not-allowed'
              }`}
            >
              {balance >= selected.price ? `BUY - $${(selected.price / 1000).toFixed(0)}K` : 'Insufficient Funds'}
            </button>
          ) : (
            <button
              disabled
              className="w-full py-3 rounded-lg font-bold bg-yellow-600/50 text-yellow-200"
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
