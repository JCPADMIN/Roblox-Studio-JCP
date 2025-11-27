import { useStudio } from "@/lib/stores/useStudio";
import { ChevronDown, ChevronRight, Box, FileJson, Zap, Users, Lightbulb, Database, Grid, User } from "lucide-react";
import { useState } from "react";

const SERVICES = [
  { id: "workspace", name: "Workspace", icon: Box },
  { id: "players", name: "Players", icon: Users },
  { id: "lighting", name: "Lighting", icon: Lightbulb },
  { id: "replicatedstorage", name: "ReplicatedStorage", icon: Database },
  { id: "serverscriptservice", name: "ServerScriptService", icon: FileJson },
  { id: "startergui", name: "StarterGui", icon: Grid },
  { id: "starterpack", name: "StarterPack", icon: Box },
  { id: "starterplayer", name: "StarterPlayer", icon: User },
];

export function Explorer() {
  const { objects, selectedObjectId, selectObject } = useStudio();
  const [expandedServices, setExpandedServices] = useState(new Set(["workspace"]));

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
        <button className="text-gray-400 hover:text-gray-300 text-lg">+</button>
      </div>

      {/* Services list */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-2 space-y-1">
          {SERVICES.map((service) => {
            const isExpanded = expandedServices.has(service.id);
            const serviceObjects = service.id === "workspace" ? objects : [];
            const ServiceIcon = service.icon;

            return (
              <div key={service.id}>
                {/* Service header */}
                <div
                  onClick={() => toggleService(service.id)}
                  className="flex items-center gap-2 px-2 py-1.5 rounded cursor-pointer hover:bg-gray-700 transition group"
                >
                  {serviceObjects.length > 0 ? (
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
                        onClick={() => selectObject(obj.id)}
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
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
