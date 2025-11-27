import { useState } from "react";
import { ChevronDown, X, AlertCircle, Info, AlertTriangle } from "lucide-react";

interface LogMessage {
  id: string;
  type: "info" | "warning" | "error";
  message: string;
  timestamp: Date;
}

export function OutputPanel() {
  const [messages, setMessages] = useState<LogMessage[]>([
    {
      id: "1",
      type: "info",
      message: "Roblox Studio loaded successfully",
      timestamp: new Date(),
    },
  ]);
  const [expanded, setExpanded] = useState(true);
  const [filter, setFilter] = useState<"all" | "info" | "warning" | "error">(
    "all"
  );

  const filteredMessages =
    filter === "all" ? messages : messages.filter((m) => m.type === filter);

  const getIcon = (type: string) => {
    switch (type) {
      case "error":
        return <AlertCircle className="w-4 h-4 text-red-400" />;
      case "warning":
        return <AlertTriangle className="w-4 h-4 text-yellow-400" />;
      default:
        return <Info className="w-4 h-4 text-blue-400" />;
    }
  };

  const clearLogs = () => setMessages([]);

  return (
    <div className="bg-slate-800 border-t border-slate-700">
      <div className="h-8 flex items-center px-3 bg-slate-900 border-b border-slate-700">
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-2 text-sm font-semibold text-slate-300 hover:text-white transition"
        >
          <ChevronDown
            className={`w-4 h-4 transition ${expanded ? "" : "-rotate-90"}`}
          />
          Output
        </button>
        <div className="ml-auto flex items-center gap-2">
          <button
            onClick={() => setFilter("info")}
            className={`px-2 py-1 text-xs rounded ${
              filter === "info"
                ? "bg-blue-600 text-white"
                : "text-slate-400 hover:bg-slate-700"
            }`}
            title={`Info (${messages.filter((m) => m.type === "info").length})`}
          >
            ℹ️
          </button>
          <button
            onClick={() => setFilter("warning")}
            className={`px-2 py-1 text-xs rounded ${
              filter === "warning"
                ? "bg-yellow-600 text-white"
                : "text-slate-400 hover:bg-slate-700"
            }`}
            title={`Warnings (${messages.filter((m) => m.type === "warning").length})`}
          >
            ⚠️
          </button>
          <button
            onClick={() => setFilter("error")}
            className={`px-2 py-1 text-xs rounded ${
              filter === "error"
                ? "bg-red-600 text-white"
                : "text-slate-400 hover:bg-slate-700"
            }`}
            title={`Errors (${messages.filter((m) => m.type === "error").length})`}
          >
            ❌
          </button>
          <button
            onClick={clearLogs}
            className="px-2 py-1 text-xs text-slate-400 hover:bg-slate-700 rounded"
            title="Clear Output"
          >
            🗑️
          </button>
        </div>
      </div>

      {expanded && (
        <div className="h-32 overflow-y-auto bg-slate-800">
          {filteredMessages.length === 0 ? (
            <div className="p-3 text-slate-500 text-sm">
              No {filter !== "all" ? filter : ""} messages
            </div>
          ) : (
            <div className="p-2 space-y-1 font-mono text-xs">
              {filteredMessages.map((msg) => (
                <div
                  key={msg.id}
                  className="flex items-start gap-2 px-2 py-1 hover:bg-slate-700/50 rounded"
                >
                  {getIcon(msg.type)}
                  <div className="flex-1">
                    <p className="text-slate-200">{msg.message}</p>
                    <p className="text-slate-500 text-xs">
                      {msg.timestamp.toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
