import { useRef, useEffect } from "react";
import { useThree, useFrame } from "@react-three/fiber";
import { OrbitControls, Grid, TransformControls } from "@react-three/drei";
import { useStudio, WorldObject } from "@/lib/stores/useStudio";
import * as THREE from "three";

function SceneObject({ object, isSelected }: { object: WorldObject; isSelected: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const { selectObject, currentTool, updateObject } = useStudio();
  
  const handleClick = (e: any) => {
    e.stopPropagation();
    selectObject(object.id);
  };
  
  const geometry = (() => {
    switch (object.type) {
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
      default:
        return <boxGeometry args={[1, 1, 1]} />;
    }
  })();
  
  return (
    <group>
      <mesh
        ref={meshRef}
        position={object.position}
        rotation={object.rotation.map(r => r * Math.PI / 180) as [number, number, number]}
        scale={object.scale}
        onClick={handleClick}
        castShadow
        receiveShadow
      >
        {geometry}
        <meshStandardMaterial color={object.color} />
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
        <mesh
          position={object.position}
          rotation={object.rotation.map(r => r * Math.PI / 180) as [number, number, number]}
          scale={object.scale.map(s => s * 1.02) as [number, number, number]}
        >
          {geometry}
          <meshBasicMaterial color="#00aaff" wireframe />
        </mesh>
      )}
    </group>
  );
}

function ClickHandler() {
  const { raycaster, camera, mouse, scene } = useThree();
  const { currentTool, objectToAdd, addObject, selectObject } = useStudio();
  const groundRef = useRef<THREE.Mesh>(null);
  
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
          addObject(objectToAdd, [
            Math.round(intersectPoint.x),
            1,
            Math.round(intersectPoint.z)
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

export function StudioScene() {
  const { objects, selectedObjectId, selectObject, currentTool } = useStudio();
  const controlsRef = useRef<any>(null);
  
  const handlePointerMissed = () => {
    if (currentTool === "select") {
      selectObject(null);
    }
  };
  
  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight
        position={[50, 50, 25]}
        intensity={1}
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
