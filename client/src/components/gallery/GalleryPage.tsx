import { useStudio } from "@/lib/stores/useStudio";
import { useWorldStorage } from "@/lib/stores/useWorldStorage";
import { useEffect, useState } from "react";
import {
  Home,
  Play,
  Pencil,
  Trash2,
  Clock,
  Layers,
  Plus,
  Gamepad2,
  FolderOpen,
  Upload,
  Download
} from "lucide-react";

export function GalleryPage() {
  const { setMode, loadWorld, newWorld, importWorldFromJson } = useStudio();
  const { worlds, loadWorlds, deleteWorld } = useWorldStorage();
  const [showImportDialog, setShowImportDialog] = useState(false);
  const [importCode, setImportCode] = useState("");
  const [importError, setImportError] = useState("");
  
  useEffect(() => {
    loadWorlds();
  }, [loadWorlds]);
  
  const handlePlay = (world: typeof worlds[0]) => {
    loadWorld(world);
    setMode("play");
  };
  
  const handleEdit = (world: typeof worlds[0]) => {
    loadWorld(world);
    setMode("studio");
  };
  
  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this world?")) {
      deleteWorld(id);
    }
  };
  
  const handleNewWorld = () => {
    newWorld();
    setMode("studio");
  };
  
  const handleImport = () => {
    setImportError("");
    if (importWorldFromJson(importCode.trim())) {
      setShowImportDialog(false);
      setImportCode("");
    } else {
      setImportError("Invalid import code. Please check and try again.");
    }
  };
  
  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      <header className="bg-black/30 backdrop-blur-sm border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setMode("home")}
              className="flex items-center gap-3 hover:opacity-80 transition"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-red-700 rounded-lg flex items-center justify-center">
                <Gamepad2 className="w-6 h-6" />
              </div>
              <span className="text-2xl font-bold">Roblox Studio</span>
            </button>
            
            <div className="h-6 w-px bg-white/20" />
            
            <div className="flex items-center gap-2 text-purple-300">
              <FolderOpen className="w-5 h-5" />
              <span className="font-medium">My Worlds</span>
            </div>
          </div>
          
          <button
            onClick={() => setMode("home")}
            className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-white/10 transition"
          >
            <Home className="w-4 h-4" />
            Back to Home
          </button>
        </div>
      </header>
      
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">My Worlds</h1>
            <p className="text-purple-200/70">
              {worlds.length} {worlds.length === 1 ? "world" : "worlds"} saved
            </p>
          </div>
          
          <div className="flex gap-3">
            <button
              onClick={() => setShowImportDialog(true)}
              className="flex items-center gap-2 px-5 py-3 bg-purple-600 hover:bg-purple-500 rounded-xl transition font-medium"
            >
              <Upload className="w-5 h-5" />
              Import World
            </button>
            
            <button
              onClick={handleNewWorld}
              className="flex items-center gap-2 px-6 py-3 bg-green-600 hover:bg-green-500 rounded-xl transition font-medium"
            >
              <Plus className="w-5 h-5" />
              Create New World
            </button>
          </div>
        </div>
        
        {worlds.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
              <FolderOpen className="w-12 h-12 text-white/30" />
            </div>
            <h2 className="text-2xl font-bold mb-4">No Worlds Yet</h2>
            <p className="text-white/60 mb-8 max-w-md mx-auto">
              You haven't created any worlds yet. Start building your first world and it will appear here!
            </p>
            <div className="flex gap-4 justify-center">
              <button
                onClick={() => setShowImportDialog(true)}
                className="inline-flex items-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-500 rounded-xl transition font-medium"
              >
                <Upload className="w-5 h-5" />
                Import a World
              </button>
              <button
                onClick={handleNewWorld}
                className="inline-flex items-center gap-2 px-6 py-3 bg-green-600 hover:bg-green-500 rounded-xl transition font-medium"
              >
                <Plus className="w-5 h-5" />
                Create Your First World
              </button>
            </div>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {worlds
              .sort((a, b) => b.updatedAt - a.updatedAt)
              .map((world) => (
                <div
                  key={world.id}
                  className="bg-white/5 rounded-2xl border border-white/10 overflow-hidden hover:border-white/20 transition group"
                >
                  <div className="aspect-video bg-gradient-to-br from-slate-700 to-slate-800 relative flex items-center justify-center">
                    <Gamepad2 className="w-16 h-16 text-white/20" />
                    
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition flex items-center justify-center gap-3">
                      <button
                        onClick={() => handlePlay(world)}
                        className="p-3 bg-green-600 rounded-full hover:bg-green-500 transition"
                        title="Play"
                      >
                        <Play className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => handleEdit(world)}
                        className="p-3 bg-blue-600 rounded-full hover:bg-blue-500 transition"
                        title="Edit"
                      >
                        <Pencil className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => handleDelete(world.id)}
                        className="p-3 bg-red-600 rounded-full hover:bg-red-500 transition"
                        title="Delete"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                  
                  <div className="p-4">
                    <h3 className="font-bold text-lg mb-2 truncate">{world.name}</h3>
                    
                    <div className="flex items-center gap-4 text-sm text-white/50">
                      <div className="flex items-center gap-1">
                        <Layers className="w-4 h-4" />
                        <span>{world.objects.length} objects</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{formatDate(world.updatedAt)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        )}
      </main>
      
      {showImportDialog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-slate-800 rounded-xl p-6 w-[500px] shadow-xl border border-slate-700">
            <h2 className="text-xl font-bold text-white mb-4">Import World</h2>
            <p className="text-slate-400 text-sm mb-4">
              Paste a world code from someone who shared their world with you.
            </p>
            <textarea
              value={importCode}
              onChange={(e) => setImportCode(e.target.value)}
              placeholder="Paste world code here..."
              className="w-full px-4 py-3 bg-slate-900 border border-slate-600 rounded-lg text-white text-xs font-mono h-32 focus:outline-none focus:border-blue-500 resize-none"
            />
            {importError && (
              <p className="text-red-400 text-sm mt-2">{importError}</p>
            )}
            <div className="flex justify-end gap-3 mt-4">
              <button
                onClick={() => {
                  setShowImportDialog(false);
                  setImportCode("");
                  setImportError("");
                }}
                className="px-4 py-2 text-slate-400 hover:text-white transition"
              >
                Cancel
              </button>
              <button
                onClick={handleImport}
                className="px-4 py-2 bg-purple-600 hover:bg-purple-500 rounded-lg text-white transition"
              >
                Import
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
