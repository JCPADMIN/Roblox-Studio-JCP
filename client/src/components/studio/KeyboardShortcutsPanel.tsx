import { X } from "lucide-react";

export function KeyboardShortcutsPanel({ onClose }: { onClose: () => void }) {
  const shortcuts = [
    { category: "Selection & Editing", items: [
      { keys: "Click", action: "Select object" },
      { keys: "Ctrl+A", action: "Select all" },
      { keys: "Delete", action: "Delete selected" },
      { keys: "Ctrl+D", action: "Duplicate" },
      { keys: "Ctrl+C", action: "Copy" },
      { keys: "Ctrl+V", action: "Paste" },
    ]},
    { category: "Tools", items: [
      { keys: "R", action: "Select tool" },
      { keys: "W", action: "Move tool" },
      { keys: "E", action: "Scale tool" },
      { keys: "Q", action: "Rotate tool" },
    ]},
    { category: "View", items: [
      { keys: "Right-click + Drag", action: "Rotate camera" },
      { keys: "Middle-click + Drag", action: "Pan camera" },
      { keys: "Scroll", action: "Zoom" },
      { keys: "Space/Shift", action: "Move up/down (free cam)" },
      { keys: "W/A/S/D", action: "Move camera" },
    ]},
    { category: "Interface", items: [
      { keys: "Ctrl+S", action: "Save world" },
      { keys: "F5", action: "Play" },
      { keys: "Ctrl+Shift+H", action: "Toggle this panel" },
    ]},
  ];

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      <div className="bg-slate-800 rounded-xl border border-slate-600 w-[600px] max-h-[80vh] overflow-auto shadow-2xl">
        <div className="sticky top-0 bg-slate-900 px-6 py-4 border-b border-slate-600 flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">Keyboard Shortcuts</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-slate-700 rounded transition"
          >
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {shortcuts.map((section) => (
            <div key={section.category}>
              <h3 className="text-sm font-bold text-blue-400 uppercase tracking-wider mb-3">
                {section.category}
              </h3>
              <div className="space-y-2">
                {section.items.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between px-3 py-2 bg-slate-700/30 rounded border border-slate-600/50 hover:bg-slate-700/50 transition">
                    <span className="text-slate-300">{item.action}</span>
                    <kbd className="px-2 py-1 bg-slate-900 border border-slate-500 rounded text-xs font-mono text-slate-200">
                      {item.keys}
                    </kbd>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
