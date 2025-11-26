import { useEffect, useRef } from 'react';

interface TouchZone {
  type: 'forward' | 'backward' | 'left' | 'right' | 'jump' | 'fire';
  x: number;
  y: number;
  width: number;
  height: number;
}

export function MobileTouchControls() {
  const activeKeysRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    const touchZones: TouchZone[] = [
      // Left side - movement (lower left quadrant)
      { type: 'forward', x: 0, y: 0, width: 0.25, height: 0.25 },
      { type: 'backward', x: 0, y: 0.25, width: 0.25, height: 0.25 },
      { type: 'left', x: 0, y: 0.5, width: 0.25, height: 0.25 },
      { type: 'right', x: 0.25, y: 0.5, width: 0.25, height: 0.25 },
      // Right side - actions (lower right quadrant)
      { type: 'jump', x: 0.75, y: 0.5, width: 0.25, height: 0.25 },
      { type: 'fire', x: 0.75, y: 0.75, width: 0.25, height: 0.25 },
    ];

    const handleTouchStart = (e: TouchEvent) => {
      for (let i = 0; i < e.touches.length; i++) {
        const touch = e.touches[i];
        const rect = (e.target as HTMLElement).getBoundingClientRect();
        const relX = (touch.clientX - rect.left) / rect.width;
        const relY = (touch.clientY - rect.top) / rect.height;

        for (const zone of touchZones) {
          if (
            relX >= zone.x &&
            relX < zone.x + zone.width &&
            relY >= zone.y &&
            relY < zone.y + zone.height
          ) {
            activeKeysRef.current.add(zone.type);
            
            // Simulate key press
            const keyMap: Record<string, string> = {
              forward: 'KeyW',
              backward: 'KeyS',
              left: 'KeyA',
              right: 'KeyD',
              jump: 'Space',
              fire: 'Mouse1'
            };
            
            const event = new KeyboardEvent('keydown', {
              code: keyMap[zone.type],
              key: zone.type === 'jump' ? ' ' : zone.type[0]
            });
            document.dispatchEvent(event);
          }
        }
      }
    };

    const handleTouchEnd = (e: TouchEvent) => {
      const rect = (e.target as HTMLElement).getBoundingClientRect();
      
      for (let i = 0; i < e.changedTouches.length; i++) {
        const touch = e.changedTouches[i];
        const relX = (touch.clientX - rect.left) / rect.width;
        const relY = (touch.clientY - rect.top) / rect.height;

        for (const zone of touchZones) {
          if (
            relX >= zone.x &&
            relX < zone.x + zone.width &&
            relY >= zone.y &&
            relY < zone.y + zone.height
          ) {
            activeKeysRef.current.delete(zone.type);
            
            const keyMap: Record<string, string> = {
              forward: 'KeyW',
              backward: 'KeyS',
              left: 'KeyA',
              right: 'KeyD',
              jump: 'Space',
              fire: 'Mouse1'
            };
            
            const event = new KeyboardEvent('keyup', {
              code: keyMap[zone.type],
              key: zone.type === 'jump' ? ' ' : zone.type[0]
            });
            document.dispatchEvent(event);
          }
        }
      }
    };

    const canvas = document.querySelector('canvas');
    if (canvas) {
      canvas.addEventListener('touchstart', handleTouchStart, false);
      canvas.addEventListener('touchend', handleTouchEnd, false);
    }

    return () => {
      if (canvas) {
        canvas.removeEventListener('touchstart', handleTouchStart);
        canvas.removeEventListener('touchend', handleTouchEnd);
      }
    };
  }, []);

  return (
    <div className="lg:hidden absolute inset-0 pointer-events-none">
      {/* Left side - Movement buttons */}
      <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 pointer-events-auto">
        <div className="grid grid-cols-2 gap-1 sm:gap-2">
          <button className="w-12 h-12 sm:w-14 sm:h-14 bg-blue-500/60 rounded-lg font-bold text-white hover:bg-blue-600 active:bg-blue-700 transition text-sm sm:text-base"
            onTouchStart={(e) => {
              const event = new KeyboardEvent('keydown', { code: 'KeyW' });
              document.dispatchEvent(event);
            }}
            onTouchEnd={() => {
              const event = new KeyboardEvent('keyup', { code: 'KeyW' });
              document.dispatchEvent(event);
            }}>
            ↑
          </button>
          <div></div>
          <button className="w-12 h-12 sm:w-14 sm:h-14 bg-blue-500/60 rounded-lg font-bold text-white hover:bg-blue-600 active:bg-blue-700 transition text-sm sm:text-base"
            onTouchStart={() => {
              const event = new KeyboardEvent('keydown', { code: 'KeyA' });
              document.dispatchEvent(event);
            }}
            onTouchEnd={() => {
              const event = new KeyboardEvent('keyup', { code: 'KeyA' });
              document.dispatchEvent(event);
            }}>
            ←
          </button>
          <button className="w-12 h-12 sm:w-14 sm:h-14 bg-blue-500/60 rounded-lg font-bold text-white hover:bg-blue-600 active:bg-blue-700 transition text-sm sm:text-base"
            onTouchStart={() => {
              const event = new KeyboardEvent('keydown', { code: 'KeyD' });
              document.dispatchEvent(event);
            }}
            onTouchEnd={() => {
              const event = new KeyboardEvent('keyup', { code: 'KeyD' });
              document.dispatchEvent(event);
            }}>
            →
          </button>
        </div>
        <button className="w-full mt-1 sm:mt-2 px-4 py-2 bg-blue-500/60 rounded-lg font-bold text-white hover:bg-blue-600 active:bg-blue-700 transition text-sm"
          onTouchStart={() => {
            const event = new KeyboardEvent('keydown', { code: 'KeyS' });
            document.dispatchEvent(event);
          }}
          onTouchEnd={() => {
            const event = new KeyboardEvent('keyup', { code: 'KeyS' });
            document.dispatchEvent(event);
          }}>
          ↓
        </button>
      </div>

      {/* Right side - Action buttons */}
      <div className="absolute bottom-3 sm:bottom-4 right-3 sm:right-4 pointer-events-auto flex gap-1 sm:gap-2">
        <button className="w-12 h-12 sm:w-14 sm:h-14 bg-green-500/60 rounded-lg font-bold text-white hover:bg-green-600 active:bg-green-700 transition text-sm sm:text-base"
          onTouchStart={() => {
            const event = new KeyboardEvent('keydown', { code: 'Space' });
            document.dispatchEvent(event);
          }}
          onTouchEnd={() => {
            const event = new KeyboardEvent('keyup', { code: 'Space' });
            document.dispatchEvent(event);
          }}>
          JUMP
        </button>
        <button className="w-14 h-14 bg-red-500/60 rounded-lg font-bold text-white hover:bg-red-600 active:bg-red-700 transition"
          onTouchStart={() => {
            const event = new MouseEvent('click');
            document.dispatchEvent(event);
          }}>
          FIRE
        </button>
      </div>
    </div>
  );
}
