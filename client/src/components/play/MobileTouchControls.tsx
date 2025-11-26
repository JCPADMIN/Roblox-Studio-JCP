import { useState, useRef, useEffect } from 'react';
import { useMobileCamera } from '@/lib/stores/useMobileCamera';

interface JoystickState {
  x: number;
  y: number;
  active: boolean;
}

export function MobileTouchControls() {
  const [movementJoystick, setMovementJoystick] = useState<JoystickState>({ x: 0, y: 0, active: false });
  const [cameraJoystick, setCameraJoystick] = useState<JoystickState>({ x: 0, y: 0, active: false });
  
  const movementBaseRef = useRef<HTMLDivElement>(null);
  const cameraBaseRef = useRef<HTMLDivElement>(null);
  const movementTouchRef = useRef<number | null>(null);
  const cameraTouchRef = useRef<number | null>(null);
  
  const { setLookDelta } = useMobileCamera();
  const joystickRadius = 40;
  const baseRadius = 50;

  // Handle movement joystick
  const handleMovementStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    if (!movementBaseRef.current) return;
    
    const rect = movementBaseRef.current.getBoundingClientRect();
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    movementTouchRef.current = touch.identifier;
    updateMovementJoystick(touch.clientX - rect.left - centerX, touch.clientY - rect.top - centerY);
  };

  const handleMovementMove = (e: React.TouchEvent) => {
    if (movementTouchRef.current === null || !movementBaseRef.current) return;
    
    const touch = Array.from(e.touches).find(t => t.identifier === movementTouchRef.current);
    if (!touch) return;
    
    const rect = movementBaseRef.current.getBoundingClientRect();
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    updateMovementJoystick(touch.clientX - rect.left - centerX, touch.clientY - rect.top - centerY);
  };

  const handleMovementEnd = (e: React.TouchEvent) => {
    const touch = Array.from(e.changedTouches).find(t => t.identifier === movementTouchRef.current);
    if (touch) {
      movementTouchRef.current = null;
      setMovementJoystick({ x: 0, y: 0, active: false });
      // Release all keys
      dispatchKey('KeyW', 'keyup');
      dispatchKey('KeyA', 'keyup');
      dispatchKey('KeyS', 'keyup');
      dispatchKey('KeyD', 'keyup');
    }
  };

  const updateMovementJoystick = (x: number, y: number) => {
    const distance = Math.sqrt(x * x + y * y);
    let normalizedX = x;
    let normalizedY = y;
    
    if (distance > baseRadius) {
      normalizedX = (x / distance) * baseRadius;
      normalizedY = (y / distance) * baseRadius;
    }
    
    setMovementJoystick({ 
      x: normalizedX, 
      y: normalizedY, 
      active: distance > 5 
    });
    
    // Update keys based on joystick position
    updateMovementKeys(normalizedX, normalizedY);
  };

  const updateMovementKeys = (x: number, y: number) => {
    const threshold = baseRadius * 0.4;
    
    const forwardActive = y < -threshold;
    const backwardActive = y > threshold;
    const leftActive = x < -threshold;
    const rightActive = x > threshold;
    
    // These are relative so we just set active ones
    forwardActive ? dispatchKey('KeyW', 'keydown') : dispatchKey('KeyW', 'keyup');
    backwardActive ? dispatchKey('KeyS', 'keydown') : dispatchKey('KeyS', 'keyup');
    leftActive ? dispatchKey('KeyA', 'keydown') : dispatchKey('KeyA', 'keyup');
    rightActive ? dispatchKey('KeyD', 'keydown') : dispatchKey('KeyD', 'keyup');
  };

  // Handle camera joystick
  const handleCameraStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    if (!cameraBaseRef.current) return;
    
    const rect = cameraBaseRef.current.getBoundingClientRect();
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    cameraTouchRef.current = touch.identifier;
    updateCameraJoystick(touch.clientX - rect.left - centerX, touch.clientY - rect.top - centerY);
  };

  const handleCameraMove = (e: React.TouchEvent) => {
    if (cameraTouchRef.current === null || !cameraBaseRef.current) return;
    
    const touch = Array.from(e.touches).find(t => t.identifier === cameraTouchRef.current);
    if (!touch) return;
    
    const rect = cameraBaseRef.current.getBoundingClientRect();
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    updateCameraJoystick(touch.clientX - rect.left - centerX, touch.clientY - rect.top - centerY);
  };

  const handleCameraEnd = (e: React.TouchEvent) => {
    const touch = Array.from(e.changedTouches).find(t => t.identifier === cameraTouchRef.current);
    if (touch) {
      cameraTouchRef.current = null;
      setCameraJoystick({ x: 0, y: 0, active: false });
      setLookDelta(0, 0);
    }
  };

  const updateCameraJoystick = (x: number, y: number) => {
    const distance = Math.sqrt(x * x + y * y);
    let normalizedX = x;
    let normalizedY = y;
    
    if (distance > baseRadius) {
      normalizedX = (x / distance) * baseRadius;
      normalizedY = (y / distance) * baseRadius;
    }
    
    setCameraJoystick({ 
      x: normalizedX, 
      y: normalizedY, 
      active: distance > 5 
    });
    
    // Send camera delta (sensitivity adjusted)
    setLookDelta(normalizedX * 0.1, normalizedY * 0.1);
  };

  const dispatchKey = (code: string, type: 'keydown' | 'keyup') => {
    const event = new KeyboardEvent(type, {
      code,
      key: code === 'KeyW' ? 'w' : code === 'KeyA' ? 'a' : code === 'KeyS' ? 's' : code === 'KeyD' ? 'd' : code,
      bubbles: true,
      cancelable: true
    });
    window.dispatchEvent(event);
    document.dispatchEvent(event);
  };

  return (
    <div className="lg:hidden fixed inset-0 pointer-events-none">
      {/* Movement Joystick - Left Side */}
      <div 
        ref={movementBaseRef}
        onTouchStart={handleMovementStart}
        onTouchMove={handleMovementMove}
        onTouchEnd={handleMovementEnd}
        className="absolute bottom-4 left-4 pointer-events-auto"
        style={{ width: '140px', height: '140px' }}
      >
        <div className="relative w-full h-full">
          {/* Base circle */}
          <div 
            className="absolute inset-0 bg-blue-500/30 rounded-full border-2 border-blue-400/50"
          />
          
          {/* Joystick stick */}
          <div
            className={`absolute w-20 h-20 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full shadow-lg transition-colors ${
              movementJoystick.active ? 'shadow-blue-500/50' : ''
            }`}
            style={{
              left: `${70 + movementJoystick.x - 40}px`,
              top: `${70 + movementJoystick.y - 40}px`,
              transition: movementJoystick.active ? 'none' : 'all 0.3s ease-out'
            }}
          />
        </div>
        <div className="text-center text-white text-xs font-bold mt-2">Move</div>
      </div>

      {/* Camera Joystick - Right Side */}
      <div 
        ref={cameraBaseRef}
        onTouchStart={handleCameraStart}
        onTouchMove={handleCameraMove}
        onTouchEnd={handleCameraEnd}
        className="absolute bottom-4 right-4 pointer-events-auto"
        style={{ width: '140px', height: '140px' }}
      >
        <div className="relative w-full h-full">
          {/* Base circle */}
          <div 
            className="absolute inset-0 bg-purple-500/30 rounded-full border-2 border-purple-400/50"
          />
          
          {/* Joystick stick */}
          <div
            className={`absolute w-20 h-20 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full shadow-lg transition-colors ${
              cameraJoystick.active ? 'shadow-purple-500/50' : ''
            }`}
            style={{
              left: `${70 + cameraJoystick.x - 40}px`,
              top: `${70 + cameraJoystick.y - 40}px`,
              transition: cameraJoystick.active ? 'none' : 'all 0.3s ease-out'
            }}
          />
        </div>
        <div className="text-center text-white text-xs font-bold mt-2">Look</div>
      </div>

      {/* Jump Button - Below Camera */}
      <button
        onTouchStart={() => dispatchKey('Space', 'keydown')}
        onTouchEnd={() => dispatchKey('Space', 'keyup')}
        onMouseDown={() => dispatchKey('Space', 'keydown')}
        onMouseUp={() => dispatchKey('Space', 'keyup')}
        className="absolute bottom-4 right-40 pointer-events-auto px-6 py-3 bg-green-500/70 hover:bg-green-600/70 text-white font-bold rounded-lg shadow-lg active:scale-95 transition-transform lg:hidden"
      >
        JUMP
      </button>
    </div>
  );
}
