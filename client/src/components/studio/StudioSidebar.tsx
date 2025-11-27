import { useStudio, ObjectType } from "@/lib/stores/useStudio";
import { Box, Circle, Cylinder, Square, Triangle, Layers, Cone, Loader, Navigation, Donut } from "lucide-react";
import { useState } from "react";

const shapeCategories: { category: string; shapes: { type: ObjectType; icon: any; label: string }[] }[] = [
  {
    category: "Basic Parts",
    shapes: [
      { type: "cube", icon: Box, label: "Cube" },
      { type: "platform", icon: Square, label: "Platform" },
      { type: "wedge", icon: Triangle, label: "Wedge" },
      { type: "ramp", icon: Navigation, label: "Ramp" },
    ]
  },
  {
    category: "Solid Objects",
    shapes: [
      { type: "sphere", icon: Circle, label: "Sphere" },
      { type: "cylinder", icon: Cylinder, label: "Cylinder" },
      { type: "cone", icon: Cone, label: "Cone" },
      { type: "torus", icon: Donut, label: "Torus" },
    ]
  },
  {
    category: "Special",
    shapes: [
      { type: "stairs", icon: Loader, label: "Stairs" },
      { type: "spawn", icon: Circle, label: "Spawn" },
    ]
  },
  {
    category: "Organization",
    shapes: [
      { type: "model", icon: Box, label: "Model" },
      { type: "folder", icon: Layers, label: "Folder" },
    ]
  }
];

export function StudioSidebar() {
  const {
    objects,
    selectedObjectId,
    selectObject,
    objectToAdd,
    setObjectToAdd,
    currentTool,
    setTool,
    addObject
  } = useStudio();
  
  const [searchQuery, setSearchQuery] = useState("");
  
  const filteredObjects = objects.filter(obj => 
    obj.name.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  const handleAddObject = (type: ObjectType) => {
    setObjectToAdd(type);
    if (currentTool !== "add") {
      addObject(type);
    }
  };
  
  return (
    <div className="w-64 bg-slate-800 border-r border-slate-700 flex flex-col">
      <div className="p-3 border-b border-slate-700 space-y-3">
        <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Toolbox</h2>
        
        {/* Shapes organized by category */}
        <div className="space-y-2">
          {shapeCategories.map((category) => (
            <div key={category.category} className="space-y-1">
              <h3 className="text-xs text-slate-500 font-semibold uppercase tracking-wide px-1">
                {category.category}
              </h3>
              <div className="grid grid-cols-4 gap-1">
                {category.shapes.map((obj) => (
                  <button
                    key={obj.type}
                    onClick={() => handleAddObject(obj.type)}
                    className={`p-2 rounded flex flex-col items-center gap-1 transition ${
                      objectToAdd === obj.type && currentTool === "add"
                        ? "bg-blue-600 text-white"
                        : "bg-slate-700 text-slate-300 hover:bg-slate-600 hover:text-white"
                    }`}
                    title={`Add ${obj.label}`}
                  >
                    <obj.icon className="w-4 h-4" />
                    <span className="text-xs text-center leading-tight">{obj.label}</span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Objects list separator */}
      <div className="border-t border-slate-700/50" />
      
      <div className="flex-1 overflow-auto p-3 flex flex-col">
        <div className="mb-3 space-y-2">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
            <Layers className="w-3.5 h-3.5" />
            Objects ({filteredObjects.length})
          </h3>
          <input
            type="text"
            placeholder="Search objects..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-2 py-1 bg-slate-900 border border-slate-600 rounded text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
          />
        </div>
        <div className="space-y-0.5 flex-1 overflow-auto">
          {filteredObjects.length === 0 ? (
            <div className="text-xs text-slate-500 text-center py-4">
              No objects yet
            </div>
          ) : (
            filteredObjects.map((obj) => {
              const allShapes = shapeCategories.flatMap(c => c.shapes);
              const typeInfo = allShapes.find((t) => t.type === obj.type);
              const Icon = typeInfo?.icon || Box;
              
              return (
                <button
                  key={obj.id}
                  onClick={() => selectObject(obj.id)}
                  className={`w-full px-2 py-1.5 rounded flex items-center gap-2 transition text-left text-xs ${
                    selectedObjectId === obj.id
                      ? "bg-blue-600 text-white"
                      : "text-slate-300 hover:bg-slate-700/50"
                  }`}
                >
                  <div
                    className="w-3 h-3 rounded flex-shrink-0 border border-slate-600"
                    style={{ backgroundColor: obj.color }}
                  />
                  <Icon className="w-3.5 h-3.5 flex-shrink-0" />
                  <span className="truncate flex-1">{obj.name}</span>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
