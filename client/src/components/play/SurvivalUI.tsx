import React, { useEffect, useState } from 'react';
import { useSurvivalStats } from '@/lib/stores/useSurvivalStats';
import { useEatingNotification } from '@/lib/stores/useEatingNotification';
import { Gamepad2 } from 'lucide-react';

export function SurvivalUI() {
  const { health, maxHealth, food, maxFood, stamina, maxStamina, updateHealth, updateFood, updateStamina } = useSurvivalStats();
  const { notifications } = useEatingNotification();
  const [isSleeping, setIsSleeping] = useState(false);

  // Simulate survival mechanics
  useEffect(() => {
    const interval = setInterval(() => {
      if (isSleeping) {
        // Sleeping restores food and stamina
        updateFood(0.5);
        updateStamina(1);
      } else {
        // Food decreases over time
        updateFood(-0.2);
        
        // If food is low, health decreases
        if (food < 20) {
          updateHealth(-0.1);
        }
        
        // Stamina regenerates when not sprinting
        if (stamina < maxStamina) {
          updateStamina(0.5);
        }
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [food, stamina, maxStamina, isSleeping, updateFood, updateHealth, updateStamina]);

  const handleSleep = () => {
    setIsSleeping(!isSleeping);
  };

  const healthPercent = (health / maxHealth) * 100;
  const foodPercent = (food / maxFood) * 100;
  const staminaPercent = (stamina / maxStamina) * 100;

  const getHealthColor = () => {
    if (healthPercent > 60) return 'bg-green-500';
    if (healthPercent > 30) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const getFoodColor = () => {
    if (foodPercent > 60) return 'bg-blue-500';
    if (foodPercent > 30) return 'bg-orange-500';
    return 'bg-red-500';
  };

  return (
    <div className="fixed top-20 sm:top-16 left-2 sm:left-4 z-30 pointer-events-none lg:top-4">
      {/* Health Bar */}
      <div className="bg-black/60 backdrop-blur-md rounded-lg p-2 sm:p-3 mb-2 sm:mb-3 border border-red-500/50 shadow-lg">
        <div className="text-red-400 text-xs sm:text-sm font-bold mb-1">❤️ Health</div>
        <div className="w-28 sm:w-40 h-3 sm:h-4 bg-slate-700 rounded-full overflow-hidden">
          <div
            className={`h-full ${getHealthColor()} transition-all duration-200`}
            style={{ width: `${healthPercent}%` }}
          />
        </div>
        <div className="text-xs text-slate-300 mt-1">{Math.max(0, Math.floor(health))}/{maxHealth}</div>
      </div>

      {/* Food Bar */}
      <div className="bg-black/60 backdrop-blur-md rounded-lg p-2 sm:p-3 mb-2 sm:mb-3 border border-orange-500/50 shadow-lg">
        <div className="text-orange-400 text-xs sm:text-sm font-bold mb-1">🍖 Food</div>
        <div className="w-28 sm:w-40 h-3 sm:h-4 bg-slate-700 rounded-full overflow-hidden">
          <div
            className={`h-full ${getFoodColor()} transition-all duration-200`}
            style={{ width: `${foodPercent}%` }}
          />
        </div>
        <div className="text-xs text-slate-300 mt-1">{Math.max(0, Math.floor(food))}/{maxFood}</div>
      </div>

      {/* Stamina Bar */}
      <div className="bg-black/60 backdrop-blur-md rounded-lg p-2 sm:p-3 border border-blue-500/50 shadow-lg">
        <div className="text-blue-400 text-xs sm:text-sm font-bold mb-1">⚡ Stamina</div>
        <div className="w-28 sm:w-40 h-3 sm:h-4 bg-slate-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-500 transition-all duration-200"
            style={{ width: `${staminaPercent}%` }}
          />
        </div>
        <div className="text-xs text-slate-300 mt-1">{Math.max(0, Math.floor(stamina))}/{maxStamina}</div>
      </div>

      {/* Tips - Hidden on very small screens */}
      <div className="hidden sm:block bg-black/60 backdrop-blur-md rounded-lg p-2 sm:p-3 mt-2 sm:mt-3 border border-slate-600/50 shadow-lg text-xs text-slate-400 max-w-40">
        <div className="font-bold text-slate-300 mb-1">💡 Tips:</div>
        <ul className="space-y-1 text-xs">
          <li>• Find red berries to eat</li>
          <li>• Health drops if hungry</li>
          <li>• Sprint uses stamina</li>
        </ul>
      </div>
    </div>
  );
}
