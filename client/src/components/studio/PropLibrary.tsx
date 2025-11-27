import { useStudio } from "@/lib/stores/useStudio";
import { Building2, Home, Zap, Trees, ChevronDown } from "lucide-react";
import { useState } from "react";

interface PropPart {
  type: "cube" | "sphere" | "cylinder" | "wedge" | "cone" | "torus" | "platform";
  position: [number, number, number];
  scale: [number, number, number];
  color: string;
  name: string;
}

interface Prop {
  id: string;
  name: string;
  description: string;
  parts: PropPart[];
}

const PROP_LIBRARY: Record<string, Prop[]> = {
  architecture: [
    {
      id: "brick-wall",
      name: "Brick Wall",
      description: "Multi-layer brick wall",
      parts: [
        { type: "cube", position: [0, 0, 0], scale: [4, 2, 0.5], color: "#8B4513", name: "Wall" },
        { type: "cube", position: [0, 2.2, 0], scale: [4, 0.5, 0.5], color: "#696969", name: "Mortar" }
      ]
    },
    {
      id: "stone-column",
      name: "Stone Column",
      description: "Classic stone pillar",
      parts: [
        { type: "cube", position: [0, 0, 0], scale: [1, 0.5, 1], color: "#A9A9A9", name: "Base" },
        { type: "cylinder", position: [0, 2, 0], scale: [0.8, 3, 0.8], color: "#C0C0C0", name: "Column" },
        { type: "cube", position: [0, 3.7, 0], scale: [1.2, 0.3, 1.2], color: "#A9A9A9", name: "Capital" }
      ]
    },
    {
      id: "window-frame",
      name: "Window",
      description: "Window with frame",
      parts: [
        { type: "cube", position: [0, 0, 0], scale: [3, 0.2, 0.2], color: "#8B4513", name: "Frame" },
        { type: "cube", position: [0, 0, 0.2], scale: [2.8, 2.8, 0.1], color: "#87CEEB", name: "Glass" }
      ]
    }
  ],
  furniture: [
    {
      id: "wooden-chair",
      name: "Wooden Chair",
      description: "Classic wooden chair with backrest",
      parts: [
        // Legs
        { type: "cube", position: [-0.5, 0.5, -0.4], scale: [0.3, 1, 0.3], color: "#654321", name: "Leg1" },
        { type: "cube", position: [0.5, 0.5, -0.4], scale: [0.3, 1, 0.3], color: "#654321", name: "Leg2" },
        { type: "cube", position: [-0.5, 0.5, 0.4], scale: [0.3, 1, 0.3], color: "#654321", name: "Leg3" },
        { type: "cube", position: [0.5, 0.5, 0.4], scale: [0.3, 1, 0.3], color: "#654321", name: "Leg4" },
        // Seat
        { type: "cube", position: [0, 1.2, 0], scale: [1.2, 0.3, 0.8], color: "#8B4513", name: "Seat" },
        // Backrest
        { type: "cube", position: [0, 2.2, -0.5], scale: [1.2, 0.8, 0.2], color: "#8B4513", name: "Back" }
      ]
    },
    {
      id: "dining-table",
      name: "Dining Table",
      description: "Large wooden table with legs",
      parts: [
        // Legs
        { type: "cube", position: [-1.5, 0.7, -1], scale: [0.4, 1.4, 0.4], color: "#654321", name: "Leg1" },
        { type: "cube", position: [1.5, 0.7, -1], scale: [0.4, 1.4, 0.4], color: "#654321", name: "Leg2" },
        { type: "cube", position: [-1.5, 0.7, 1], scale: [0.4, 1.4, 0.4], color: "#654321", name: "Leg3" },
        { type: "cube", position: [1.5, 0.7, 1], scale: [0.4, 1.4, 0.4], color: "#654321", name: "Leg4" },
        // Tabletop
        { type: "cube", position: [0, 1.5, 0], scale: [3.5, 0.4, 2], color: "#A0522D", name: "Top" }
      ]
    },
    {
      id: "lamp",
      name: "Desk Lamp",
      description: "Stylish desk lamp",
      parts: [
        // Base
        { type: "cube", position: [0, 0.2, 0], scale: [0.6, 0.3, 0.6], color: "#333333", name: "Base" },
        // Pole
        { type: "cylinder", position: [0, 0.8, 0], scale: [0.15, 0.8, 0.15], color: "#555555", name: "Pole" },
        // Lamp head
        { type: "cube", position: [0, 1.7, 0], scale: [0.8, 0.5, 0.8], color: "#FFD700", name: "Head" }
      ]
    },
    {
      id: "bed",
      name: "Bed",
      description: "Cozy bed frame",
      parts: [
        // Frame
        { type: "cube", position: [-1, 0.5, 0], scale: [0.3, 1, 2.5], color: "#654321", name: "LeftFrame" },
        { type: "cube", position: [1, 0.5, 0], scale: [0.3, 1, 2.5], color: "#654321", name: "RightFrame" },
        { type: "cube", position: [0, 0.5, -1.3], scale: [2.3, 1, 0.3], color: "#654321", name: "HeadFrame" },
        { type: "cube", position: [0, 0.5, 1.3], scale: [2.3, 1, 0.3], color: "#654321", name: "FootFrame" },
        // Mattress
        { type: "cube", position: [0, 1.1, 0], scale: [2, 0.4, 2.4], color: "#DC143C", name: "Mattress" }
      ]
    }
  ],
  decoration: [
    {
      id: "bookshelf",
      name: "Bookshelf",
      description: "Wall bookshelf with shelves",
      parts: [
        { type: "cube", position: [0, 0, 0], scale: [0.3, 2.5, 0.3], color: "#8B4513", name: "LeftFrame" },
        { type: "cube", position: [1.5, 0, 0], scale: [0.3, 2.5, 0.3], color: "#8B4513", name: "RightFrame" },
        { type: "cube", position: [0.75, 0.5, 0], scale: [1.5, 0.15, 0.25], color: "#A0522D", name: "Shelf1" },
        { type: "cube", position: [0.75, 1.2, 0], scale: [1.5, 0.15, 0.25], color: "#A0522D", name: "Shelf2" },
        { type: "cube", position: [0.75, 1.9, 0], scale: [1.5, 0.15, 0.25], color: "#A0522D", name: "Shelf3" }
      ]
    },
    {
      id: "fountain",
      name: "Water Fountain",
      description: "Decorative fountain",
      parts: [
        // Base
        { type: "cube", position: [0, 0.3, 0], scale: [1.5, 0.5, 1.5], color: "#708090", name: "Base" },
        // Pool
        { type: "cylinder", position: [0, 0.8, 0], scale: [1, 0.3, 1], color: "#87CEEB", name: "Pool" },
        // Center column
        { type: "cylinder", position: [0, 1.3, 0], scale: [0.4, 1, 0.4], color: "#B0C4DE", name: "Column" },
        // Top sphere
        { type: "sphere", position: [0, 2.2, 0], scale: [0.5, 0.5, 0.5], color: "#87CEEB", name: "Top" }
      ]
    },
    {
      id: "plant-pot",
      name: "Plant Pot",
      description: "Decorative plant in pot",
      parts: [
        // Pot
        { type: "cone", position: [0, 0.4, 0], scale: [0.8, 0.6, 0.8], color: "#CD853F", name: "Pot" },
        // Plant (cone tree)
        { type: "cone", position: [0, 1.3, 0], scale: [0.6, 1, 0.6], color: "#228B22", name: "Plant" }
      ]
    },
    {
      id: "chandelier",
      name: "Chandelier",
      description: "Hanging chandelier",
      parts: [
        // Support
        { type: "cylinder", position: [0, -0.5, 0], scale: [0.15, 1.5, 0.15], color: "#D4AF37", name: "Support" },
        // Main ring
        { type: "torus", position: [0, 0.5, 0], scale: [0.8, 0.2, 0.8], color: "#D4AF37", name: "Ring" },
        // Candles
        { type: "cube", position: [-0.5, 1, 0], scale: [0.2, 0.6, 0.2], color: "#FFE4B5", name: "Candle1" },
        { type: "cube", position: [0.5, 1, 0], scale: [0.2, 0.6, 0.2], color: "#FFE4B5", name: "Candle2" }
      ]
    }
  ],
  interactive: [
    {
      id: "trophy",
      name: "Trophy",
      description: "Victory trophy",
      parts: [
        // Base
        { type: "cube", position: [0, 0.3, 0], scale: [0.8, 0.4, 0.8], color: "#696969", name: "Base" },
        // Pole
        { type: "cylinder", position: [0, 0.9, 0], scale: [0.2, 0.8, 0.2], color: "#D4AF37", name: "Pole" },
        // Cup
        { type: "cube", position: [0, 1.8, 0], scale: [0.6, 0.5, 0.6], color: "#FFD700", name: "Cup" },
        // Handles
        { type: "cylinder", position: [-0.5, 1.7, 0], scale: [0.15, 0.4, 0.15], color: "#FFD700", name: "Handle1" },
        { type: "cylinder", position: [0.5, 1.7, 0], scale: [0.15, 0.4, 0.15], color: "#FFD700", name: "Handle2" }
      ]
    },
    {
      id: "statue",
      name: "Stone Statue",
      description: "Decorative statue",
      parts: [
        { type: "cube", position: [0, 0.5, 0], scale: [0.5, 0.8, 0.5], color: "#A9A9A9", name: "Legs" },
        { type: "cube", position: [0, 1.6, 0], scale: [0.6, 0.9, 0.5], color: "#C0C0C0", name: "Body" },
        { type: "sphere", position: [0, 2.5, 0], scale: [0.5, 0.55, 0.5], color: "#A9A9A9", name: "Head" }
      ]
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
  const { addPropGroup } = useStudio();
  const [expandedCategory, setExpandedCategory] = useState<string>("furniture");
  const [searchQuery, setSearchQuery] = useState("");

  const handleAddProp = (prop: Prop) => {
    console.log("Adding composite prop:", prop.name);
    addPropGroup(prop.parts);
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
                              <div className="text-gray-500 text-xs mt-1">({prop.parts.length} parts)</div>
                            </div>
                            <div className="text-blue-400 text-lg group-hover:scale-125 transition">🎨</div>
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
        Multi-part models - Click to add
      </div>
    </div>
  );
}
