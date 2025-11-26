import { useEffect, useRef } from "react";
import { useThree, useFrame } from "@react-three/fiber";
import { useKeyboardControls } from "@react-three/drei";
import * as THREE from "three";

export function useThirdPersonCamera() {
  const { camera } = useThree();
  const [, getKeys] = useKeyboardControls();
  
  const yaw = useRef(0);
  const pitch = useRef(0);
  const pointerLocked = useRef(false);
  const targetPos = useRef(new THREE.Vector3(0, 0, 0));
  const smoothCamera = useRef(new THREE.Vector3());
  
  const CAMERA_DISTANCE = 5;
  const CAMERA_HEIGHT = 2.5;
  const MOUSE_SENSITIVITY = 0.004;
  const CAMERA_SMOOTH = 0.1;
  
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (pointerLocked.current) {
        yaw.current += e.movementX * MOUSE_SENSITIVITY;
        pitch.current -= e.movementY * MOUSE_SENSITIVITY;
        pitch.current = Math.max(-Math.PI / 3, Math.min(Math.PI / 3, pitch.current));
      }
    };

    const handlePointerLockChange = () => {
      pointerLocked.current = document.pointerLockElement === document.body;
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('pointerlockchange', handlePointerLockChange);
    document.body.addEventListener('click', () => document.body.requestPointerLock?.());
    
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('pointerlockchange', handlePointerLockChange);
    };
  }, []);

  useFrame((state, delta) => {
    // Update target based on movement direction
    const keys = getKeys();
    let moveDirection = new THREE.Vector3();
    
    if (keys.forward) {
      moveDirection.x -= Math.sin(yaw.current);
      moveDirection.z -= Math.cos(yaw.current);
    }
    if (keys.backward) {
      moveDirection.x += Math.sin(yaw.current);
      moveDirection.z += Math.cos(yaw.current);
    }
    if (keys.left) {
      moveDirection.x -= Math.cos(yaw.current);
      moveDirection.z += Math.sin(yaw.current);
    }
    if (keys.right) {
      moveDirection.x += Math.cos(yaw.current);
      moveDirection.z -= Math.sin(yaw.current);
    }

    // Calculate camera offset behind player
    const camOffsetX = Math.sin(yaw.current) * CAMERA_DISTANCE;
    const camOffsetZ = Math.cos(yaw.current) * CAMERA_DISTANCE;
    const camOffsetY = Math.sin(pitch.current) * CAMERA_DISTANCE * 0.3;

    const playerPos = targetPos.current;
    const targetCamPos = new THREE.Vector3(
      playerPos.x - camOffsetX,
      playerPos.y + CAMERA_HEIGHT + camOffsetY,
      playerPos.z - camOffsetZ
    );

    // Smooth camera movement
    smoothCamera.current.lerp(targetCamPos, CAMERA_SMOOTH);
    camera.position.copy(smoothCamera.current);
    camera.lookAt(playerPos.x, playerPos.y + 0.6, playerPos.z);
  });

  return { yaw, pitch, targetPos };
}
