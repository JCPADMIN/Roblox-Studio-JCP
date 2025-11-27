import { useState } from "react";
import { useGameSettings } from "@/lib/stores/useGameSettings";
import { Settings, X } from "lucide-react";

export function GameSettings() {
  const { settings, updateSetting, resetSettings } = useGameSettings();
  const [showSettings, setShowSettings] = useState(false);

  return (
    <>
      {/* Settings Button */}
      <button
        onClick={() => setShowSettings(!showSettings)}
        className="fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-slate-900/80 backdrop-blur-md p-3 rounded-lg border border-slate-700/50 shadow-lg text-white hover:bg-slate-800 transition z-20"
        title="Game Settings (ESC)"
      >
        <Settings className="w-5 h-5" />
      </button>

      {/* Settings Panel */}
      {showSettings && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm z-40">
          <div className="bg-slate-800 rounded-2xl p-8 max-w-md w-full mx-4 border border-slate-700 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">Game Settings</h2>
              <button
                onClick={() => setShowSettings(false)}
                className="p-2 hover:bg-slate-700 rounded-lg transition"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>

            <div className="space-y-6">
              {/* Arrow Rotation Speed */}
              <div>
                <label className="block text-white font-semibold mb-2">
                  Arrow Rotation Speed
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min="0.05"
                    max="0.5"
                    step="0.05"
                    value={settings.arrowRotationSpeed}
                    onChange={(e) =>
                      updateSetting("arrowRotationSpeed", parseFloat(e.target.value))
                    }
                    className="flex-1 h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer"
                  />
                  <span className="text-slate-300 font-mono w-8">
                    {settings.arrowRotationSpeed.toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Mouse Sensitivity */}
              <div>
                <label className="block text-white font-semibold mb-2">
                  Mouse Sensitivity
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min="0.002"
                    max="0.02"
                    step="0.001"
                    value={settings.mouseSensitivity}
                    onChange={(e) =>
                      updateSetting("mouseSensitivity", parseFloat(e.target.value))
                    }
                    className="flex-1 h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer"
                  />
                  <span className="text-slate-300 font-mono w-12">
                    {settings.mouseSensitivity.toFixed(3)}
                  </span>
                </div>
              </div>

              {/* Camera Distance */}
              <div>
                <label className="block text-white font-semibold mb-2">
                  Camera Distance
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min="2"
                    max="15"
                    step="0.5"
                    value={settings.cameraDistance}
                    onChange={(e) =>
                      updateSetting("cameraDistance", parseFloat(e.target.value))
                    }
                    className="flex-1 h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer"
                  />
                  <span className="text-slate-300 font-mono w-8">
                    {settings.cameraDistance.toFixed(1)}
                  </span>
                </div>
              </div>

              {/* Camera Height */}
              <div>
                <label className="block text-white font-semibold mb-2">
                  Camera Height
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min="1"
                    max="5"
                    step="0.25"
                    value={settings.cameraHeight}
                    onChange={(e) =>
                      updateSetting("cameraHeight", parseFloat(e.target.value))
                    }
                    className="flex-1 h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer"
                  />
                  <span className="text-slate-300 font-mono w-8">
                    {settings.cameraHeight.toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Car Steering Sensitivity */}
              <div>
                <label className="block text-white font-semibold mb-2">
                  🏎️ Car Steering Sensitivity
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min="0.05"
                    max="0.3"
                    step="0.01"
                    value={settings.carSteeringSensitivity}
                    onChange={(e) =>
                      updateSetting("carSteeringSensitivity", parseFloat(e.target.value))
                    }
                    className="flex-1 h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer"
                  />
                  <span className="text-slate-300 font-mono w-8">
                    {settings.carSteeringSensitivity.toFixed(2)}
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-1">Lower = less turning, Higher = more turning</p>
              </div>

              {/* FOV */}
              <div>
                <label className="block text-white font-semibold mb-2">
                  Field of View (FOV)
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min="30"
                    max="120"
                    step="5"
                    value={settings.fov}
                    onChange={(e) =>
                      updateSetting("fov", parseFloat(e.target.value))
                    }
                    className="flex-1 h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer"
                  />
                  <span className="text-slate-300 font-mono w-8">
                    {settings.fov}°
                  </span>
                </div>
              </div>

              {/* Touch Sensitivity (Mobile Swipe) */}
              <div>
                <label className="block text-white font-semibold mb-2">
                  Touch Sensitivity (Mobile Swipe)
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min="0.002"
                    max="0.03"
                    step="0.001"
                    value={settings.touchSensitivity}
                    onChange={(e) =>
                      updateSetting("touchSensitivity", parseFloat(e.target.value))
                    }
                    className="flex-1 h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer"
                  />
                  <span className="text-slate-300 font-mono w-12">
                    {settings.touchSensitivity.toFixed(3)}
                  </span>
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-3 mt-8">
              <button
                onClick={() => {
                  resetSettings();
                }}
                className="flex-1 bg-slate-700 hover:bg-slate-600 text-white font-bold py-2 rounded-lg transition"
              >
                Reset
              </button>
              <button
                onClick={() => setShowSettings(false)}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded-lg transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
