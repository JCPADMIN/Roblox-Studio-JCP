import { useStudio, ObjectType } from "@/lib/stores/useStudio";
import { Box, Circle, Cylinder, Square, Triangle, Layers, Cone, Loader, Navigation, Donut } from "lucide-react";

const objectTypes: { type: ObjectType; icon: any; label: string }[] = [
  { type: "cube", icon: Box, label: "Cube" },
  { type: "sphere", icon: Circle, label: "Sphere" },
  { type: "cylinder", icon: Cylinder, label: "Cylinder" },
  { type: "platform", icon: Square, label: "Platform" },
  { type: "wedge", icon: Triangle, label: "Wedge" },
  { type: "cone", icon: Cone, label: "Cone" },
  { type: "torus", icon: Donut, label: "Torus" },
  { type: "ramp", icon: Navigation, label: "Ramp" },
  { type: "stairs", icon: Loader, label: "Stairs" },
  { type: "spawn", icon: Circle, label: "Spawn" }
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
  
  const handleAddObject = (type: ObjectType) => {
    setObjectToAdd(type);
    if (currentTool !== "add") {
      addObject(type);
    }
  };
  
  return (
    <div className="w-64 bg-slate-800 border-r border-slate-700 flex flex-col">
      <div className="p-4 border-b border-slate-700">
        <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wide mb-3">
          Toolbox
        </h2>
        <div className="grid grid-cols-3 gap-2">
          {objectTypes.map((obj) => (
            <button
              key={obj.type}
              onClick={() => handleAddObject(obj.type)}
              className={`p-3 rounded-lg flex flex-col items-center gap-1 transition ${
                objectToAdd === obj.type && currentTool === "add"
                  ? "bg-blue-600 text-white"
                  : "bg-slate-700 text-slate-300 hover:bg-slate-600"
              }`}
              title={`Add ${obj.label}`}
            >
              <obj.icon className="w-5 h-5" />
              <span className="text-xs">{obj.label}</span>
            </button>
          ))}
        </div>
      </div>
      
      <div className="flex-1 overflow-auto p-4">
        <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wide mb-3 flex items-center gap-2">
          <Layers className="w-4 h-4" />
          Objects ({objects.length})
        </h2>
        <div className="space-y-1">
          {objects.map((obj) => {
            const typeInfo = objectTypes.find((t) => t.type === obj.type);
            const Icon = typeInfo?.icon || Box;
            
            return (
              <button
                key={obj.id}
                onClick={() => selectObject(obj.id)}
                className={`w-full px-3 py-2 rounded-lg flex items-center gap-3 transition text-left ${
                  selectedObjectId === obj.id
                    ? "bg-blue-600 text-white"
                    : "text-slate-300 hover:bg-slate-700"
                }`}
              >
                <div
                  className="w-4 h-4 rounded"
                  style={{ backgroundColor: obj.color }}
                />
                <Icon className="w-4 h-4 flex-shrink-0" />
                <span className="text-sm truncate flex-1">{obj.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
