import { useRef, useEffect, useMemo, Suspense } from "react";
import { useThree } from "@react-three/fiber";
import { OrbitControls, Grid, TransformControls, Sky, useTexture } from "@react-three/drei";
import { useStudio, WorldObject, SkyboxType } from "@/lib/stores/useStudio";
import * as THREE from "three";

function createStairsGeometry(): THREE.BufferGeometry {
  const steps = 6;
  const stepHeight = 1 / steps;
  const stepDepth = 1 / steps;
  
  const geometry = new THREE.BoxGeometry(1, 1, 1);
  const positions: number[] = [];
  const normals: number[] = [];
  const indices: number[] = [];
  
  for (let i = 0; i < steps; i++) {
    const y = -0.5 + stepHeight * i + stepHeight / 2;
    const z = -0.5 + stepDepth * i + stepDepth / 2;
    const height = stepHeight;
    const depth = 1 - stepDepth * i;
    
    const box = new THREE.BoxGeometry(1, height, depth);
    box.translate(0, y + height / 2, z + depth / 2 - 0.5);
    
    const posAttr = box.getAttribute('position');
    const normAttr = box.getAttribute('normal');
    const idxAttr = box.getIndex();
    
    const offset = positions.length / 3;
    
    for (let j = 0; j < posAttr.count; j++) {
      positions.push(posAttr.getX(j), posAttr.getY(j), posAttr.getZ(j));
      normals.push(normAttr.getX(j), normAttr.getY(j), normAttr.getZ(j));
    }
    
    if (idxAttr) {
      for (let j = 0; j < idxAttr.count; j++) {
        indices.push(idxAttr.getX(j) + offset);
      }
    }
  }
  
  const mergedGeometry = new THREE.BufferGeometry();
  mergedGeometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  mergedGeometry.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  mergedGeometry.setIndex(indices);
  
  return mergedGeometry;
}

function ObjectGeometry({ type }: { type: string }) {
  const stairsGeometry = useMemo(() => createStairsGeometry(), []);
  
  switch (type) {
    case "cube":
      return <boxGeometry args={[1, 1, 1]} />;
    case "sphere":
      return <sphereGeometry args={[0.5, 32, 32]} />;
    case "cylinder":
      return <cylinderGeometry args={[0.5, 0.5, 1, 32]} />;
    case "platform":
      return <boxGeometry args={[1, 1, 1]} />;
    case "wedge":
      return <coneGeometry args={[0.5, 1, 4]} />;
    case "ramp":
      return <boxGeometry args={[1, 1, 1]} />;
    case "stairs":
      return <primitive object={stairsGeometry} attach="geometry" />;
    case "arch":
      return <torusGeometry args={[0.5, 0.15, 16, 32, Math.PI]} />;
    case "spawn":
      return <cylinderGeometry args={[0.5, 0.5, 0.1, 32]} />;
    case "torus":
      return <torusGeometry args={[0.35, 0.15, 16, 32]} />;
    case "model":
      return <boxGeometry args={[1, 1, 1]} />;
    case "folder":
      return <boxGeometry args={[0.5, 0.5, 0.5]} />;
    case "cone":
      return <coneGeometry args={[0.5, 1, 32]} />;
    case "seat":
      return <boxGeometry args={[0.6, 0.8, 0.6]} />;
    case "driverSeat":
      return <boxGeometry args={[0.6, 0.8, 0.6]} />;
    case "wheel":
      return <cylinderGeometry args={[0.5, 0.5, 0.3, 32]} />;
    case "engine":
      return <boxGeometry args={[0.8, 0.6, 1.2]} />;
    case "door":
      return <boxGeometry args={[0.4, 1.2, 0.1]} />;
    default:
      return <boxGeometry args={[1, 1, 1]} />;
  }
}

function SceneObject({ object, isSelected }: { object: WorldObject; isSelected: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const { selectObject, currentTool, updateObject } = useStudio();
  
  // Load grass texture for baseplate
  const grassTexture = useMemo(() => {
    try {
      const tex = useTexture("/textures/grass.png");
      tex.magFilter = THREE.NearestFilter;
      tex.minFilter = THREE.NearestFilter;
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      return tex;
    } catch (e) {
      return null;
    }
  }, []);
  
  const handleClick = (e: any) => {
    e.stopPropagation();
    selectObject(object.id);
  };
  
  const rotation = (object.rotation && object.rotation.length === 3)
    ? object.rotation.map(r => r * Math.PI / 180) as [number, number, number]
    : [0, 0, 0] as [number, number, number];
  
  const rampRotation: [number, number, number] = object.type === "ramp" 
    ? [rotation[0] - Math.PI / 6, rotation[1], rotation[2]]
    : rotation;
  
  const isBaseplate = object.id === "baseplate";
  const usesTexture = object.type === "platform" && isBaseplate && grassTexture;
  
  return (
    <group>
      <mesh
        ref={meshRef}
        position={object.position}
        rotation={object.type === "ramp" ? rampRotation : rotation}
        scale={object.scale}
        onClick={handleClick}
        castShadow
        receiveShadow
      >
        <ObjectGeometry type={object.type} />
        {usesTexture ? (
          <meshStandardMaterial 
            map={grassTexture}
            roughness={0.8}
            metalness={0}
            emissive={isSelected ? "#0088ff" : undefined}
            emissiveIntensity={isSelected ? 0.5 : 0}
          />
        ) : (
          <meshStandardMaterial 
            color={object.color} 
            emissive={isSelected ? "#0088ff" : (object.type === "spawn" ? object.color : (object.type === "driverSeat" ? "#ff6600" : undefined))}
            emissiveIntensity={isSelected ? 0.5 : (["spawn", "driverSeat"].includes(object.type) ? 0.3 : 0)}
            roughness={object.roughness ?? 0.7}
            metalness={object.metalness ?? (object.type === "spawn" ? 0.3 : (object.type === "wheel" ? 0.8 : 0))}
            transparent={object.transparency ? object.transparency > 0 : false}
            opacity={1 - (object.transparency ?? 0)}
          />
        )}
      </mesh>
      
      {isSelected && meshRef.current && (currentTool === "move" || currentTool === "rotate" || currentTool === "scale") && (
        <TransformControls
          object={meshRef.current}
          mode={currentTool === "move" ? "translate" : currentTool}
          onObjectChange={() => {
            if (meshRef.current) {
              const pos = meshRef.current.position;
              const rot = meshRef.current.rotation;
              const scale = meshRef.current.scale;
              
              updateObject(object.id, {
                position: [pos.x, pos.y, pos.z],
                rotation: [
                  rot.x * 180 / Math.PI,
                  rot.y * 180 / Math.PI,
                  rot.z * 180 / Math.PI
                ],
                scale: [scale.x, scale.y, scale.z]
              });
            }
          }}
        />
      )}
      
      {isSelected && (
        <>
          {/* Thick cyan wireframe outline - outer glow */}
          <mesh
            position={object.position}
            rotation={object.type === "ramp" ? rampRotation : rotation}
            scale={object.scale.map(s => s * 1.15) as [number, number, number]}
          >
            <ObjectGeometry type={object.type} />
            <meshBasicMaterial color="#00ffff" wireframe transparent opacity={0.9} />
          </mesh>
          
          {/* Medium cyan outline */}
          <mesh
            position={object.position}
            rotation={object.type === "ramp" ? rampRotation : rotation}
            scale={object.scale.map(s => s * 1.08) as [number, number, number]}
          >
            <ObjectGeometry type={object.type} />
            <meshBasicMaterial color="#0099ff" wireframe transparent opacity={0.6} />
          </mesh>
          
          {/* Bright selection edges box */}
          <mesh
            position={object.position}
            rotation={object.type === "ramp" ? rampRotation : rotation}
            scale={object.scale}
          >
            <boxGeometry args={[1.01, 1.01, 1.01]} />
            <meshBasicMaterial color="#00ffff" wireframe transparent opacity={0.5} />
          </mesh>
        </>
      )}
    </group>
  );
}

function ClickHandler() {
  const { raycaster, camera, mouse } = useThree();
  const { currentTool, objectToAdd, addObject } = useStudio();
  
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (event.button !== 0) return;
      
      const canvas = document.querySelector('canvas');
      if (!canvas) return;
      
      const rect = canvas.getBoundingClientRect();
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      
      raycaster.setFromCamera(mouse, camera);
      
      if (currentTool === "add") {
        const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
        const intersectPoint = new THREE.Vector3();
        raycaster.ray.intersectPlane(plane, intersectPoint);
        
        if (intersectPoint) {
          // Grid snap to 1 unit
          const snapSize = 1;
          const snappedX = Math.round(intersectPoint.x / snapSize) * snapSize;
          const snappedZ = Math.round(intersectPoint.z / snapSize) * snapSize;
          
          addObject(objectToAdd, [
            snappedX,
            1,
            snappedZ
          ]);
        }
      }
    };
    
    const canvas = document.querySelector('canvas');
    if (canvas) {
      canvas.addEventListener('click', handleClick);
      return () => canvas.removeEventListener('click', handleClick);
    }
  }, [currentTool, objectToAdd, addObject, raycaster, camera, mouse]);
  
  return null;
}

function getSkyboxProps(skybox: SkyboxType) {
  switch (skybox) {
    case "day":
      return { sunPosition: [100, 100, 50] as [number, number, number] };
    case "sunset":
      return { sunPosition: [100, 10, 50] as [number, number, number] };
    case "night":
      return { sunPosition: [-100, -20, 50] as [number, number, number] };
    case "dawn":
      return { sunPosition: [100, 5, 50] as [number, number, number] };
    default:
      return { sunPosition: [100, 100, 50] as [number, number, number] };
  }
}

export function StudioScene() {
  const { objects, selectedObjectId, selectObject, currentTool, worldSettings } = useStudio();
  const controlsRef = useRef<any>(null);
  const cameraRef = useRef<THREE.Camera>(null);
  
  const handlePointerMissed = () => {
    if (currentTool === "select") {
      selectObject(null);
    }
  };
  
  const frameSelected = () => {
    if (!selectedObjectId || !controlsRef.current) return;
    
    const selected = objects.find(o => o.id === selectedObjectId);
    if (!selected) return;
    
    const targetPos = new THREE.Vector3(...selected.position);
    const camera = controlsRef.current.object;
    const distance = Math.max(
      Math.max(...selected.scale) * 3,
      5
    );
    
    const direction = new THREE.Vector3(1, 0.5, 1).normalize();
    camera.position.copy(targetPos.clone().add(direction.multiplyScalar(distance)));
    controlsRef.current.target = targetPos;
    controlsRef.current.update();
  };
  
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'f' || e.key === 'F') {
        frameSelected();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedObjectId, objects]);
  
  const skyProps = getSkyboxProps(worldSettings.skybox);
  
  return (
    <>
      <Sky {...skyProps} />
      
      <ambientLight intensity={worldSettings.ambientIntensity} />
      <directionalLight
        position={worldSettings.sunPosition}
        intensity={worldSettings.sunIntensity}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-50}
        shadow-camera-right={50}
        shadow-camera-top={50}
        shadow-camera-bottom={-50}
      />
      <hemisphereLight args={["#87CEEB", "#3d8c40", 0.3]} />
      
      <OrbitControls
        ref={controlsRef}
        makeDefault
        enableDamping
        dampingFactor={0.1}
        rotateSpeed={0.5}
        panSpeed={0.8}
        zoomSpeed={1}
        mouseButtons={{
          LEFT: undefined,
          MIDDLE: THREE.MOUSE.PAN,
          RIGHT: THREE.MOUSE.ROTATE
        }}
      />
      
      <Grid
        args={[100, 100]}
        cellSize={1}
        cellThickness={0.5}
        cellColor="#444466"
        sectionSize={5}
        sectionThickness={1}
        sectionColor="#6666aa"
        fadeDistance={100}
        position={[0, 0.01, 0]}
      />
      
      <group onPointerMissed={handlePointerMissed}>
        {objects.map((obj) => (
          <SceneObject
            key={obj.id}
            object={obj}
            isSelected={obj.id === selectedObjectId}
          />
        ))}
      </group>
      
      <ClickHandler />
    </>
  );
}
