import { useStudio } from "@/lib/stores/useStudio";
import { Box, Circle, Cylinder, Triangle, Cone, Donut, Search } from "lucide-react";
import { useState } from "react";

const PARTS = [
  { type: "cube", icon: Box, label: "Part" },
  { type: "sphere", icon: Circle, label: "Sphere" },
  { type: "cylinder", icon: Cylinder, label: "Cylinder" },
  { type: "wedge", icon: Triangle, label: "Wedge" },
  { type: "cone", icon: Cone, label: "Cone" },
  { type: "torus", icon: Donut, label: "Torus" },
];

export function StudioSidebar() {
  const { addObject } = useStudio();
  const [searchQuery, setSearchQuery] = useState("");

  const handleAddPart = (type: string) => {
    console.log("Toolbox: Adding part:", type);
    addObject(type as any);
  };

  return (
    <div className="w-56 bg-gray-800 border-r border-gray-700 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="p-3 border-b border-gray-700 bg-gray-900">
        <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Toolbox</h2>

        {/* Search */}
        <div className="flex items-center gap-2 px-2 py-1.5 bg-gray-700 rounded">
          <Search className="w-3.5 h-3.5 text-gray-500" />
          <input
            type="text"
            placeholder="Search assets..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 bg-transparent text-xs text-gray-300 placeholder-gray-500 outline-none"
          />
        </div>
      </div>

      {/* Parts section */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-3 space-y-3">
          {/* Parts category */}
          <div>
            <h3 className="text-xs text-gray-500 font-semibold uppercase tracking-wide px-1 mb-2">Parts</h3>
            <div className="grid grid-cols-3 gap-2">
              {PARTS.map((part) => {
                const Icon = part.icon;
                return (
                  <button
                    key={part.type}
                    onClick={() => handleAddPart(part.type)}
                    className="flex flex-col items-center gap-1 p-2 rounded bg-gray-700 hover:bg-gray-600 text-gray-300 hover:text-white transition"
                    title={`Add ${part.label}`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="text-xs text-center leading-tight">{part.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Effects category */}
          <div>
            <h3 className="text-xs text-gray-500 font-semibold uppercase tracking-wide px-1 mb-2">Effects</h3>
            <div className="text-xs text-gray-500 text-center py-4">
              (Effects coming soon)
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
