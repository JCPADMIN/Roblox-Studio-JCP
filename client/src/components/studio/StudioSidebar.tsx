import { useStudio, ObjectType } from "@/lib/stores/useStudio";
import { Box, Circle, Cylinder, Square, Triangle, Layers, Cone, Loader, Navigation, Donut, Code, LayoutGrid, Database } from "lucide-react";
import { ServerScriptPanel, PlayerGuiPanel, ReplicatedStoragePanel } from "./ServicePanels";
import { useState } from "react";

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
    addObject,
    selectedServiceTab,
    setSelectedServiceTab
  } = useStudio();
  
  const [showServices, setShowServices] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showAllShapes, setShowAllShapes] = useState(false);
  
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
      <div className="p-3 border-b border-slate-700 space-y-2">
        <button
          onClick={() => setShowServices(!showServices)}
          className="w-full text-sm font-semibold text-purple-400 uppercase tracking-wide p-2 rounded bg-slate-700 hover:bg-slate-600 transition"
        >
          {showServices ? "Hide" : "Show"} Services
        </button>
        {showServices && (
          <div className="grid grid-cols-3 gap-1">
            <button
              onClick={() => setSelectedServiceTab(selectedServiceTab === "serverScripts" ? null : "serverScripts")}
              className={`p-2 rounded text-xs flex flex-col items-center gap-1 transition ${selectedServiceTab === "serverScripts" ? "bg-blue-600" : "bg-slate-700 hover:bg-slate-600"}`}
              title="Server Scripts"
            >
              <Code className="w-4 h-4" />
              <span>Scripts</span>
            </button>
            <button
              onClick={() => setSelectedServiceTab(selectedServiceTab === "playerGui" ? null : "playerGui")}
              className={`p-2 rounded text-xs flex flex-col items-center gap-1 transition ${selectedServiceTab === "playerGui" ? "bg-green-600" : "bg-slate-700 hover:bg-slate-600"}`}
              title="PlayerGui"
            >
              <LayoutGrid className="w-4 h-4" />
              <span>GUI</span>
            </button>
            <button
              onClick={() => setSelectedServiceTab(selectedServiceTab === "replicatedStorage" ? null : "replicatedStorage")}
              className={`p-2 rounded text-xs flex flex-col items-center gap-1 transition ${selectedServiceTab === "replicatedStorage" ? "bg-purple-600" : "bg-slate-700 hover:bg-slate-600"}`}
              title="ReplicatedStorage"
            >
              <Database className="w-4 h-4" />
              <span>Data</span>
            </button>
          </div>
        )}
      </div>
      
      {selectedServiceTab && (
        <div className="p-4 border-b border-slate-700 max-h-40 overflow-y-auto">
          {selectedServiceTab === "serverScripts" && <ServerScriptPanel />}
          {selectedServiceTab === "playerGui" && <PlayerGuiPanel />}
          {selectedServiceTab === "replicatedStorage" && <ReplicatedStoragePanel />}
        </div>
      )}
      
      <div className="p-3 border-b border-slate-700 space-y-2">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wide">
            Toolbox
          </h2>
          <button
            onClick={() => setShowAllShapes(!showAllShapes)}
            className="text-xs text-blue-400 hover:text-blue-300"
          >
            {showAllShapes ? "Less" : "More"}
          </button>
        </div>
        <div className="grid grid-cols-3 gap-1">
          {objectTypes.slice(0, showAllShapes ? objectTypes.length : 6).map((obj) => (
            <button
              key={obj.type}
              onClick={() => handleAddObject(obj.type)}
              className={`p-2 rounded text-xs flex flex-col items-center gap-1 transition ${
                objectToAdd === obj.type && currentTool === "add"
                  ? "bg-blue-600 text-white"
                  : "bg-slate-700 text-slate-300 hover:bg-slate-600"
              }`}
              title={`Add ${obj.label}`}
            >
              <obj.icon className="w-4 h-4" />
              <span className="text-xs">{obj.label}</span>
            </button>
          ))}
        </div>
      </div>
      
      <div className="flex-1 overflow-auto p-3 flex flex-col">
        <div className="mb-3 space-y-2">
          <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wide flex items-center gap-2">
            <Layers className="w-4 h-4" />
            Objects ({filteredObjects.length})
          </h2>
          <input
            type="text"
            placeholder="Search objects..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-2 py-1 bg-slate-900 border border-slate-600 rounded text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
          />
        </div>
        <div className="space-y-1 flex-1 overflow-auto">
          {filteredObjects.map((obj) => {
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
