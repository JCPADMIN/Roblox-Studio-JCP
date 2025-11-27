import { useStudio } from "@/lib/stores/useStudio";
import { Sun, Moon, Cloud, Zap, ChevronDown } from "lucide-react";
import { useState } from "react";

export function LightingSettings() {
  const { worldSettings, updateWorldSettings } = useStudio();
  const [expandedSections, setExpandedSections] = useState({
    skybox: true,
    ambient: true,
    sun: true,
    effects: true,
  });

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const SKYBOX_OPTIONS = [
    { id: "day" as const, label: "☀️ Day", color: "#87CEEB" },
    { id: "sunset" as const, label: "🌅 Sunset", color: "#FF8C00" },
    { id: "night" as const, label: "🌙 Night", color: "#001a4d" },
    { id: "dawn" as const, label: "🌄 Dawn", color: "#FFB6C1" }
  ];

  return (
    <div className="flex flex-col h-full bg-gray-900 border-l border-gray-700">
      {/* Header */}
      <div className="p-3 border-b border-gray-700 flex-shrink-0">
        <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Lighting Settings</h2>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {/* Skybox Section */}
        <div className="border-b border-gray-700">
          <button
            onClick={() => toggleSection("skybox")}
            className="w-full flex items-center gap-2 px-4 py-3 hover:bg-gray-800 transition text-gray-300 font-semibold text-sm"
          >
            <ChevronDown className={`w-4 h-4 transition ${expandedSections.skybox ? "" : "-rotate-90"}`} />
            <Sun className="w-4 h-4 text-yellow-500" />
            Skybox & Environment
          </button>

          {expandedSections.skybox && (
            <div className="px-4 py-3 space-y-3 border-t border-gray-700">
              <div className="space-y-2">
                <label className="text-xs font-semibold text-gray-400 uppercase">Preset</label>
                <div className="grid grid-cols-2 gap-2">
                  {SKYBOX_OPTIONS.map(option => (
                    <button
                      key={option.id}
                      onClick={() => updateWorldSettings({ skybox: option.id })}
                      className={`px-2 py-2 rounded text-xs font-semibold transition ${
                        worldSettings.skybox === option.id
                          ? "bg-blue-600 text-white border-2 border-blue-500"
                          : "bg-gray-700 text-gray-300 border-2 border-gray-600 hover:border-gray-500"
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t border-gray-700">
                <label className="text-xs font-semibold text-gray-400 uppercase">Fog</label>
                <div className="flex items-center justify-between gap-2">
                  <label className="text-sm text-gray-300 flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={worldSettings.fogEnabled}
                      onChange={(e) => updateWorldSettings({ fogEnabled: e.target.checked })}
                      className="rounded"
                    />
                    Enable Fog
                  </label>
                </div>
                {worldSettings.fogEnabled && (
                  <div className="mt-2">
                    <label className="text-xs text-gray-400 mb-1 block">Distance: {worldSettings.fogDistance}</label>
                    <input
                      type="range"
                      min="50"
                      max="500"
                      value={worldSettings.fogDistance}
                      onChange={(e) => updateWorldSettings({ fogDistance: parseFloat(e.target.value) })}
                      className="w-full"
                    />
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Ambient Light Section */}
        <div className="border-b border-gray-700">
          <button
            onClick={() => toggleSection("ambient")}
            className="w-full flex items-center gap-2 px-4 py-3 hover:bg-gray-800 transition text-gray-300 font-semibold text-sm"
          >
            <ChevronDown className={`w-4 h-4 transition ${expandedSections.ambient ? "" : "-rotate-90"}`} />
            <Cloud className="w-4 h-4 text-blue-400" />
            Ambient Light
          </button>

          {expandedSections.ambient && (
            <div className="px-4 py-3 space-y-3 border-t border-gray-700">
              <div className="space-y-2">
                <label className="text-xs text-gray-400">Intensity: {worldSettings.ambientIntensity.toFixed(2)}</label>
                <input
                  type="range"
                  min="0"
                  max="2"
                  step="0.1"
                  value={worldSettings.ambientIntensity}
                  onChange={(e) => updateWorldSettings({ ambientIntensity: parseFloat(e.target.value) })}
                  className="w-full"
                />
              </div>

              <div className="flex gap-1 pt-1">
                {[0.3, 0.5, 0.7, 1].map(val => (
                  <button
                    key={val}
                    onClick={() => updateWorldSettings({ ambientIntensity: val })}
                    className={`flex-1 px-2 py-1 rounded text-xs font-semibold transition ${
                      Math.abs(worldSettings.ambientIntensity - val) < 0.05
                        ? "bg-blue-600 text-white"
                        : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                    }`}
                  >
                    {val}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sun Light Section */}
        <div className="border-b border-gray-700">
          <button
            onClick={() => toggleSection("sun")}
            className="w-full flex items-center gap-2 px-4 py-3 hover:bg-gray-800 transition text-gray-300 font-semibold text-sm"
          >
            <ChevronDown className={`w-4 h-4 transition ${expandedSections.sun ? "" : "-rotate-90"}`} />
            <Zap className="w-4 h-4 text-yellow-400" />
            Sun Light
          </button>

          {expandedSections.sun && (
            <div className="px-4 py-3 space-y-3 border-t border-gray-700">
              <div className="space-y-2">
                <label className="text-xs text-gray-400">Intensity: {worldSettings.sunIntensity.toFixed(2)}</label>
                <input
                  type="range"
                  min="0"
                  max="3"
                  step="0.1"
                  value={worldSettings.sunIntensity}
                  onChange={(e) => updateWorldSettings({ sunIntensity: parseFloat(e.target.value) })}
                  className="w-full"
                />
              </div>

              <div className="flex gap-1 pt-1">
                {[0.5, 1, 1.5, 2].map(val => (
                  <button
                    key={val}
                    onClick={() => updateWorldSettings({ sunIntensity: val })}
                    className={`flex-1 px-2 py-1 rounded text-xs font-semibold transition ${
                      Math.abs(worldSettings.sunIntensity - val) < 0.05
                        ? "bg-blue-600 text-white"
                        : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                    }`}
                  >
                    {val}
                  </button>
                ))}
              </div>

              <div className="space-y-2 pt-3 border-t border-gray-700">
                <label className="text-xs font-semibold text-gray-400 uppercase">Sun Position</label>
                {['X', 'Y', 'Z'].map((axis, i) => (
                  <div key={axis} className="space-y-1">
                    <label className="text-xs text-gray-400">{axis}: {worldSettings.sunPosition[i].toFixed(0)}</label>
                    <input
                      type="range"
                      min="-200"
                      max="200"
                      value={worldSettings.sunPosition[i]}
                      onChange={(e) => {
                        const newPos = [...worldSettings.sunPosition] as [number, number, number];
                        newPos[i] = parseFloat(e.target.value);
                        updateWorldSettings({ sunPosition: newPos });
                      }}
                      className="w-full"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Quick Presets */}
        <div className="p-4 border-t border-gray-700">
          <label className="text-xs font-semibold text-gray-400 uppercase block mb-2">Quick Presets</label>
          <div className="space-y-2">
            <button
              onClick={() => updateWorldSettings({
                skybox: "day",
                ambientIntensity: 0.5,
                sunIntensity: 1.5,
                sunPosition: [100, 100, 50],
                fogEnabled: true,
                fogDistance: 200
              })}
              className="w-full px-3 py-2 rounded bg-gradient-to-r from-yellow-600 to-yellow-500 text-white text-xs font-semibold hover:from-yellow-500 hover:to-yellow-400 transition"
            >
              🌞 Bright Day
            </button>
            <button
              onClick={() => updateWorldSettings({
                skybox: "sunset",
                ambientIntensity: 0.4,
                sunIntensity: 1.2,
                sunPosition: [50, 30, 50],
                fogEnabled: true,
                fogDistance: 150
              })}
              className="w-full px-3 py-2 rounded bg-gradient-to-r from-orange-600 to-orange-500 text-white text-xs font-semibold hover:from-orange-500 hover:to-orange-400 transition"
            >
              🌅 Sunset
            </button>
            <button
              onClick={() => updateWorldSettings({
                skybox: "night",
                ambientIntensity: 0.2,
                sunIntensity: 0.3,
                sunPosition: [-100, -50, 50],
                fogEnabled: true,
                fogDistance: 100
              })}
              className="w-full px-3 py-2 rounded bg-gradient-to-r from-blue-900 to-indigo-900 text-white text-xs font-semibold hover:from-blue-800 hover:to-indigo-800 transition"
            >
              🌙 Night
            </button>
            <button
              onClick={() => updateWorldSettings({
                skybox: "dawn",
                ambientIntensity: 0.6,
                sunIntensity: 1.3,
                sunPosition: [80, 20, 50],
                fogEnabled: true,
                fogDistance: 180
              })}
              className="w-full px-3 py-2 rounded bg-gradient-to-r from-pink-600 to-rose-500 text-white text-xs font-semibold hover:from-pink-500 hover:to-rose-400 transition"
            >
              🌄 Dawn
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
