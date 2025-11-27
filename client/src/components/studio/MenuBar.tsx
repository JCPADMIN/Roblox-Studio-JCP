import { useStudio } from "@/lib/stores/useStudio";
import { Settings } from "lucide-react";
import { useState } from "react";
import { WorldSettingsPanel } from "./WorldSettingsPanel";

export function MenuBar() {
  const { setMode, mode } = useStudio();
  const [showWorldSettings, setShowWorldSettings] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  const handlePlayClick = () => {
    setMode("play");
  };

  return (
    <>
      <div className="h-10 bg-gray-950 border-b border-gray-700 flex items-center justify-between px-3 gap-2">
        {/* Left menus */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveMenu(activeMenu === "file" ? null : "file")}
            className="px-3 py-1 text-sm text-gray-300 hover:bg-gray-800 rounded transition"
          >
            File
          </button>
          <button
            onClick={() => setActiveMenu(activeMenu === "edit" ? null : "edit")}
            className="px-3 py-1 text-sm text-gray-300 hover:bg-gray-800 rounded transition"
          >
            Edit
          </button>

          {/* Settings icon */}
          <button className="ml-2 p-1 text-gray-400 hover:text-gray-300 transition">
            <Settings className="w-4 h-4" />
          </button>
        </div>

        {/* Center tabs */}
        <div className="flex items-center gap-1">
          <button className="px-4 py-1 text-sm text-blue-400 bg-blue-500/20 rounded hover:bg-blue-500/30 transition font-semibold">
            Home
          </button>
          <button className="px-4 py-1 text-sm text-gray-400 hover:bg-gray-800 rounded transition">
            Model
          </button>
          <button className="px-4 py-1 text-sm text-gray-400 hover:bg-gray-800 rounded transition">
            Script
          </button>
          <button className="px-4 py-1 text-sm text-gray-400 hover:bg-gray-800 rounded transition">
            Avatar
          </button>
          <button className="px-4 py-1 text-sm text-gray-400 hover:bg-gray-800 rounded transition">
            Test
          </button>
          <button className="px-4 py-1 text-sm text-gray-400 hover:bg-gray-800 rounded transition">
            View
          </button>
          <button className="px-4 py-1 text-sm text-gray-400 hover:bg-gray-800 rounded transition">
            Plugins
          </button>
        </div>
      </div>

      {showWorldSettings && <WorldSettingsPanel onClose={() => setShowWorldSettings(false)} />}
    </>
  );
}
