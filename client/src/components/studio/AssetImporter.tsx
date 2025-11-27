import { useStudio, ImportedAsset } from "@/lib/stores/useStudio";
import { Upload, X, Music, Box, Copy } from "lucide-react";
import { useRef, useState } from "react";

export function AssetImporter() {
  const { importedAssets, addImportedAsset, removeImportedAsset, selectedObjectId, updateObject } = useStudio();
  const meshInputRef = useRef<HTMLInputElement>(null);
  const audioInputRef = useRef<HTMLInputElement>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  
  const handleMeshUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const dataUrl = event.target?.result as string;
        addImportedAsset({
          id: Math.random().toString(36).substring(2),
          type: "mesh",
          name: file.name.replace(/\.[^/.]+$/, ""),
          url: file.name,
          dataUrl
        });
      };
      reader.readAsDataURL(file);
    }
    if (meshInputRef.current) meshInputRef.current.value = "";
  };
  
  const handleAudioUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const dataUrl = event.target?.result as string;
        addImportedAsset({
          id: Math.random().toString(36).substring(2),
          type: "audio",
          name: file.name.replace(/\.[^/.]+$/, ""),
          url: file.name,
          dataUrl
        });
      };
      reader.readAsDataURL(file);
    }
    if (audioInputRef.current) audioInputRef.current.value = "";
  };

  const handleMeshClick = (assetId: string) => {
    if (selectedObjectId) {
      updateObject(selectedObjectId, { meshAssetId: assetId });
    }
  };

  const copyToClipboard = (id: string) => {
    navigator.clipboard.writeText(id);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };
  
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 mb-2">
        <Upload className="w-4 h-4" />
        <h3 className="text-sm font-semibold text-slate-300">Import Assets</h3>
      </div>
      
      <div className="space-y-2">
        <button
          onClick={() => meshInputRef.current?.click()}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-blue-900/30 hover:bg-blue-900/50 text-blue-300 rounded-lg text-sm transition"
        >
          <Box className="w-4 h-4" />
          Import Mesh
        </button>
        <input
          ref={meshInputRef}
          type="file"
          accept=".glb,.gltf,.obj,.fbx,.dae,.ply,.stl,.usdz,.babylon,.3ds,.step,.stp,.igs,.iges,.blend"
          onChange={handleMeshUpload}
          className="hidden"
        />
        
        <button
          onClick={() => audioInputRef.current?.click()}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-purple-900/30 hover:bg-purple-900/50 text-purple-300 rounded-lg text-sm transition"
        >
          <Music className="w-4 h-4" />
          Import Audio
        </button>
        <input
          ref={audioInputRef}
          type="file"
          accept=".mp3,.wav,.ogg,.m4a,.flac,.aac,.wma,.ape,.alac,.aiff"
          onChange={handleAudioUpload}
          className="hidden"
        />
      </div>
      
      {importedAssets.length > 0 && (
        <div className="border-t border-slate-700 pt-3">
          <h4 className="text-xs font-semibold text-slate-400 mb-2">Imported Assets ({importedAssets.length})</h4>
          <div className="space-y-1 max-h-40 overflow-y-auto">
            {importedAssets.map((asset) => (
              <div 
                key={asset.id}
                onClick={() => asset.type === "mesh" && handleMeshClick(asset.id)}
                className={`flex items-center justify-between bg-slate-900 px-2 py-1.5 rounded text-xs cursor-pointer transition ${
                  asset.type === "mesh" 
                    ? "hover:bg-blue-900/40 hover:border-blue-500 border border-blue-900" 
                    : "border border-slate-700"
                }`}
                title={asset.type === "mesh" && selectedObjectId ? "Click to apply to selected object" : ""}
              >
                <div className="flex items-center gap-2 min-w-0 flex-1">
                  {asset.type === "mesh" ? (
                    <Box className="w-3 h-3 text-blue-400 flex-shrink-0" />
                  ) : (
                    <Music className="w-3 h-3 text-purple-400 flex-shrink-0" />
                  )}
                  <div className="flex flex-col min-w-0">
                    <span className="text-slate-300 truncate">{asset.name}</span>
                    <span className="text-slate-500 text-xs truncate font-mono">{asset.id}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1 flex-shrink-0">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      copyToClipboard(asset.id);
                    }}
                    className="text-slate-500 hover:text-slate-300 transition p-1"
                    title="Copy ID"
                  >
                    <Copy className="w-3 h-3" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      removeImportedAsset(asset.id);
                    }}
                    className="text-slate-500 hover:text-red-400 transition p-1"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
          {copiedId && (
            <div className="mt-2 text-xs text-green-400 text-center">
              ID copied to clipboard!
            </div>
          )}
        </div>
      )}
    </div>
  );
}
