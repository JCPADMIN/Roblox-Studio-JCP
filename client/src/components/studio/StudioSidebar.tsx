import { useStudio } from "@/lib/stores/useStudio";
import { Box, Circle, Cylinder, Triangle, Cone, Donut, Library, Package, Folder } from "lucide-react";
import { useState } from "react";
import { PropLibrary } from "./PropLibrary";

const PARTS = [
  { type: "cube", icon: Box, label: "Part" },
  { type: "sphere", icon: Circle, label: "Sphere" },
  { type: "cylinder", icon: Cylinder, label: "Cylinder" },
  { type: "wedge", icon: Triangle, label: "Wedge" },
  { type: "cone", icon: Cone, label: "Cone" },
  { type: "torus", icon: Donut, label: "Torus" },
  { type: "model", icon: Package, label: "Model" },
  { type: "folder", icon: Folder, label: "Folder" },
];

export function StudioSidebar() {
  const { addObject } = useStudio();
  const [activeTab, setActiveTab] = useState<"basic" | "props">("basic");

  const handleAddPart = (type: string) => {
    console.log("Toolbox: Adding part:", type);
    addObject(type as any);
  };

  return (
    <div className="w-56 bg-gray-800 border-r border-gray-700 flex flex-col overflow-hidden">
      {/* Tabs */}
      <div className="flex border-b border-gray-700 bg-gray-900">
        <button
          onClick={() => setActiveTab("basic")}
          className={`flex-1 px-3 py-2 text-xs font-semibold transition ${
            activeTab === "basic"
              ? "text-blue-400 bg-blue-500/20 border-b-2 border-blue-500"
              : "text-gray-400 hover:text-gray-300"
          }`}
        >
          Basic
        </button>
        <button
          onClick={() => setActiveTab("props")}
          className={`flex-1 px-3 py-2 text-xs font-semibold transition flex items-center justify-center gap-1 ${
            activeTab === "props"
              ? "text-blue-400 bg-blue-500/20 border-b-2 border-blue-500"
              : "text-gray-400 hover:text-gray-300"
          }`}
        >
          <Library className="w-3.5 h-3.5" />
          Props
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-gray-800">
        {activeTab === "basic" ? (
          <div className="h-full">
            <div className="p-3 space-y-3">
              {/* Parts category */}
              <div>
                <h3 className="text-xs text-gray-500 font-semibold uppercase tracking-wide px-1 mb-2">Basic Parts</h3>
                <div className="grid grid-cols-3 gap-2">
                  {PARTS.map((part) => {
                    const Icon = part.icon;
                    return (
                      <div key={part.type} className="relative group">
                        <button
                          onClick={() => handleAddPart(part.type)}
                          className="w-full flex flex-col items-center gap-1 p-2 rounded bg-gray-700 hover:bg-gray-600 text-gray-300 hover:text-white transition"
                          title={`Add ${part.label}`}
                        >
                          <Icon className="w-5 h-5" />
                          <span className="text-xs text-center leading-tight">{part.label}</span>
                        </button>
                        {/* Plus button */}
                        <button
                          onClick={() => handleAddPart(part.type)}
                          className="absolute -top-2 -right-2 bg-blue-600 hover:bg-blue-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold opacity-0 group-hover:opacity-100 transition"
                          title={`Quick add ${part.label}`}
                        >
                          +
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <PropLibrary />
        )}
      </div>
    </div>
  );
}
