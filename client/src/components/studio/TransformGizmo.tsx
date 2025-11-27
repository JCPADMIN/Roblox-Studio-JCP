import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

export function TransformGizmo({ position }: { position: [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (groupRef.current) {
      // Face camera
      groupRef.current.lookAt(0, 0, 0);
      groupRef.current.rotation.order = "YXZ";
    }
  });

  return (
    <group ref={groupRef} position={position} scale={0.5}>
      {/* X Axis (Red) */}
      <mesh position={[0.5, 0, 0]}>
        <boxGeometry args={[1, 0.1, 0.1]} />
        <meshBasicMaterial color="#ff6b6b" />
      </mesh>
      <mesh position={[1, 0, 0]}>
        <coneGeometry args={[0.15, 0.2, 8]} rotation-z={Math.PI / 2} />
        <meshBasicMaterial color="#ff6b6b" />
      </mesh>

      {/* Y Axis (Green) */}
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[0.1, 1, 0.1]} />
        <meshBasicMaterial color="#51cf66" />
      </mesh>
      <mesh position={[0, 1, 0]}>
        <coneGeometry args={[0.15, 0.2, 8]} />
        <meshBasicMaterial color="#51cf66" />
      </mesh>

      {/* Z Axis (Blue) */}
      <mesh position={[0, 0, 0.5]}>
        <boxGeometry args={[0.1, 0.1, 1]} />
        <meshBasicMaterial color="#4dabf7" />
      </mesh>
      <mesh position={[0, 0, 1]} rotation-x={Math.PI / 2}>
        <coneGeometry args={[0.15, 0.2, 8]} />
        <meshBasicMaterial color="#4dabf7" />
      </mesh>

      {/* Center cube */}
      <mesh>
        <boxGeometry args={[0.2, 0.2, 0.2]} />
        <meshBasicMaterial color="#ffd43b" />
      </mesh>
    </group>
  );
}
