import { useEffect, useRef } from "react";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";

export function CameraController() {
  const { camera } = useThree();
  const keysPressed = useRef<Record<string, boolean>>({});
  const velocity = useRef(new THREE.Vector3());
  const acceleration = 0.15;
  const maxSpeed = 0.5;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      keysPressed.current[e.key.toLowerCase()] = true;
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keysPressed.current[e.key.toLowerCase()] = false;
    };

    const updateCamera = () => {
      const forward = new THREE.Vector3();
      const right = new THREE.Vector3();
      const up = new THREE.Vector3(0, 1, 0);

      camera.getWorldDirection(forward);
      forward.y = 0;
      forward.normalize();
      right.crossVectors(up, forward).normalize();

      const input = new THREE.Vector3();

      if (keysPressed.current["w"]) input.add(forward);
      if (keysPressed.current["s"]) input.sub(forward);
      if (keysPressed.current["a"]) input.sub(right);
      if (keysPressed.current["d"]) input.add(right);
      if (keysPressed.current[" "]) input.y += 1;
      if (keysPressed.current["shift"]) input.y -= 1;

      if (input.length() > 0) {
        input.normalize();
        velocity.current.add(input.multiplyScalar(acceleration));
        velocity.current.clampLength(0, maxSpeed);
      } else {
        velocity.current.multiplyScalar(0.85);
      }

      camera.position.addScaledVector(velocity.current, 1);
    };

    const animationFrameId = setInterval(updateCamera, 16);

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    return () => {
      clearInterval(animationFrameId);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [camera]);

  return null;
}
