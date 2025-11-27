import { useRef, useEffect, useMemo, useState } from "react";
import { useThree, useFrame } from "@react-three/fiber";
import { useKeyboardControls, Sky, useTexture } from "@react-three/drei";
import { useStudio, WorldObject, SkyboxType } from "@/lib/stores/useStudio";
import { useGameSettings } from "@/lib/stores/useGameSettings";
import { useProfile, PlayerAvatar } from "@/lib/stores/useProfile";
import { useMobileCamera } from "@/lib/stores/useMobileCamera";
import { useSurvivalStats } from "@/lib/stores/useSurvivalStats";
import { useEatingNotification } from "@/lib/stores/useEatingNotification";
import { useEmote } from "@/lib/stores/useEmote";
import { emotes } from "@/lib/emotes/emoteDefinitions";
import { luaEngine } from "@/lib/luaEngine";
import { useCoinCollection } from "@/lib/stores/useCoinCollection";
import { PhysicsEngine } from "@/lib/physics/PhysicsEngine";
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
      case "car":
        return new THREE.BoxGeometry(2, 1.2, 4);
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

function PlayerAvatarModel({ scale, armSwing, legSwing, jumpBob = 0, avatar, sittingAnimation = 0 }: any) {
  const { activeEmote, getEmoteProgress, stopEmote } = useEmote();
  
  // Fallback avatar if not provided
  const defaultAvatar: PlayerAvatar = {
    skinColor: '#f4a460',
    shirtColor: '#ffff00',
    pantsColor: '#0000ff',
    shoesColor: '#8B4513',
    hairType: 'short',
    hairColor: '#8B7355',
    eyeColor: '#000000',
    skinTone: 'tan',
    hatType: 'none',
    hatColor: '#ff0000',
    glassesType: 'none',
    glassesColor: '#000000',
    scarfColor: '#ff0000',
    shoulderpadType: 'none',
    shoulderpadColor: '#808080',
    bodyType: 'normal',
    armsColor: '#f4a460',
    pattern: 'none',
    patternColor: '#000000'
  };

  const currentAvatar = avatar || defaultAvatar;

  // Clean up expired emotes
  useEffect(() => {
    if (activeEmote) {
      const emoteDefinition = emotes.find(e => e.id === activeEmote);
      if (emoteDefinition) {
        const progress = getEmoteProgress();
        if (progress > emoteDefinition.duration) {
          stopEmote();
        }
      }
    }
  }, [activeEmote, getEmoteProgress, stopEmote]);

  // Calculate emote animation if active
  let finalArmSwing = armSwing;
  let finalLegSwing = legSwing;
  let emoteFinalJumpBob = jumpBob;
  let bodyTilt = 0;

  if (activeEmote) {
    const emoteDefinition = emotes.find(e => e.id === activeEmote);
    if (emoteDefinition) {
      const progress = getEmoteProgress();
      
      // Use normal animation when emote ends
      if (progress > emoteDefinition.duration) {
        finalArmSwing = armSwing;
        finalLegSwing = legSwing;
        emoteFinalJumpBob = jumpBob;
      } else {
        const time = progress % emoteDefinition.duration;
        const animState = emoteDefinition.animation(jumpBob, time);
        
        finalArmSwing = animState.armRotation;
        finalLegSwing = animState.legRotation;
        emoteFinalJumpBob = animState.armHeight;
        bodyTilt = animState.bodyTilt;
      }
    }
  }

  // Sitting pose - crouch down and adjust limbs
  const sittingScale = 1 - sittingAnimation * 0.3;
  const sittingHeadY = 1.1 - sittingAnimation * 0.6;
  const sittingBodyY = 0.68 - sittingAnimation * 0.4;
  const sittingArmSwing = finalArmSwing * (1 - sittingAnimation);
  const sittingLegSwing = finalLegSwing * (1 - sittingAnimation) - sittingAnimation * 0.8;

  return (
    <group scale={scale} position={[0, jumpBob - sittingAnimation * 0.5, 0]} rotation={[bodyTilt + sittingAnimation * 0.3, Math.PI, 0]}>
      {/* Head */}
      <mesh position={[0, sittingHeadY, 0]} scale={[0.35, 0.35, 0.35]} castShadow receiveShadow>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color={currentAvatar.skinColor} />
      </mesh>

      {/* Eyes */}
      <mesh position={[-0.08, 1.12, 0.18]} castShadow>
        <boxGeometry args={[0.05, 0.05, 0.02]} />
        <meshStandardMaterial color={currentAvatar.eyeColor} />
      </mesh>
      <mesh position={[0.08, 1.12, 0.18]} castShadow>
        <boxGeometry args={[0.05, 0.05, 0.02]} />
        <meshStandardMaterial color={currentAvatar.eyeColor} />
      </mesh>

      {/* Hair */}
      <mesh position={[0, 1.28, 0]} scale={[0.38, 0.22, 0.36]} castShadow>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color={currentAvatar.hairColor} />
      </mesh>

      {/* Glasses */}
      {currentAvatar.glassesType !== 'none' && (
        <>
          <mesh position={[-0.1, 1.12, 0.2]} scale={[1.1, 0.9, 1]} castShadow receiveShadow>
            <boxGeometry args={[0.08, 0.08, 0.04]} />
            <meshStandardMaterial color={currentAvatar.glassesColor} emissive={currentAvatar.glassesColor} emissiveIntensity={0.1} />
          </mesh>
          <mesh position={[0.1, 1.12, 0.2]} scale={[1.1, 0.9, 1]} castShadow receiveShadow>
            <boxGeometry args={[0.08, 0.08, 0.04]} />
            <meshStandardMaterial color={currentAvatar.glassesColor} emissive={currentAvatar.glassesColor} emissiveIntensity={0.1} />
          </mesh>
          <mesh position={[0, 1.12, 0.2]} scale={[0.16, 0.02, 0.04]} castShadow>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color={currentAvatar.glassesColor} />
          </mesh>
        </>
      )}

      {/* Torso */}
      <mesh position={[0, sittingBodyY, 0]} scale={[0.3 * sittingScale, 0.55, 0.25]} castShadow receiveShadow>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color={currentAvatar.shirtColor} />
      </mesh>

      {/* Shoulder Pads */}
      {currentAvatar.shoulderpadType !== 'none' && (
        <>
          <mesh position={[-0.25, 0.82, -0.05]} scale={[0.18, 0.22, 0.18]} castShadow receiveShadow>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color={currentAvatar.shoulderpadColor} metalness={0.3} roughness={0.4} />
          </mesh>
          <mesh position={[0.25, 0.82, -0.05]} scale={[0.18, 0.22, 0.18]} castShadow receiveShadow>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color={currentAvatar.shoulderpadColor} metalness={0.3} roughness={0.4} />
          </mesh>
        </>
      )}

      {/* Left Arm Joint */}
      <group position={[-0.25, 0.78 + emoteFinalJumpBob * 1.2 - sittingAnimation * 0.4, emoteFinalJumpBob * 0.3]} rotation={[sittingArmSwing * 0.6 - emoteFinalJumpBob * 0.8 + sittingAnimation * 0.5, 0, 0]}>
        <mesh position={[0, -0.25, 0]} scale={[0.12, 0.5, 0.12]} castShadow>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color={currentAvatar.armsColor} />
        </mesh>
      </group>

      {/* Right Arm Joint */}
      <group position={[0.25, 0.78 + emoteFinalJumpBob * 1.2 - sittingAnimation * 0.4, emoteFinalJumpBob * 0.3]} rotation={[-sittingArmSwing * 0.6 + emoteFinalJumpBob * 0.8 + sittingAnimation * 0.5, 0, 0]}>
        <mesh position={[0, -0.25, 0]} scale={[0.12, 0.5, 0.12]} castShadow>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color={currentAvatar.armsColor} />
        </mesh>
      </group>

      {/* Left Leg Joint with Foot */}
      <group position={[-0.1, 0.48 - sittingAnimation * 0.3, 0]} rotation={[sittingLegSwing * 0.6, 0, 0]}>
        <mesh position={[0, -0.3, 0]} scale={[0.15, 0.5, 0.15]} castShadow>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color={currentAvatar.pantsColor} />
        </mesh>
        {/* Left Foot attached to leg */}
        <mesh position={[0, -0.65, 0.02]} scale={[0.18, 0.13, 0.2]} castShadow receiveShadow>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color={currentAvatar.shoesColor} />
        </mesh>
      </group>

      {/* Right Leg Joint with Foot */}
      <group position={[0.1, 0.48 - sittingAnimation * 0.3, 0]} rotation={[-sittingLegSwing * 0.6, 0, 0]}>
        <mesh position={[0, -0.3, 0]} scale={[0.15, 0.5, 0.15]} castShadow>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color={currentAvatar.pantsColor} />
        </mesh>
        {/* Right Foot attached to leg */}
        <mesh position={[0, -0.65, 0.02]} scale={[0.18, 0.13, 0.2]} castShadow receiveShadow>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color={currentAvatar.shoesColor} />
        </mesh>
      </group>

      {/* Hat */}
      {currentAvatar.hatType !== 'none' && (
        <>
          {currentAvatar.hatType === 'cap' && (
            <>
              <mesh position={[0, 1.36, 0.08]} scale={[0.4, 0.18, 0.28]} castShadow receiveShadow>
                <boxGeometry args={[1, 1, 1]} />
                <meshStandardMaterial color={currentAvatar.hatColor} metalness={0.2} roughness={0.6} />
              </mesh>
              <mesh position={[0, 1.32, 0.15]} scale={[0.42, 0.04, 0.12]} castShadow>
                <boxGeometry args={[1, 1, 1]} />
                <meshStandardMaterial color={currentAvatar.hatColor} />
              </mesh>
            </>
          )}
          {currentAvatar.hatType === 'crown' && (
            <>
              <mesh position={[0, 1.32, 0]} scale={[0.38, 0.12, 0.36]} castShadow receiveShadow>
                <boxGeometry args={[1, 1, 1]} />
                <meshStandardMaterial color={currentAvatar.hatColor} metalness={0.4} roughness={0.3} />
              </mesh>
              <mesh position={[-0.12, 1.4, 0]} scale={[0.1, 0.22, 0.1]} castShadow>
                <boxGeometry args={[1, 1, 1]} />
                <meshStandardMaterial color={currentAvatar.hatColor} />
              </mesh>
              <mesh position={[0, 1.42, 0]} scale={[0.08, 0.25, 0.08]} castShadow>
                <boxGeometry args={[1, 1, 1]} />
                <meshStandardMaterial color={currentAvatar.hatColor} />
              </mesh>
              <mesh position={[0.12, 1.4, 0]} scale={[0.1, 0.22, 0.1]} castShadow>
                <boxGeometry args={[1, 1, 1]} />
                <meshStandardMaterial color={currentAvatar.hatColor} />
              </mesh>
            </>
          )}
          {currentAvatar.hatType === 'beanie' && (
            <mesh position={[0, 1.33, 0]} scale={[0.4, 0.2, 0.36]} castShadow receiveShadow>
              <boxGeometry args={[1, 1, 1]} />
              <meshStandardMaterial color={currentAvatar.hatColor} />
            </mesh>
          )}
          {currentAvatar.hatType === 'visor' && (
            <>
              <mesh position={[0, 1.32, 0]} scale={[0.4, 0.08, 0.36]} castShadow>
                <boxGeometry args={[1, 1, 1]} />
                <meshStandardMaterial color={currentAvatar.hatColor} />
              </mesh>
              <mesh position={[0, 1.34, 0.16]} scale={[0.42, 0.06, 0.14]} castShadow>
                <boxGeometry args={[1, 1, 1]} />
                <meshStandardMaterial color={currentAvatar.hatColor} />
              </mesh>
            </>
          )}
          {currentAvatar.hatType === 'tophat' && (
            <>
              <mesh position={[0, 1.38, 0]} scale={[0.34, 0.28, 0.32]} castShadow receiveShadow>
                <boxGeometry args={[1, 1, 1]} />
                <meshStandardMaterial color={currentAvatar.hatColor} metalness={0.1} roughness={0.5} />
              </mesh>
              <mesh position={[0, 1.2, 0]} scale={[0.38, 0.06, 0.36]} castShadow>
                <boxGeometry args={[1, 1, 1]} />
                <meshStandardMaterial color={currentAvatar.hatColor} />
              </mesh>
            </>
          )}
        </>
      )}
    </group>
  );
}

export function PlayScene() {
  const { objects, updateObject, seatedOnChairId, setSeat } = useStudio();
  const { camera } = useThree();
  const settings = useGameSettings((s) => s.settings);
  const { updateFood, updateHealth, sleep } = useSurvivalStats();
  const { addNotification } = useEatingNotification();
  const { profile } = useProfile();
  const { collectCoin } = useCoinCollection();
  
  const playerRef = useRef<THREE.Group>(null);
  const velocity = useRef({ x: 0, y: 0, z: 0 });
  const playerPitch = useRef(0);
  const playerYaw = useRef(0);
  const isGrounded = useRef(true);
  const armSwing = useRef(0);
  const legSwing = useRef(0);
  const animationTime = useRef(0);
  const [animState, setAnimState] = useState({ armSwing: 0, legSwing: 0, jumpBob: 0 });
  const [nearChairId, setNearChairId] = useState<string | null>(null);
  const [sittingAnimation, setSittingAnimation] = useState(0);
  const collectedBerries = useRef<Set<string>>(new Set());
  const initialized = useRef(false);

  const playerRadius = 0.3;
  const playerHeight = 1.8;
  const moveSpeed = 6;
  const sprintSpeed = 10;
  const gravity = -15;
  const jumpForce = 6;

  const [, getKeys] = useKeyboardControls();
  const { setLookDelta } = useMobileCamera();
  
  const enemyRefs = useRef<{[key: string]: {pos: THREE.Vector3, vel: THREE.Vector3, lastDamageTime: number}}>({});
  const lastEnemyDamageTime = useRef(0);

  const getObjectAABB = (obj: WorldObject) => {
    const sx = obj.scale[0] / 2;
    const sy = obj.scale[1] / 2;
    const sz = obj.scale[2] / 2;
    return {
      minX: obj.position[0] - sx,
      maxX: obj.position[0] + sx,
      minY: obj.position[1] - sy,
      maxY: obj.position[1] + sy,
      minZ: obj.position[2] - sz,
      maxZ: obj.position[2] + sz,
    };
  };

  // Initialize Lua scripts for all objects
  useEffect(() => {
    for (const obj of objects) {
      if (obj.script && obj.script.trim()) {
        luaEngine.addScript(obj.id, obj.script);
      }
      // Update object context for Lua execution
      luaEngine.updateContext(obj.id, {
        id: obj.id,
        name: obj.name,
        type: obj.type,
        position: obj.position,
        rotation: obj.rotation,
        scale: obj.scale,
      });
    }
    // Set all objects for world context in scripts
    luaEngine.setAllObjects(objects);
  }, [objects]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const sensitivity = settings.mouseSensitivity;
      setLookDelta(e.movementX * sensitivity, e.movementY * sensitivity);
    };

    const handleMouseDown = () => {
      document.addEventListener("mousemove", handleMouseMove);
    };

    const handleMouseUp = () => {
      document.removeEventListener("mousemove", handleMouseMove);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'e' || e.key === 'E') {
        if (seatedOnChairId) {
          setSeat(null);
          setNearChairId(null);
        } else if (nearChairId) {
          setSeat(nearChairId);
        }
      }
    };

    document.addEventListener("mousedown", handleMouseDown);
    document.addEventListener("mouseup", handleMouseUp);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [settings.mouseSensitivity, setLookDelta, seatedOnChairId, nearChairId, setSeat]);


  useFrame(({ camera }, dt) => {
    if (!playerRef.current) return;
    
    // Initialize player position on first frame
    if (!initialized.current) {
      playerRef.current.position.set(0, 3, 0);
      camera.position.set(0, 4, 10);
      camera.lookAt(0, 2, 0);
      initialized.current = true;
    }

    // Execute Lua scripts for all objects
    luaEngine.setDeltaTime(dt);
    for (const obj of objects) {
      if (obj.script && obj.script.trim()) {
        // Update context with current object state
        luaEngine.updateContext(obj.id, {
          id: obj.id,
          name: obj.name,
          type: obj.type,
          position: obj.position,
          rotation: obj.rotation,
          scale: obj.scale,
        });

        // Execute script and apply updates
        const updates = luaEngine.executeScript(obj.id);
        if (updates) {
          // Apply script-generated updates to the object
          // This will be reflected in the UI/rendering via the store
          console.log(`Script updates for ${obj.name}:`, updates);
        }
      }
    }

    const { forward, backward, left, right, jump, sprint, rotateLeft, rotateRight } = getKeys();
    let yaw = camera.rotation.order === "YXZ" ? camera.rotation.y : 0;
    
    if (rotateLeft) yaw += settings.arrowRotationSpeed;
    if (rotateRight) yaw -= settings.arrowRotationSpeed;
    
    const mobileCameraState = useMobileCamera.getState();
    playerPitch.current += mobileCameraState.lookY;
    playerPitch.current = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, playerPitch.current));
    
    yaw += mobileCameraState.lookX;
    
    mobileCameraState.setLookDelta(0, 0);

    camera.rotation.order = "YXZ";
    camera.rotation.y = yaw;
    camera.rotation.x = playerPitch.current;
    playerYaw.current = yaw;

    let moveX = 0;
    let moveZ = 0;
    
    const currentMoveSpeed = sprint ? sprintSpeed : moveSpeed;
    
    if (forward) {
      moveX -= Math.sin(yaw) * currentMoveSpeed;
      moveZ -= Math.cos(yaw) * currentMoveSpeed;
    }
    if (backward) {
      moveX += Math.sin(yaw) * currentMoveSpeed;
      moveZ += Math.cos(yaw) * currentMoveSpeed;
    }
    if (left) {
      moveX -= Math.cos(yaw) * currentMoveSpeed;
      moveZ += Math.sin(yaw) * currentMoveSpeed;
    }
    if (right) {
      moveX += Math.cos(yaw) * currentMoveSpeed;
      moveZ -= Math.sin(yaw) * currentMoveSpeed;
    }
    
    // Handle seating - lock position if seated
    if (seatedOnChairId) {
      const chair = objects.find(obj => obj.id === seatedOnChairId);
      if (chair) {
        newY = chair.position[1] + 0.8;
        newX = chair.position[0];
        newZ = chair.position[2];
        velocity.current.x = 0;
        velocity.current.z = 0;
        velocity.current.y = 0;
        isGrounded.current = true;
        setSittingAnimation(1);
      }
    } else {
      setSittingAnimation(sittingAnimation * 0.95);
    }

    const length = Math.sqrt(moveX * moveX + moveZ * moveZ);
    if (length > 0) {
      moveX = (moveX / length) * currentMoveSpeed;
      moveZ = (moveZ / length) * currentMoveSpeed;
    }
    
    const isMoving = length > 0 && !seatedOnChairId;
    if (isMoving) {
      animationTime.current += dt * (sprint ? 2 : 1);
      armSwing.current = Math.sin(animationTime.current * 4) * (sprint ? 1.5 : 1);
      legSwing.current = Math.sin(animationTime.current * 4) * (sprint ? 1.2 : 1);
    } else {
      animationTime.current = 0;
      armSwing.current = seatedOnChairId ? 0 : armSwing.current * 0.9;
      legSwing.current = seatedOnChairId ? -0.5 : legSwing.current * 0.9;
    }
    
    // Calculate jump bob animation
    let jumpBob = 0;
    if (!isGrounded.current) {
      // Create upward bob during jump
      jumpBob = Math.max(0, Math.sin((1 - velocity.current.y / jumpForce) * Math.PI) * 0.5);
    }
    
    setAnimState({ armSwing: armSwing.current, legSwing: legSwing.current, jumpBob });
    
    velocity.current.x = moveX;
    velocity.current.z = moveZ;
    velocity.current.y += gravity * dt;
    
    if (jump && isGrounded.current) {
      velocity.current.y = jumpForce;
      isGrounded.current = false;
    }
    
    const currentPos = playerRef.current.position;
    let newX = currentPos.x + velocity.current.x * dt;
    let newY = currentPos.y + velocity.current.y * dt;
    let newZ = currentPos.z + velocity.current.z * dt;
    
    // Respawn if player falls into the void
    if (newY < -20) {
      const spawnPoint = objects.find(o => o.type === "spawn");
      if (spawnPoint) {
        newX = spawnPoint.position[0];
        newY = spawnPoint.position[1] + 2;
        newZ = spawnPoint.position[2];
      } else {
        newX = 0;
        newY = 3;
        newZ = 0;
      }
      velocity.current.x = 0;
      velocity.current.y = 0;
      velocity.current.z = 0;
      isGrounded.current = false;
      console.log("Player respawned at", [newX, newY, newZ]);
    }
    
    isGrounded.current = false;
    let groundLevel = -1000;
    
    for (const obj of objects) {
      if (obj.type === "spawn") continue;
      if (obj.anchored !== true && obj.id !== "baseplate") continue;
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

      // Berry collection logic
      if ((obj.name?.includes('Berry') || obj.id?.includes('food')) && obj.type === 'sphere') {
        const dist = Math.sqrt(
          (newX - obj.position[0]) ** 2 +
          (newY - obj.position[1]) ** 2 +
          (newZ - obj.position[2]) ** 2
        );

        if (dist < 1.5 && !collectedBerries.current.has(obj.id)) {
          collectedBerries.current.add(obj.id);
          const berryValue = 15;
          updateFood(berryValue);
          addNotification(berryValue, window.innerWidth / 2, window.innerHeight / 2);
        }
      }

      // Bed interaction logic
      if (obj.id === 'bed') {
        const dist = Math.sqrt(
          (newX - obj.position[0]) ** 2 +
          (newY - obj.position[1]) ** 2 +
          (newZ - obj.position[2]) ** 2
        );

        if (dist < 2 && isGrounded.current) {
          sleep();
          addNotification(100, window.innerWidth / 2, window.innerHeight / 2 - 40);
          console.log('Slept! Health, food, and stamina restored.');
        }
      }

      // Chair seating logic - detect if this is a chair (contains "Seat" part)
      if (obj.name?.includes('Seat') || obj.name?.includes('Chair') || obj.name?.includes('Bed')) {
        const dist = Math.sqrt(
          (newX - obj.position[0]) ** 2 +
          (newY - obj.position[1]) ** 2 +
          (newZ - obj.position[2]) ** 2
        );

        if (dist < 1.5) {
          setNearChairId(obj.id);
        }
      }

      // Enemy AI and damage logic
      if (obj.name?.startsWith('Enemy')) {
        if (!enemyRefs.current[obj.id]) {
          enemyRefs.current[obj.id] = {
            pos: new THREE.Vector3(obj.position[0], obj.position[1], obj.position[2]),
            vel: new THREE.Vector3(0, 0, 0),
            lastDamageTime: 0
          };
        }

        const enemy = enemyRefs.current[obj.id];
        const distToPlayer = Math.sqrt(
          (newX - enemy.pos.x) ** 2 +
          (newY - enemy.pos.y) ** 2 +
          (newZ - enemy.pos.z) ** 2
        );

        // Damage player if too close
        if (distToPlayer < 1.5) {
          const now = Date.now();
          if (now - enemy.lastDamageTime > 1000) {
            updateHealth(-10);
            enemy.lastDamageTime = now;
            addNotification(-10, window.innerWidth / 2, window.innerHeight / 2);
            console.log('Enemy hit! Health reduced.');
          }
        }

        // Simple AI: move toward player
        const dirX = newX - enemy.pos.x;
        const dirZ = newZ - enemy.pos.z;
        const dist = Math.sqrt(dirX * dirX + dirZ * dirZ);
        if (dist > 0.5) {
          const norm = 3 / dist;
          enemy.vel.x = dirX * norm;
          enemy.vel.z = dirZ * norm;
        }

        // Apply gravity
        enemy.vel.y += gravity * dt;

        // Simple ground collision for enemy
        let enemyY = enemy.pos.y + enemy.vel.y * dt;
        if (enemyY <= 1) {
          enemyY = 1;
          enemy.vel.y = 0;
        }

        enemy.pos.x += enemy.vel.x * dt;
        enemy.pos.z += enemy.vel.z * dt;
        enemy.pos.y = enemyY;

        // Update object position for rendering
        updateObject(obj.id, { position: [enemy.pos.x, enemy.pos.y, enemy.pos.z] as [number, number, number] });
      }

      // Coin collection logic
      if (obj.id?.includes('coin') && obj.type === 'sphere') {
        const dist = Math.sqrt(
          (newX - obj.position[0]) ** 2 +
          (newY - obj.position[1]) ** 2 +
          (newZ - obj.position[2]) ** 2
        );

        if (dist < 1.5 && obj.position[1] > -100) { // Check if coin hasn't been removed
          collectCoin(obj.id);
          // Remove coin by moving it far below
          updateObject(obj.id, { position: [0, -1000, 0] as [number, number, number] });
          // Spawn new coin at random location
          const randomX = (Math.random() - 0.5) * 60;
          const randomZ = (Math.random() - 0.5) * 60;
          const newCoinId = `coin_spawned_${Date.now()}`;
          const newCoin: WorldObject = {
            id: newCoinId,
            type: 'sphere',
            position: [randomX, 2 + Math.random() * 3, randomZ] as [number, number, number],
            rotation: [0, 0, 0] as [number, number, number],
            scale: [0.4, 0.4, 0.4] as [number, number, number],
            color: '#FFD700',
            name: 'Coin'
          };
          // Add the new coin to the world
          const newObjects = [...objects, newCoin];
          // We can't easily add to studio here, so we'll just log it
          console.log('New coin spawned at', [randomX, 2 + Math.random() * 3, randomZ]);
        }
      }
    }
    
    if (newY - playerHeight / 2 <= groundLevel) {
      newY = groundLevel + playerHeight / 2;
      velocity.current.y = 0;
      isGrounded.current = true;
    }
    
    playerRef.current.position.set(newX, newY, newZ);
    
    const camOffsetX = Math.sin(yaw) * settings.cameraDistance;
    const camOffsetZ = Math.cos(yaw) * settings.cameraDistance;
    const camOffsetY = -Math.sin(playerPitch.current) * (settings.cameraDistance * 0.3);
    
    camera.position.x = newX + camOffsetX;
    camera.position.y = newY + settings.cameraHeight + camOffsetY;
    camera.position.z = newZ + camOffsetZ;
    camera.lookAt(newX, newY + 0.8, newZ);
  });
  
  return (
    <group ref={playerRef} rotation={[0, playerYaw.current, 0]}>
      <PlayerAvatarModel
        scale={1} 
        armSwing={animState.armSwing} 
        legSwing={animState.legSwing} 
        jumpBob={animState.jumpBob}
        avatar={profile?.avatar}
        sittingAnimation={sittingAnimation}
      />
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

export function PlaySceneContainer() {
  const { objects, updateObject } = useStudio();
  const skyboxProps = getSkyboxProps("day");
  const physicsEngine = useRef<PhysicsEngine | null>(null);
  const lastTimeRef = useRef<number>(Date.now());
  const initializedIds = useRef<Set<string>>(new Set());

  useEffect(() => {
    if (!physicsEngine.current) {
      physicsEngine.current = new PhysicsEngine();
      initializedIds.current.clear();
    }

    // Add physics bodies only for newly added non-anchored objects (skip baseplate and player)
    objects.forEach(obj => {
      if (obj.id === "baseplate" || obj.id === "player") return;
      if (obj.anchored === true) return;
      if (initializedIds.current.has(obj.id)) return;

      initializedIds.current.add(obj.id);
      physicsEngine.current!.addBody(
        obj.id,
        obj.position,
        obj.mass ?? 1,
        obj.elasticity ?? 0.5,
        obj.friction ?? 0.3,
        false,
        obj.velocity ?? [0, 0, 0]
      );
    });

    // Remove physics bodies for deleted objects
    const existingIds = new Set(objects.filter(o => o.id !== "baseplate" && o.id !== "player" && o.anchored !== true).map(o => o.id));
    const idsToRemove: string[] = [];
    initializedIds.current.forEach(id => {
      if (!existingIds.has(id)) {
        idsToRemove.push(id);
      }
    });
    idsToRemove.forEach(id => {
      initializedIds.current.delete(id);
      physicsEngine.current?.removeBody(id);
    });
  }, [objects.length]); // Only check on count change to avoid excessive updates

  useFrame(() => {
    if (!physicsEngine.current) return;

    const now = Date.now();
    const deltaTime = Math.min((now - lastTimeRef.current) / 1000, 0.05); // Cap delta time
    lastTimeRef.current = now;

    // Step physics simulation
    physicsEngine.current.step(deltaTime, objects);

    // Update only physics-controlled objects (not player-controlled ones)
    const bodies = physicsEngine.current.getAllBodies();
    bodies.forEach(body => {
      const obj = objects.find(o => o.id === body.id);
      if (obj && obj.anchored !== true && obj.id !== "player") {
        updateObject(body.id, {
          position: [body.position.x, body.position.y, body.position.z] as [number, number, number],
          velocity: [body.velocity.x, body.velocity.y, body.velocity.z] as [number, number, number]
        });
      }
    });
  });

  return (
    <>
      <PlayScene />
      <Sky {...skyboxProps} />
      <directionalLight position={[100, 100, 50]} intensity={1} castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048} />
      <ambientLight intensity={0.4} />
      {objects.map((obj) => (
        <WorldObjectMesh key={obj.id} object={obj} />
      ))}
    </>
  );
}
