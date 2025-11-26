import { useStudio } from "@/lib/stores/useStudio";
import { useWorldStorage } from "@/lib/stores/useWorldStorage";
import { useTutorial } from "@/lib/stores/useTutorial";
import { useEffect } from "react";
import { Play, Pencil, FolderOpen, Plus, Gamepad2, BookOpen, User } from "lucide-react";
import { useProfile } from "@/lib/stores/useProfile";

export function HomePage() {
  const { setMode, newWorld, loadWorld } = useStudio();
  const { worlds, loadWorlds } = useWorldStorage();
  const { startTutorial } = useTutorial();
  const { profile } = useProfile();
  
  useEffect(() => {
    loadWorlds();
  }, [loadWorlds]);
  
  const handleNewWorld = () => {
    newWorld();
    setMode("studio");
  };
  
  const handlePlayRecent = () => {
    if (worlds.length > 0) {
      const recentWorld = worlds.sort((a, b) => b.updatedAt - a.updatedAt)[0];
      loadWorld(recentWorld);
      setMode("play");
    }
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 text-white">
      <header className="bg-black/50 backdrop-blur-md border-b border-white/20 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-red-700 rounded-lg flex items-center justify-center">
              <Gamepad2 className="w-6 h-6" />
            </div>
            <span className="text-2xl font-bold">Roblox Studio</span>
          </div>
          <nav className="flex gap-4">
            <button
              onClick={() => setMode("games")}
              className="px-4 py-2 rounded-lg hover:bg-white/10 transition flex items-center gap-2"
            >
              <Gamepad2 className="w-4 h-4" />
              Games Hub
            </button>
            <button
              onClick={() => setMode("profile")}
              className="px-4 py-2 rounded-lg hover:bg-white/10 transition flex items-center gap-2"
            >
              <User className="w-4 h-4" />
              {profile ? profile.username : 'Profile'}
            </button>
            <button
              onClick={startTutorial}
              className="px-4 py-2 rounded-lg hover:bg-white/10 transition flex items-center gap-2"
            >
              <BookOpen className="w-4 h-4" />
              Tutorial
            </button>
            <button
              onClick={() => setMode("gallery")}
              className="px-4 py-2 rounded-lg hover:bg-white/10 transition flex items-center gap-2"
            >
              <FolderOpen className="w-4 h-4" />
              My Worlds
            </button>
          </nav>
        </div>
      </header>
      
      <main className="max-w-7xl mx-auto px-3 md:px-6 py-8 md:py-12">
        <div className="text-center mb-8 md:mb-12">
          <h1 className="text-3xl md:text-5xl font-bold mb-3 md:mb-4 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
            Create. Play. Share.
          </h1>
          <p className="text-base md:text-xl text-blue-200/80 max-w-2xl mx-auto px-2">
            Build your own 3D worlds and games with our powerful studio tools, then jump in and play!
          </p>
        </div>
        
        <div className="mb-12 overflow-x-auto scrollbar-hide">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 min-w-min md:min-w-full">
          <button
            onClick={handleNewWorld}
            className="group p-8 bg-gradient-to-br from-green-600 to-green-800 rounded-2xl hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-green-500/30"
          >
            <div className="flex flex-col items-center gap-4">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center group-hover:scale-110 transition">
                <Plus className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-bold">New World</h2>
              <p className="text-green-100/80">Start building from scratch</p>
            </div>
          </button>
          
          <button
            onClick={() => setMode("studio")}
            className="group p-8 bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-blue-500/30"
          >
            <div className="flex flex-col items-center gap-4">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center group-hover:scale-110 transition">
                <Pencil className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-bold">Studio</h2>
              <p className="text-blue-100/80">Open the world editor</p>
            </div>
          </button>
          
          <button
            onClick={() => setMode("gallery")}
            className="group p-8 bg-gradient-to-br from-purple-600 to-purple-800 rounded-2xl hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-purple-500/30"
          >
            <div className="flex flex-col items-center gap-4">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center group-hover:scale-110 transition">
                <FolderOpen className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-bold">Gallery</h2>
              <p className="text-purple-100/80">Browse saved worlds</p>
            </div>
          </button>
          
          <button
            onClick={() => setMode("games")}
            className="group p-8 bg-gradient-to-br from-orange-600 to-orange-800 rounded-2xl hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-orange-500/30"
          >
            <div className="flex flex-col items-center gap-4">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center group-hover:scale-110 transition">
                <Gamepad2 className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-bold">Games Hub</h2>
              <p className="text-orange-100/80">Play built-in games</p>
            </div>
          </button>
          
          <button
            onClick={() => setMode("profile")}
            className="group p-8 bg-gradient-to-br from-pink-600 to-pink-800 rounded-2xl hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-pink-500/30"
          >
            <div className="flex flex-col items-center gap-4">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center group-hover:scale-110 transition">
                <User className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-bold">Profile</h2>
              <p className="text-pink-100/80">Customize your avatar</p>
            </div>
          </button>
        </div>
        </div>
        
        {worlds.length > 0 && (
          <section className="overflow-x-auto scrollbar-hide">
            <h2 className="text-xl md:text-2xl font-bold mb-4 md:mb-6 flex items-center gap-2 px-2 md:px-0">
              <Play className="w-5 md:w-6 h-5 md:h-6" />
              Recent Worlds
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 min-w-min md:min-w-full">
              {worlds
                .sort((a, b) => b.updatedAt - a.updatedAt)
                .slice(0, 8)
                .map((world) => (
                  <button
                    key={world.id}
                    onClick={() => {
                      loadWorld(world);
                      setMode("studio");
                    }}
                    className="group p-3 md:p-4 bg-white/5 rounded-xl hover:bg-white/10 transition text-left border border-white/10 w-full md:w-auto"
                  >
                    <div className="aspect-video bg-gradient-to-br from-slate-700 to-slate-800 rounded-lg mb-2 md:mb-3 flex items-center justify-center">
                      <Gamepad2 className="w-6 md:w-8 h-6 md:h-8 text-white/30" />
                    </div>
                    <h3 className="font-semibold truncate text-sm md:text-base">{world.name}</h3>
                    <p className="text-xs md:text-sm text-white/50">
                      {new Date(world.updatedAt).toLocaleDateString()}
                    </p>
                  </button>
                ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
