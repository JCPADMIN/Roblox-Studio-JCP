import { useState, useRef } from 'react';
import { useMobileCamera } from '@/lib/stores/useMobileCamera';
import { useGameSettings } from '@/lib/stores/useGameSettings';

interface JoystickState {
  x: number;
  y: number;
  active: boolean;
}

export function MobileTouchControls() {
  const [movementJoystick, setMovementJoystick] = useState<JoystickState>({ x: 0, y: 0, active: false });
  
  const movementBaseRef = useRef<HTMLDivElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  const movementTouchRef = useRef<number | null>(null);
  const cameraTouchRef = useRef<number | null>(null);
  const lastCameraPos = useRef({ x: 0, y: 0 });
  
  const { setLookDelta } = useMobileCamera();
  const { settings } = useGameSettings();
  const baseRadius = 50;

  // Movement joystick handlers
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
    
    const threshold = baseRadius * 0.4;
    
    const forwardActive = normalizedY < -threshold;
    const backwardActive = normalizedY > threshold;
    const leftActive = normalizedX < -threshold;
    const rightActive = normalizedX > threshold;
    
    forwardActive ? dispatchKey('KeyW', 'keydown') : dispatchKey('KeyW', 'keyup');
    backwardActive ? dispatchKey('KeyS', 'keydown') : dispatchKey('KeyS', 'keyup');
    leftActive ? dispatchKey('KeyA', 'keydown') : dispatchKey('KeyA', 'keyup');
    rightActive ? dispatchKey('KeyD', 'keydown') : dispatchKey('KeyD', 'keyup');
  };

  // Screen swipe for camera
  const handleScreenTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    
    // Only handle if not touching movement joystick
    if (movementTouchRef.current !== null) return;
    
    cameraTouchRef.current = touch.identifier;
    lastCameraPos.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleScreenTouchMove = (e: React.TouchEvent) => {
    if (cameraTouchRef.current === null) return;
    
    const touch = Array.from(e.touches).find(t => t.identifier === cameraTouchRef.current);
    if (!touch) return;
    
    const deltaX = touch.clientX - lastCameraPos.current.x;
    const deltaY = touch.clientY - lastCameraPos.current.y;
    
    lastCameraPos.current = { x: touch.clientX, y: touch.clientY };
    
    // Apply touch sensitivity setting
    const sensitivity = settings.touchSensitivity;
    setLookDelta(deltaX * sensitivity, deltaY * sensitivity);
  };

  const handleScreenTouchEnd = (e: React.TouchEvent) => {
    const touch = Array.from(e.changedTouches).find(t => t.identifier === cameraTouchRef.current);
    if (touch) {
      cameraTouchRef.current = null;
      setLookDelta(0, 0);
    }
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
      {/* Full screen swipe area for camera */}
      <div 
        ref={screenRef}
        onTouchStart={handleScreenTouchStart}
        onTouchMove={handleScreenTouchMove}
        onTouchEnd={handleScreenTouchEnd}
        className="absolute inset-0 pointer-events-auto"
      />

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

      {/* Action Buttons - Bottom Right */}
      <div className="absolute bottom-4 right-4 pointer-events-auto flex gap-2 flex-col lg:hidden">
        <button
          onTouchStart={() => dispatchKey('Space', 'keydown')}
          onTouchEnd={() => dispatchKey('Space', 'keyup')}
          onMouseDown={() => dispatchKey('Space', 'keydown')}
          onMouseUp={() => dispatchKey('Space', 'keyup')}
          className="px-6 py-3 bg-green-500/70 hover:bg-green-600/70 text-white font-bold rounded-lg shadow-lg active:scale-95 transition-transform"
        >
          JUMP
        </button>
        <button
          onTouchStart={() => dispatchKey('ShiftLeft', 'keydown')}
          onTouchEnd={() => dispatchKey('ShiftLeft', 'keyup')}
          onMouseDown={() => dispatchKey('ShiftLeft', 'keydown')}
          onMouseUp={() => dispatchKey('ShiftLeft', 'keyup')}
          className="px-4 py-2 bg-orange-500/70 hover:bg-orange-600/70 text-white font-bold rounded-lg shadow-lg active:scale-95 transition-transform text-sm"
        >
          SPRINT
        </button>
      </div>

      {/* Info text */}
      <div className="absolute top-4 left-1/2 transform -translate-x-1/2 text-white text-xs bg-black/50 px-3 py-2 rounded-lg pointer-events-none lg:hidden">
        Swipe to look around
      </div>
    </div>
  );
}
