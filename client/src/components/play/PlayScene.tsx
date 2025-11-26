import { useRef, useEffect, useMemo, useState } from "react";
import { useThree, useFrame } from "@react-three/fiber";
import { useKeyboardControls, Sky, useTexture } from "@react-three/drei";
import { useStudio, WorldObject, SkyboxType } from "@/lib/stores/useStudio";
import { useGameSettings } from "@/lib/stores/useGameSettings";
import { useProfile } from "@/lib/stores/useProfile";
import { useMobileCamera } from "@/lib/stores/useMobileCamera";
import { luaEngine } from "@/lib/luaEngine";
import * as THREE from "three";

function createStairsGeometry(): THREE.BufferGeometry {
  const steps = 6;
  const stepHeight = 1 / steps;
  const stepDepth = 1 / steps;
  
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

function WorldObjectMesh({ object }: { object: WorldObject }) {
  const stairsGeometry = useMemo(() => createStairsGeometry(), []);
  const grassTexture = useTexture("/textures/grass.png");
  
  grassTexture.magFilter = THREE.NearestFilter;
  grassTexture.minFilter = THREE.NearestFilter;
  grassTexture.wrapS = THREE.RepeatWrapping;
  grassTexture.wrapT = THREE.RepeatWrapping;
  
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
      case "ramp":
        return new THREE.BoxGeometry(1, 1, 1);
      case "stairs":
        return stairsGeometry;
      case "arch":
        return new THREE.TorusGeometry(0.5, 0.15, 16, 32, Math.PI);
      case "spawn":
        return new THREE.CylinderGeometry(0.5, 0.5, 0.1, 32);
      case "torus":
        return new THREE.TorusGeometry(0.35, 0.15, 16, 32);
      case "cone":
        return new THREE.ConeGeometry(0.5, 1, 32);
      default:
        return new THREE.BoxGeometry(1, 1, 1);
    }
  }, [object.type, stairsGeometry]);
  
  const rotation = object.rotation.map(r => r * Math.PI / 180) as [number, number, number];
  const rampRotation: [number, number, number] = object.type === "ramp" 
    ? [rotation[0] - Math.PI / 6, rotation[1], rotation[2]]
    : rotation;
  
  const isBaseplate = object.id === "baseplate";
  const usesTexture = object.type === "platform" && isBaseplate;
  
  return (
    <mesh
      position={object.position}
      rotation={object.type === "ramp" ? rampRotation : rotation}
      scale={object.scale}
      castShadow
      receiveShadow
      geometry={geometry}
    >
      {usesTexture ? (
        <meshStandardMaterial 
          map={grassTexture}
          roughness={0.8}
          metalness={0}
        />
      ) : (
        <meshStandardMaterial 
          color={object.color}
          roughness={0.7}
          metalness={0}
          emissive={object.type === "spawn" ? object.color : undefined}
          emissiveIntensity={object.type === "spawn" ? 0.3 : 0}
        />
      )}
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

interface PlayerAvatarProps {
  scale: number;
  armSwing?: number;
  legSwing?: number;
}

function PlayerAvatar({ scale, armSwing = 0, legSwing = 0 }: PlayerAvatarProps) {
  const { profile } = useProfile();
  const avatar = profile?.avatar;
  const leftArmRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const leftLegRef = useRef<THREE.Group>(null);
  const rightLegRef = useRef<THREE.Group>(null);
  
  if (!avatar) return null;

  const armSwingRad = armSwing * Math.PI * 0.4; // Max 40 degrees swing
  const legSwingRad = legSwing * Math.PI * 0.35; // Max 35 degrees swing
  
  // Update limbs directly
  useFrame(() => {
    if (leftArmRef.current) leftArmRef.current.rotation.x = armSwingRad;
    if (rightArmRef.current) rightArmRef.current.rotation.x = -armSwingRad;
    if (leftLegRef.current) leftLegRef.current.rotation.x = legSwingRad;
    if (rightLegRef.current) rightLegRef.current.rotation.x = -legSwingRad;
  });

  return (
    <group>
      {/* Head - Small cube */}
      <mesh position={[0, 0.83 * scale, 0]} scale={[0.35 * scale, 0.35 * scale, 0.35 * scale]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color={avatar.skinColor} />
      </mesh>

      {/* Eyes */}
      <mesh position={[-0.08 * scale, 0.85 * scale, 0.18 * scale]}>
        <boxGeometry args={[0.05 * scale, 0.05 * scale, 0.02 * scale]} />
        <meshStandardMaterial color={avatar.eyeColor} />
      </mesh>
      <mesh position={[0.08 * scale, 0.85 * scale, 0.18 * scale]}>
        <boxGeometry args={[0.05 * scale, 0.05 * scale, 0.02 * scale]} />
        <meshStandardMaterial color={avatar.eyeColor} />
      </mesh>

      {/* Hair */}
      <mesh position={[0, 0.97 * scale, 0]} scale={[0.38 * scale, 0.22 * scale, 0.36 * scale]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color={avatar.hairColor} />
      </mesh>

      {/* Glasses if selected */}
      {avatar.glassesType !== 'none' && (
        <>
          <mesh position={[-0.08 * scale, 0.85 * scale, 0.19 * scale]}>
            <boxGeometry args={[0.07 * scale, 0.07 * scale, 0.05 * scale]} />
            <meshStandardMaterial color={avatar.glassesColor} />
          </mesh>
          <mesh position={[0.08 * scale, 0.85 * scale, 0.19 * scale]}>
            <boxGeometry args={[0.07 * scale, 0.07 * scale, 0.05 * scale]} />
            <meshStandardMaterial color={avatar.glassesColor} />
          </mesh>
        </>
      )}

      {/* Torso - Slim */}
      <mesh position={[0, 0.41 * scale, 0]} scale={[0.3 * scale, 0.55 * scale, 0.25 * scale]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color={avatar.shirtColor} />
      </mesh>

      {/* Shoulder Pads */}
      {avatar.shoulderpadType !== 'none' && (
        <>
          <mesh position={[-0.22 * scale, 0.48 * scale, 0]} scale={[0.14 * scale, 0.18 * scale, 0.14 * scale]}>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color={avatar.shoulderpadColor} />
          </mesh>
          <mesh position={[0.22 * scale, 0.48 * scale, 0]} scale={[0.14 * scale, 0.18 * scale, 0.14 * scale]}>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color={avatar.shoulderpadColor} />
          </mesh>
        </>
      )}

      {/* Left Arm - Animated (rotates around shoulder) */}
      <group ref={leftArmRef} position={[-0.25 * scale, 0.41 * scale, 0]}>
        <mesh position={[0, -0.25 * scale, 0]} scale={[0.12 * scale, 0.5 * scale, 0.12 * scale]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color={avatar.armsColor} />
        </mesh>
      </group>

      {/* Right Arm - Animated (rotates around shoulder) */}
      <group ref={rightArmRef} position={[0.25 * scale, 0.41 * scale, 0]}>
        <mesh position={[0, -0.25 * scale, 0]} scale={[0.12 * scale, 0.5 * scale, 0.12 * scale]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color={avatar.armsColor} />
        </mesh>
      </group>

      {/* Left Leg - Animated (rotates around hip) */}
      <group ref={leftLegRef} position={[-0.1 * scale, 0.01 * scale, 0]}>
        <mesh position={[0, -0.25 * scale, 0]} scale={[0.15 * scale, 0.5 * scale, 0.15 * scale]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color={avatar.pantsColor} />
        </mesh>

        {/* Left Foot */}
        <mesh position={[0, -0.35 * scale, 0]} scale={[0.17 * scale, 0.12 * scale, 0.17 * scale]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color={avatar.shoesColor} />
        </mesh>
      </group>

      {/* Right Leg - Animated (rotates around hip) */}
      <group ref={rightLegRef} position={[0.1 * scale, 0.01 * scale, 0]}>
        <mesh position={[0, -0.25 * scale, 0]} scale={[0.15 * scale, 0.5 * scale, 0.15 * scale]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color={avatar.pantsColor} />
        </mesh>

        {/* Right Foot */}
        <mesh position={[0, -0.35 * scale, 0]} scale={[0.17 * scale, 0.12 * scale, 0.17 * scale]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color={avatar.shoesColor} />
        </mesh>
      </group>

      {/* Hat */}
      {avatar.hatType !== 'none' && (
        <>
          {avatar.hatType === 'cap' && (
            <mesh position={[0, 1.05 * scale, 0.07 * scale]} scale={[0.38 * scale, 0.16 * scale, 0.26 * scale]}>
              <boxGeometry args={[1, 1, 1]} />
              <meshStandardMaterial color={avatar.hatColor} />
            </mesh>
          )}
          {avatar.hatType === 'crown' && (
            <>
              <mesh position={[0, 1.01 * scale, 0]} scale={[0.36 * scale, 0.1 * scale, 0.34 * scale]}>
                <boxGeometry args={[1, 1, 1]} />
                <meshStandardMaterial color={avatar.hatColor} />
              </mesh>
              <mesh position={[-0.1 * scale, 1.07 * scale, 0]} scale={[0.08 * scale, 0.18 * scale, 0.08 * scale]}>
                <boxGeometry args={[1, 1, 1]} />
                <meshStandardMaterial color={avatar.hatColor} />
              </mesh>
              <mesh position={[0.1 * scale, 1.07 * scale, 0]} scale={[0.08 * scale, 0.18 * scale, 0.08 * scale]}>
                <boxGeometry args={[1, 1, 1]} />
                <meshStandardMaterial color={avatar.hatColor} />
              </mesh>
            </>
          )}
          {(avatar.hatType === 'beanie' || avatar.hatType === 'visor') && (
            <mesh position={[0, 0.99 * scale, 0]} scale={[0.38 * scale, 0.14 * scale, 0.34 * scale]}>
              <boxGeometry args={[1, 1, 1]} />
              <meshStandardMaterial color={avatar.hatColor} />
            </mesh>
          )}
        </>
      )}
    </group>
  );
}

function Player() {
  const playerRef = useRef<THREE.Group>(null);
  const avatarRef = useRef<THREE.Group>(null);
  const { camera } = useThree();
  const [, getKeys] = useKeyboardControls();
  const { settings } = useGameSettings();
  
  const [animState, setAnimState] = useState({ armSwing: 0, legSwing: 0 });
  
  const velocity = useRef(new THREE.Vector3(0, 0, 0));
  const isGrounded = useRef(true);
  const playerYaw = useRef(0);
  const playerPitch = useRef(0);
  const isInitialized = useRef(false);
  const animationTime = useRef(0);
  const armSwing = useRef(0);
  const legSwing = useRef(0);
  
  const playerRadius = 0.4;
  const playerHeight = 1.8;
  const speed = 8;
  const sprintMultiplier = 1.8;
  const jumpForce = 10;
  const gravity = -25;
  
  const { objects } = useStudio();
  
  const getSpawnPoint = (): [number, number, number] => {
    const spawn = objects.find(obj => obj.type === "spawn");
    if (spawn) {
      return [spawn.position[0], spawn.position[1] + playerHeight / 2 + 0.5, spawn.position[2]];
    }
    return [0, playerHeight / 2 + 1, 5];
  };
  
  useEffect(() => {
    if (playerRef.current && !isInitialized.current) {
      const spawnPoint = getSpawnPoint();
      playerRef.current.position.set(...spawnPoint);
      playerYaw.current = 0;
      playerPitch.current = 0;
      velocity.current.set(0, 0, 0);
      isGrounded.current = true;
      isInitialized.current = true;
      
      // Initialize camera position
      const camOffsetX = Math.sin(playerYaw.current) * settings.cameraDistance;
      const camOffsetZ = Math.cos(playerYaw.current) * settings.cameraDistance;
      camera.position.set(spawnPoint[0] - camOffsetX, spawnPoint[1] + settings.cameraHeight, spawnPoint[2] - camOffsetZ);
      camera.lookAt(spawnPoint[0], spawnPoint[1] + 0.8, spawnPoint[2]);
    }
  }, []);

  useEffect(() => {
    let pointerLocked = false;

    const handleMouseMove = (e: MouseEvent) => {
      if (pointerLocked) {
        playerYaw.current -= (e.movementX * settings.mouseSensitivity);
        playerPitch.current -= (e.movementY * settings.mouseSensitivity);
        playerPitch.current = Math.max(-Math.PI / 2.5, Math.min(Math.PI / 2.5, playerPitch.current));
      }
    };

    const handlePointerLockChange = () => {
      pointerLocked = document.pointerLockElement === document.body;
    };

    const handleClick = () => {
      document.body.requestPointerLock?.();
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('pointerlockchange', handlePointerLockChange);
    document.body.addEventListener('click', handleClick);
    
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('pointerlockchange', handlePointerLockChange);
      document.body.removeEventListener('click', handleClick);
    };
  }, []);

  useFrame((state, delta) => {
    if (!playerRef.current || !isInitialized.current) return;
    
    const dt = Math.min(delta, 0.05);
    const keys = getKeys();
    const { lookX, lookY } = useMobileCamera.getState();
    
    // Handle arrow key rotation with adjustable speed
    if (keys.rotateLeft) {
      playerYaw.current += settings.arrowRotationSpeed;
    }
    if (keys.rotateRight) {
      playerYaw.current -= settings.arrowRotationSpeed;
    }
    
    // Handle mobile camera joystick
    if (lookX !== 0 || lookY !== 0) {
      playerYaw.current -= lookX;
      playerPitch.current -= lookY;
      playerPitch.current = Math.max(-Math.PI / 2.5, Math.min(Math.PI / 2.5, playerPitch.current));
    }
    
    const moveSpeed = keys.sprint ? speed * sprintMultiplier : speed;
    const yaw = playerYaw.current;
    
    let moveX = 0;
    let moveZ = 0;
    
    if (keys.forward) {
      moveX -= Math.sin(yaw);
      moveZ -= Math.cos(yaw);
    }
    if (keys.backward) {
      moveX += Math.sin(yaw);
      moveZ += Math.cos(yaw);
    }
    if (keys.left) {
      moveX -= Math.cos(yaw);
      moveZ += Math.sin(yaw);
    }
    if (keys.right) {
      moveX += Math.cos(yaw);
      moveZ -= Math.sin(yaw);
    }
    
    const length = Math.sqrt(moveX * moveX + moveZ * moveZ);
    if (length > 0) {
      moveX = (moveX / length) * moveSpeed;
      moveZ = (moveZ / length) * moveSpeed;
    }
    
    // Update animation based on movement
    const isMoving = length > 0;
    if (isMoving) {
      animationTime.current += dt * (keys.sprint ? 2 : 1);
      armSwing.current = Math.sin(animationTime.current * 4) * (keys.sprint ? 1.5 : 1);
      legSwing.current = Math.sin(animationTime.current * 4) * (keys.sprint ? 1.2 : 1);
    } else {
      animationTime.current = 0;
      armSwing.current *= 0.9;
      legSwing.current *= 0.9;
    }
    
    // Update state for animation
    setAnimState({ armSwing: armSwing.current, legSwing: legSwing.current });
    
    velocity.current.x = moveX;
    velocity.current.z = moveZ;
    velocity.current.y += gravity * dt;
    
    if (keys.jump && isGrounded.current) {
      velocity.current.y = jumpForce;
      isGrounded.current = false;
    }
    
    const currentPos = playerRef.current.position;
    let newX = currentPos.x + velocity.current.x * dt;
    let newY = currentPos.y + velocity.current.y * dt;
    let newZ = currentPos.z + velocity.current.z * dt;
    
    isGrounded.current = false;
    let groundLevel = 0;
    
    for (const obj of objects) {
      if (obj.type === "spawn") continue;
      const box = getObjectAABB(obj);
      const overlapX = newX + playerRadius > box.minX && newX - playerRadius < box.maxX;
      const overlapZ = newZ + playerRadius > box.minZ && newZ - playerRadius < box.maxZ;
      
      if (overlapX && overlapZ) {
        if (newY - playerHeight / 2 <= box.maxY && currentPos.y - playerHeight / 2 >= box.maxY - 0.1) {
          groundLevel = Math.max(groundLevel, box.maxY);
        }
        
        if (newY - playerHeight / 2 < box.maxY && newY + playerHeight / 2 > box.minY) {
          const wasAbove = currentPos.y - playerHeight / 2 >= box.maxY - 0.1;
          if (wasAbove) {
            newY = box.maxY + playerHeight / 2;
            velocity.current.y = 0;
            isGrounded.current = true;
            groundLevel = Math.max(groundLevel, box.maxY);
          } else {
            const overlapLeft = (newX + playerRadius) - box.minX;
            const overlapRight = box.maxX - (newX - playerRadius);
            const overlapFront = (newZ + playerRadius) - box.minZ;
            const overlapBack = box.maxZ - (newZ - playerRadius);
            
            if (Math.min(overlapLeft, overlapRight) < Math.min(overlapFront, overlapBack)) {
              newX = overlapLeft < overlapRight ? box.minX - playerRadius : box.maxX + playerRadius;
            } else {
              newZ = overlapFront < overlapBack ? box.minZ - playerRadius : box.maxZ + playerRadius;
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
    
    // BULLETPROOF THIRD-PERSON CAMERA with adjustable settings
    const camOffsetX = Math.sin(yaw) * settings.cameraDistance;
    const camOffsetZ = Math.cos(yaw) * settings.cameraDistance;
    const camOffsetY = -Math.sin(playerPitch.current) * (settings.cameraDistance * 0.3);
    
    camera.position.x = newX + camOffsetX;
    camera.position.y = newY + settings.cameraHeight + camOffsetY;
    camera.position.z = newZ + camOffsetZ;
    camera.lookAt(newX, newY + 0.8, newZ);
  });
  
  return (
    <group ref={playerRef} rotation={[0, 0, 0]}>
      <PlayerAvatar scale={1} armSwing={animState.armSwing} legSwing={animState.legSwing} />
    </group>
  );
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

export function PlayScene() {
  const { objects, worldSettings, updateObject, currentWorld } = useStudio();
  const isMountedRef = useRef(true);
  const isBuiltinGame = currentWorld?.name?.toUpperCase().includes('OBSTACLE') || currentWorld?.name?.toUpperCase().includes('COURSE');
  
  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    luaEngine.setAllObjects(objects);
  }, [objects]);
  
  const skyProps = getSkyboxProps(worldSettings.skybox);
  
  return (
    <>
      <Sky {...skyProps} />
      
      {worldSettings.fogEnabled && (
        <fog attach="fog" args={[worldSettings.backgroundColor, 50, worldSettings.fogDistance]} />
      )}
      
      <ambientLight intensity={worldSettings.ambientIntensity} />
      <directionalLight
        position={worldSettings.sunPosition}
        intensity={worldSettings.sunIntensity}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-100}
        shadow-camera-right={100}
        shadow-camera-top={100}
        shadow-camera-bottom={-100}
      />
      <hemisphereLight args={["#87CEEB", "#3d8c40", 0.4]} />
      
      <Player />
      
      {objects.map((obj) => (
        <WorldObjectMesh key={obj.id} object={obj} />
      ))}
    </>
  );
}
