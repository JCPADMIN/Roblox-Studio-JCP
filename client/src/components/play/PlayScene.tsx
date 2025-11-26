import { useRef, useEffect, useMemo } from "react";
import { useThree, useFrame } from "@react-three/fiber";
import { useKeyboardControls, PointerLockControls, Sky } from "@react-three/drei";
import { useStudio, WorldObject } from "@/lib/stores/useStudio";
import * as THREE from "three";

function WorldObjectMesh({ object }: { object: WorldObject }) {
  const geometry = useMemo(() => {
    switch (object.type) {
      case "cube":
        return new THREE.BoxGeometry(1, 1, 1);
      case "sphere":
        return new THREE.SphereGeometry(0.5, 32, 32);
      case "cylinder":
        return new THREE.CylinderGeometry(0.5, 0.5, 1, 32);
      case "platform":
        return new THREE.BoxGeometry(1, 1, 1);
      case "wedge":
        return new THREE.ConeGeometry(0.5, 1, 4);
      default:
        return new THREE.BoxGeometry(1, 1, 1);
    }
  }, [object.type]);
  
  return (
    <mesh
      position={object.position}
      rotation={object.rotation.map(r => r * Math.PI / 180) as [number, number, number]}
      scale={object.scale}
      castShadow
      receiveShadow
      geometry={geometry}
    >
      <meshStandardMaterial color={object.color} />
    </mesh>
  );
}

interface AABB {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
  minZ: number;
  maxZ: number;
}

function getObjectAABB(obj: WorldObject): AABB {
  const [px, py, pz] = obj.position;
  const [sx, sy, sz] = obj.scale;
  
  return {
    minX: px - sx / 2,
    maxX: px + sx / 2,
    minY: py - sy / 2,
    maxY: py + sy / 2,
    minZ: pz - sz / 2,
    maxZ: pz + sz / 2
  };
}

function Player() {
  const playerRef = useRef<THREE.Group>(null);
  const { camera } = useThree();
  const [, getKeys] = useKeyboardControls();
  
  const velocity = useRef(new THREE.Vector3(0, 0, 0));
  const isGrounded = useRef(true);
  
  const playerRadius = 0.4;
  const playerHeight = 1.8;
  const eyeHeight = 1.6;
  const speed = 8;
  const sprintMultiplier = 1.8;
  const jumpForce = 10;
  const gravity = -25;
  
  const { objects } = useStudio();
  
  useEffect(() => {
    if (playerRef.current) {
      playerRef.current.position.set(0, playerHeight / 2 + 1, 5);
      camera.position.set(0, eyeHeight + 1, 5);
    }
  }, [camera]);
  
  useFrame((state, delta) => {
    if (!playerRef.current) return;
    
    const dt = Math.min(delta, 0.05);
    
    const { forward, backward, left, right, jump, sprint } = getKeys();
    
    const moveSpeed = sprint ? speed * sprintMultiplier : speed;
    
    const yaw = camera.rotation.y;
    
    let moveX = 0;
    let moveZ = 0;
    
    if (forward) {
      moveX -= Math.sin(yaw);
      moveZ -= Math.cos(yaw);
    }
    if (backward) {
      moveX += Math.sin(yaw);
      moveZ += Math.cos(yaw);
    }
    if (left) {
      moveX -= Math.cos(yaw);
      moveZ += Math.sin(yaw);
    }
    if (right) {
      moveX += Math.cos(yaw);
      moveZ -= Math.sin(yaw);
    }
    
    const length = Math.sqrt(moveX * moveX + moveZ * moveZ);
    if (length > 0) {
      moveX = (moveX / length) * moveSpeed;
      moveZ = (moveZ / length) * moveSpeed;
    }
    
    velocity.current.x = moveX;
    velocity.current.z = moveZ;
    
    velocity.current.y += gravity * dt;
    
    if (jump && isGrounded.current) {
      velocity.current.y = jumpForce;
      isGrounded.current = false;
    }
    
    const currentPos = playerRef.current.position.clone();
    let newX = currentPos.x + velocity.current.x * dt;
    let newY = currentPos.y + velocity.current.y * dt;
    let newZ = currentPos.z + velocity.current.z * dt;
    
    const playerBottom = newY - playerHeight / 2;
    const playerTop = newY + playerHeight / 2;
    
    isGrounded.current = false;
    let groundLevel = 0;
    
    for (const obj of objects) {
      const box = getObjectAABB(obj);
      
      const overlapX = newX + playerRadius > box.minX && newX - playerRadius < box.maxX;
      const overlapZ = newZ + playerRadius > box.minZ && newZ - playerRadius < box.maxZ;
      
      if (overlapX && overlapZ) {
        if (playerBottom <= box.maxY && currentPos.y - playerHeight / 2 >= box.maxY - 0.1) {
          if (box.maxY > groundLevel) {
            groundLevel = box.maxY;
          }
        }
        
        if (playerBottom < box.maxY && playerTop > box.minY) {
          const wasAbove = currentPos.y - playerHeight / 2 >= box.maxY - 0.1;
          const wasBelow = currentPos.y + playerHeight / 2 <= box.minY + 0.1;
          
          if (wasAbove) {
            newY = box.maxY + playerHeight / 2;
            velocity.current.y = 0;
            isGrounded.current = true;
            groundLevel = Math.max(groundLevel, box.maxY);
          } else if (wasBelow) {
            newY = box.minY - playerHeight / 2;
            velocity.current.y = 0;
          } else {
            const overlapLeft = (newX + playerRadius) - box.minX;
            const overlapRight = box.maxX - (newX - playerRadius);
            const overlapFront = (newZ + playerRadius) - box.minZ;
            const overlapBack = box.maxZ - (newZ - playerRadius);
            
            const minOverlapX = Math.min(overlapLeft, overlapRight);
            const minOverlapZ = Math.min(overlapFront, overlapBack);
            
            if (minOverlapX < minOverlapZ) {
              if (overlapLeft < overlapRight) {
                newX = box.minX - playerRadius;
              } else {
                newX = box.maxX + playerRadius;
              }
            } else {
              if (overlapFront < overlapBack) {
                newZ = box.minZ - playerRadius;
              } else {
                newZ = box.maxZ + playerRadius;
              }
            }
          }
        }
      }
    }
    
    if (newY - playerHeight / 2 <= groundLevel) {
      newY = groundLevel + playerHeight / 2;
      velocity.current.y = 0;
      isGrounded.current = true;
    }
    
    if (newY < playerHeight / 2) {
      newY = playerHeight / 2;
      velocity.current.y = 0;
      isGrounded.current = true;
    }
    
    playerRef.current.position.set(newX, newY, newZ);
    camera.position.set(newX, newY - playerHeight / 2 + eyeHeight, newZ);
  });
  
  return (
    <group ref={playerRef}>
      <mesh visible={false}>
        <capsuleGeometry args={[playerRadius, playerHeight - playerRadius * 2, 4, 8]} />
        <meshBasicMaterial color="red" wireframe />
      </mesh>
    </group>
  );
}

export function PlayScene() {
  const { objects } = useStudio();
  const controlsRef = useRef<any>(null);
  
  useEffect(() => {
    const handleClick = () => {
      if (controlsRef.current) {
        controlsRef.current.lock();
      }
    };
    
    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);
  
  return (
    <>
      <Sky sunPosition={[100, 50, 100]} />
      
      <ambientLight intensity={0.5} />
      <directionalLight
        position={[50, 100, 50]}
        intensity={1.5}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-100}
        shadow-camera-right={100}
        shadow-camera-top={100}
        shadow-camera-bottom={-100}
      />
      <hemisphereLight args={["#87CEEB", "#3d8c40", 0.4]} />
      
      <PointerLockControls ref={controlsRef} />
      
      <Player />
      
      {objects.map((obj) => (
        <WorldObjectMesh key={obj.id} object={obj} />
      ))}
    </>
  );
}
