import { useStudio } from "@/lib/stores/useStudio";
import { ChevronDown, ChevronRight, Box, FileJson, Zap, Users, Lightbulb, Database, Grid, User } from "lucide-react";
import { useState } from "react";

const SERVICES = [
  { id: "workspace", name: "Workspace", icon: Box, children: [] },
  { id: "players", name: "Players", icon: Users, children: [] },
  { id: "lighting", name: "Lighting", icon: Lightbulb, children: [] },
  { id: "replicatedstorage", name: "ReplicatedStorage", icon: Database, children: [] },
  { id: "serverscriptservice", name: "ServerScriptService", icon: FileJson, children: [] },
  { id: "startergui", name: "StarterGui", icon: Grid, children: [] },
  { id: "starterpack", name: "StarterPack", icon: Box, children: [] },
  { 
    id: "starterplayer", 
    name: "StarterPlayer", 
    icon: User, 
    children: [
      { id: "startercharacterscripts", name: "StarterCharacterScripts", icon: FileJson },
      { id: "starterplayerscripts", name: "StarterPlayerScripts", icon: FileJson },
    ]
  },
];

export function Explorer() {
  const { objects, selectedObjectId, selectObject, addObject } = useStudio();
  const [expandedServices, setExpandedServices] = useState(new Set(["workspace", "starterplayer"]));

  const toggleService = (id: string) => {
    const newExpanded = new Set(expandedServices);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedServices(newExpanded);
  };

  return (
    <div className="w-56 bg-gray-800 border-r border-gray-700 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="p-3 border-b border-gray-700 bg-gray-900 flex items-center justify-between">
        <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Explorer</h2>
        <button 
          onClick={() => addObject("cube")}
          className="text-gray-400 hover:text-gray-300 text-lg transition hover:bg-gray-700 w-6 h-6 flex items-center justify-center rounded"
          title="Add new object"
        >
          +
        </button>
      </div>

      {/* Services list */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-2 space-y-1">
          {SERVICES.map((service) => {
            const isExpanded = expandedServices.has(service.id);
            const serviceObjects = service.id === "workspace" ? objects : [];
            const hasChildren = service.children && service.children.length > 0;
            const totalItems = serviceObjects.length + (hasChildren ? service.children.length : 0);
            const ServiceIcon = service.icon;

            return (
              <div key={service.id}>
                {/* Service header */}
                <div
                  onClick={() => toggleService(service.id)}
                  className="flex items-center gap-2 px-2 py-1.5 rounded cursor-pointer hover:bg-gray-700 transition group"
                >
                  {totalItems > 0 ? (
                    isExpanded ? (
                      <ChevronDown className="w-3.5 h-3.5 text-gray-500 flex-shrink-0" />
                    ) : (
                      <ChevronRight className="w-3.5 h-3.5 text-gray-500 flex-shrink-0" />
                    )
                  ) : (
                    <div className="w-3.5 h-3.5" />
                  )}
                  <ServiceIcon className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
                  <span className="text-xs text-gray-300 font-medium">{service.name}</span>
                </div>

                {/* Objects in workspace */}
                {isExpanded && service.id === "workspace" && (
                  <div className="pl-6 space-y-1">
                    {objects.map((obj) => (
                      <div
                        key={obj.id}
                        onClick={() => {
                          console.log("Explorer: Selected object:", obj.name);
                          selectObject(obj.id);
                        }}
                        className={`flex items-center gap-2 px-2 py-1.5 rounded cursor-pointer transition ${
                          selectedObjectId === obj.id
                            ? "bg-blue-600 text-white"
                            : "text-gray-400 hover:bg-gray-700"
                        }`}
                      >
                        <Box className="w-3 h-3 flex-shrink-0" />
                        <span className="text-xs truncate">{obj.name}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Children items */}
                {isExpanded && hasChildren && (
                  <div className="pl-6 space-y-1">
                    {service.children.map((child) => (
                      <div
                        key={child.id}
                        className="flex items-center gap-2 px-2 py-1.5 rounded cursor-pointer text-gray-400 hover:bg-gray-700 transition"
                      >
                        <child.icon className="w-3 h-3 flex-shrink-0" />
                        <span className="text-xs truncate">{child.name}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
