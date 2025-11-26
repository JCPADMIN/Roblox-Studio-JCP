import { useState } from 'react';
import { ChevronUp, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';

export function MobileTouchControls() {
  const [pressedKeys, setPressedKeys] = useState<Set<string>>(new Set());

  const dispatchKeyEvent = (code: string, type: 'keydown' | 'keyup') => {
    const keyMap: Record<string, string> = {
      'KeyW': 'w',
      'KeyA': 'a',
      'KeyS': 's',
      'KeyD': 'd',
      'Space': ' '
    };

    const event = new KeyboardEvent(type, {
      code,
      key: keyMap[code] || code,
      bubbles: true,
      cancelable: true
    });
    window.dispatchEvent(event);
    document.dispatchEvent(event);
  };

  const handleButtonDown = (code: string) => {
    setPressedKeys(prev => new Set(prev).add(code));
    dispatchKeyEvent(code, 'keydown');
  };

  const handleButtonUp = (code: string) => {
    setPressedKeys(prev => {
      const next = new Set(prev);
      next.delete(code);
      return next;
    });
    dispatchKeyEvent(code, 'keyup');
  };

  const isPressed = (code: string) => pressedKeys.has(code);

  return (
    <div className="lg:hidden fixed inset-0 pointer-events-none">
      {/* Left side - Movement controls */}
      <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 pointer-events-auto">
        <div className="flex flex-col gap-1 sm:gap-2">
          {/* Forward button */}
          <button
            onMouseDown={() => handleButtonDown('KeyW')}
            onMouseUp={() => handleButtonUp('KeyW')}
            onTouchStart={(e) => {
              e.preventDefault();
              handleButtonDown('KeyW');
            }}
            onTouchEnd={(e) => {
              e.preventDefault();
              handleButtonUp('KeyW');
            }}
            className={`w-14 h-14 sm:w-16 sm:h-16 rounded-lg font-bold text-white transition flex items-center justify-center transform active:scale-95 ${
              isPressed('KeyW')
                ? 'bg-blue-600 shadow-lg shadow-blue-500/50'
                : 'bg-blue-500/70 hover:bg-blue-600/70'
            }`}
          >
            <ChevronUp className="w-6 h-6 sm:w-8 sm:h-8" />
          </button>

          {/* Left and Right buttons */}
          <div className="flex gap-1 sm:gap-2">
            <button
              onMouseDown={() => handleButtonDown('KeyA')}
              onMouseUp={() => handleButtonUp('KeyA')}
              onTouchStart={(e) => {
                e.preventDefault();
                handleButtonDown('KeyA');
              }}
              onTouchEnd={(e) => {
                e.preventDefault();
                handleButtonUp('KeyA');
              }}
              className={`w-14 h-14 sm:w-16 sm:h-16 rounded-lg font-bold text-white transition flex items-center justify-center transform active:scale-95 ${
                isPressed('KeyA')
                  ? 'bg-blue-600 shadow-lg shadow-blue-500/50'
                  : 'bg-blue-500/70 hover:bg-blue-600/70'
              }`}
            >
              <ChevronLeft className="w-6 h-6 sm:w-8 sm:h-8" />
            </button>

            <button
              onMouseDown={() => handleButtonDown('KeyD')}
              onMouseUp={() => handleButtonUp('KeyD')}
              onTouchStart={(e) => {
                e.preventDefault();
                handleButtonDown('KeyD');
              }}
              onTouchEnd={(e) => {
                e.preventDefault();
                handleButtonUp('KeyD');
              }}
              className={`w-14 h-14 sm:w-16 sm:h-16 rounded-lg font-bold text-white transition flex items-center justify-center transform active:scale-95 ${
                isPressed('KeyD')
                  ? 'bg-blue-600 shadow-lg shadow-blue-500/50'
                  : 'bg-blue-500/70 hover:bg-blue-600/70'
              }`}
            >
              <ChevronRight className="w-6 h-6 sm:w-8 sm:h-8" />
            </button>
          </div>

          {/* Backward button */}
          <button
            onMouseDown={() => handleButtonDown('KeyS')}
            onMouseUp={() => handleButtonUp('KeyS')}
            onTouchStart={(e) => {
              e.preventDefault();
              handleButtonDown('KeyS');
            }}
            onTouchEnd={(e) => {
              e.preventDefault();
              handleButtonUp('KeyS');
            }}
            className={`w-14 h-14 sm:w-16 sm:h-16 rounded-lg font-bold text-white transition flex items-center justify-center transform active:scale-95 ${
              isPressed('KeyS')
                ? 'bg-blue-600 shadow-lg shadow-blue-500/50'
                : 'bg-blue-500/70 hover:bg-blue-600/70'
            }`}
          >
            <ChevronDown className="w-6 h-6 sm:w-8 sm:h-8" />
          </button>
        </div>
      </div>

      {/* Right side - Action controls */}
      <div className="absolute bottom-3 sm:bottom-4 right-3 sm:right-4 pointer-events-auto flex gap-1 sm:gap-2 flex-col">
        <button
          onMouseDown={() => handleButtonDown('Space')}
          onMouseUp={() => handleButtonUp('Space')}
          onTouchStart={(e) => {
            e.preventDefault();
            handleButtonDown('Space');
          }}
          onTouchEnd={(e) => {
            e.preventDefault();
            handleButtonUp('Space');
          }}
          className={`px-4 py-3 sm:px-6 sm:py-4 rounded-lg font-bold text-white transition transform active:scale-95 ${
            isPressed('Space')
              ? 'bg-green-600 shadow-lg shadow-green-500/50'
              : 'bg-green-500/70 hover:bg-green-600/70'
          }`}
        >
          JUMP
        </button>
      </div>
    </div>
  );
}
