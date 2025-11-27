import { useStudio } from "@/lib/stores/useStudio";
import { Building2, Home, Zap, Stairs, Trees, Lightbulb, ChevronDown } from "lucide-react";
import { useState } from "react";

interface Prop {
  id: string;
  name: string;
  description: string;
  baseType: "cube" | "sphere" | "cylinder" | "wedge" | "cone" | "torus" | "platform";
  scale: [number, number, number];
  color: string;
  customization?: {
    anchored?: boolean;
    transparency?: number;
  };
}

const PROP_LIBRARY: Record<string, Prop[]> = {
  architecture: [
    {
      id: "brick-wall",
      name: "Brick Wall",
      description: "Basic brick wall section",
      baseType: "cube",
      scale: [4, 3, 0.5],
      color: "#8B4513",
      customization: { anchored: true }
    },
    {
      id: "wooden-floor",
      name: "Wooden Floor",
      description: "Wooden floor platform",
      baseType: "platform",
      scale: [10, 0.3, 10],
      color: "#654321",
      customization: { anchored: true }
    },
    {
      id: "concrete-pillar",
      name: "Concrete Pillar",
      description: "Tall concrete support column",
      baseType: "cylinder",
      scale: [0.8, 6, 0.8],
      color: "#A9A9A9",
      customization: { anchored: true }
    },
    {
      id: "glass-panel",
      name: "Glass Panel",
      description: "Transparent glass window",
      baseType: "cube",
      scale: [3, 3, 0.2],
      color: "#87CEEB",
      customization: { transparency: 0.5, anchored: true }
    },
    {
      id: "roof-tile",
      name: "Roof Tile",
      description: "Angled roof piece",
      baseType: "wedge",
      scale: [4, 2, 4],
      color: "#DC143C",
      customization: { anchored: true }
    }
  ],
  furniture: [
    {
      id: "wooden-chair",
      name: "Chair",
      description: "Simple wooden chair",
      baseType: "cube",
      scale: [0.8, 1.5, 0.8],
      color: "#8B4513",
    },
    {
      id: "wooden-table",
      name: "Table",
      description: "Wooden table",
      baseType: "cube",
      scale: [2, 0.8, 2],
      color: "#A0522D",
      customization: { anchored: true }
    },
    {
      id: "lamp",
      name: "Lamp",
      description: "Table lamp",
      baseType: "cylinder",
      scale: [0.3, 1.2, 0.3],
      color: "#FFD700",
    },
    {
      id: "bookshelf",
      name: "Bookshelf",
      description: "Wall bookshelf",
      baseType: "cube",
      scale: [2, 3, 0.5],
      color: "#654321",
      customization: { anchored: true }
    }
  ],
  decoration: [
    {
      id: "sphere-ornament",
      name: "Ornament",
      description: "Decorative sphere",
      baseType: "sphere",
      scale: [0.5, 0.5, 0.5],
      color: "#FF1493",
    },
    {
      id: "gold-coin",
      name: "Gold Coin",
      description: "Collectible coin",
      baseType: "cylinder",
      scale: [0.4, 0.15, 0.4],
      color: "#FFD700",
    },
    {
      id: "torus-ring",
      name: "Ring",
      description: "Decorative ring",
      baseType: "torus",
      scale: [1, 1, 1],
      color: "#FF8C00",
    },
    {
      id: "cone-tree",
      name: "Tree",
      description: "Simple cone tree",
      baseType: "cone",
      scale: [1.5, 3, 1.5],
      color: "#228B22",
    }
  ],
  interactive: [
    {
      id: "button-cube",
      name: "Button",
      description: "Interactive button",
      baseType: "cube",
      scale: [1, 1, 1],
      color: "#00FF00",
    },
    {
      id: "door",
      name: "Door",
      description: "Door object",
      baseType: "cube",
      scale: [1, 2.5, 0.2],
      color: "#8B4513",
      customization: { anchored: true }
    },
    {
      id: "platform-jump",
      name: "Jump Pad",
      description: "Bouncy platform",
      baseType: "platform",
      scale: [3, 0.5, 3],
      color: "#FF69B4",
    },
    {
      id: "spike-trap",
      name: "Spike",
      description: "Dangerous spike",
      baseType: "cone",
      scale: [0.8, 1.5, 0.8],
      color: "#FF0000",
    }
  ]
};

const CATEGORIES = [
  { id: "architecture", label: "Architecture", icon: Building2 },
  { id: "furniture", label: "Furniture", icon: Home },
  { id: "decoration", label: "Decoration", icon: Trees },
  { id: "interactive", label: "Interactive", icon: Zap }
];

export function PropLibrary() {
  const { addObject } = useStudio();
  const [expandedCategory, setExpandedCategory] = useState<string>("architecture");
  const [searchQuery, setSearchQuery] = useState("");

  const handleAddProp = (prop: Prop) => {
    console.log("Adding prop:", prop.name);
    addObject(prop.baseType);
  };

  const currentProps = PROP_LIBRARY[expandedCategory] || [];
  const filteredProps = currentProps.filter(prop =>
    prop.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    prop.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="p-3 border-b border-gray-700 bg-gray-900 flex-shrink-0">
        <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Prop Library</h2>
        <input
          type="text"
          placeholder="Search props..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full px-2 py-1.5 bg-gray-700 border border-gray-600 rounded text-xs text-gray-300 placeholder-gray-500 focus:outline-none focus:border-blue-500"
        />
      </div>

      {/* Categories */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-2">
          {CATEGORIES.map((category) => {
            const Icon = category.icon;
            const isExpanded = expandedCategory === category.id;
            const catProps = PROP_LIBRARY[category.id] || [];

            return (
              <div key={category.id} className="mb-3">
                <button
                  onClick={() => setExpandedCategory(isExpanded ? "" : category.id)}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded hover:bg-gray-700 transition text-gray-300 text-sm font-semibold"
                >
                  <ChevronDown
                    className={`w-4 h-4 transition ${isExpanded ? "" : "-rotate-90"}`}
                  />
                  <Icon className="w-4 h-4" />
                  {category.label}
                  <span className="ml-auto text-xs text-gray-500">({catProps.length})</span>
                </button>

                {isExpanded && (
                  <div className="mt-2 space-y-1.5 pl-2">
                    {filteredProps.length > 0 ? (
                      filteredProps.map((prop) => (
                        <button
                          key={prop.id}
                          onClick={() => handleAddProp(prop)}
                          className="w-full text-left px-3 py-2 rounded bg-gray-700/50 hover:bg-gray-600 text-gray-300 text-xs transition group"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex-1">
                              <div className="font-semibold text-gray-200">{prop.name}</div>
                              <div className="text-gray-400 text-xs">{prop.description}</div>
                            </div>
                            <div
                              className="w-5 h-5 rounded border border-gray-500 flex-shrink-0 group-hover:scale-110 transition"
                              style={{ backgroundColor: prop.color }}
                            />
                          </div>
                        </button>
                      ))
                    ) : (
                      <div className="text-xs text-gray-500 text-center py-2">No props found</div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Info footer */}
      <div className="p-2 border-t border-gray-700 bg-gray-900/50 text-xs text-gray-500 text-center flex-shrink-0">
        Click a prop to add it to your world
      </div>
    </div>
  );
}
