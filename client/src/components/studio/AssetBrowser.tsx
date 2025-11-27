import { useState } from "react";
import { Search, Grid, List, Download } from "lucide-react";

const assetCategories = {
  terrain: [
    { name: "Grass", id: "grass", color: "#4CAF50" },
    { name: "Stone", id: "stone", color: "#9E9E9E" },
    { name: "Sand", id: "sand", color: "#F4A460" },
    { name: "Water", id: "water", color: "#2196F3" },
    { name: "Snow", id: "snow", color: "#F5F5F5" },
  ],
  decorations: [
    { name: "Tree", id: "tree", color: "#8B4513" },
    { name: "Rock", id: "rock", color: "#696969" },
    { name: "Bush", id: "bush", color: "#228B22" },
    { name: "Flower", id: "flower", color: "#FF69B4" },
  ],
  structures: [
    { name: "House", id: "house", color: "#CD853F" },
    { name: "Bridge", id: "bridge", color: "#A0522D" },
    { name: "Wall", id: "wall", color: "#808080" },
    { name: "Door", id: "door", color: "#654321" },
  ],
};

export function AssetBrowser() {
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedCategory, setSelectedCategory] = useState("terrain");

  const assets = assetCategories[selectedCategory as keyof typeof assetCategories];
  const filtered = assets.filter(a => a.name.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="w-80 bg-slate-800 border-r border-slate-700 flex flex-col h-full p-3">
      <div className="mb-4">
        <h2 className="text-sm font-bold text-slate-300 uppercase tracking-wider mb-3">Asset Browser</h2>
        
        {/* Search */}
        <div className="relative mb-3">
          <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search assets..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-7 pr-2 py-1.5 bg-slate-900 border border-slate-600 rounded text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* View Mode Buttons */}
        <div className="flex gap-1 mb-3">
          <button
            onClick={() => setViewMode("grid")}
            className={`flex-1 px-2 py-1 rounded text-xs transition ${viewMode === "grid" ? "bg-blue-600 text-white" : "bg-slate-700 text-slate-300 hover:bg-slate-600"}`}
          >
            <Grid className="w-3 h-3 inline mr-1" /> Grid
          </button>
          <button
            onClick={() => setViewMode("list")}
            className={`flex-1 px-2 py-1 rounded text-xs transition ${viewMode === "list" ? "bg-blue-600 text-white" : "bg-slate-700 text-slate-300 hover:bg-slate-600"}`}
          >
            <List className="w-3 h-3 inline mr-1" /> List
          </button>
        </div>

        {/* Categories */}
        <div className="flex gap-1 flex-wrap">
          {Object.keys(assetCategories).map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-2 py-1 rounded text-xs capitalize transition ${selectedCategory === cat ? "bg-blue-600 text-white" : "bg-slate-700 text-slate-300 hover:bg-slate-600"}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Assets Display */}
      <div className="flex-1 overflow-y-auto">
        {viewMode === "grid" ? (
          <div className="grid grid-cols-2 gap-2">
            {filtered.map(asset => (
              <button
                key={asset.id}
                className="p-2 bg-slate-700/50 hover:bg-slate-700 border border-slate-600 rounded transition text-center group"
              >
                <div
                  className="w-full h-16 rounded mb-1 flex items-center justify-center group-hover:scale-105 transition"
                  style={{ backgroundColor: asset.color }}
                >
                  <Download className="w-4 h-4 text-white opacity-0 group-hover:opacity-100 transition" />
                </div>
                <p className="text-xs text-slate-300 truncate">{asset.name}</p>
              </button>
            ))}
          </div>
        ) : (
          <div className="space-y-1">
            {filtered.map(asset => (
              <button
                key={asset.id}
                className="w-full px-3 py-2 bg-slate-700/50 hover:bg-slate-700 border border-slate-600 rounded transition text-left flex items-center gap-2 group"
              >
                <div
                  className="w-8 h-8 rounded flex-shrink-0 group-hover:scale-110 transition"
                  style={{ backgroundColor: asset.color }}
                />
                <span className="text-xs text-slate-300 flex-1">{asset.name}</span>
                <Download className="w-3 h-3 text-slate-500 opacity-0 group-hover:opacity-100 transition" />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
