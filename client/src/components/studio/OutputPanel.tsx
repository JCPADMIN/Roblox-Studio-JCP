import { useState } from "react";
import { ChevronDown, Trash2, AlertCircle, Info, AlertTriangle } from "lucide-react";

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
      message: "Studio loaded successfully",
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
        return <AlertCircle className="w-3.5 h-3.5 text-red-400 flex-shrink-0" />;
      case "warning":
        return <AlertTriangle className="w-3.5 h-3.5 text-yellow-400 flex-shrink-0" />;
      default:
        return <Info className="w-3.5 h-3.5 text-blue-400 flex-shrink-0" />;
    }
  };

  const clearLogs = () => setMessages([]);

  const infoCount = messages.filter((m) => m.type === "info").length;
  const warningCount = messages.filter((m) => m.type === "warning").length;
  const errorCount = messages.filter((m) => m.type === "error").length;

  return (
    <div className="bg-slate-800 border-t border-slate-700 flex flex-col">
      <div className="h-8 flex items-center px-3 bg-slate-900 border-b border-slate-700">
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-slate-200 transition uppercase tracking-wider"
        >
          <ChevronDown
            className={`w-3.5 h-3.5 transition flex-shrink-0 ${expanded ? "" : "-rotate-90"}`}
          />
          Output
        </button>
        <div className="ml-auto flex items-center gap-3">
          <button
            onClick={() => setFilter("info")}
            className={`flex items-center gap-1.5 px-2 py-1 text-xs rounded transition ${
              filter === "info"
                ? "bg-blue-600 text-white"
                : "text-slate-400 hover:text-slate-300 hover:bg-slate-700/50"
            }`}
            title={`Info (${infoCount})`}
          >
            <Info className="w-3.5 h-3.5" />
            <span>{infoCount}</span>
          </button>
          <button
            onClick={() => setFilter("warning")}
            className={`flex items-center gap-1.5 px-2 py-1 text-xs rounded transition ${
              filter === "warning"
                ? "bg-yellow-600 text-white"
                : "text-slate-400 hover:text-slate-300 hover:bg-slate-700/50"
            }`}
            title={`Warnings (${warningCount})`}
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>{warningCount}</span>
          </button>
          <button
            onClick={() => setFilter("error")}
            className={`flex items-center gap-1.5 px-2 py-1 text-xs rounded transition ${
              filter === "error"
                ? "bg-red-600 text-white"
                : "text-slate-400 hover:text-slate-300 hover:bg-slate-700/50"
            }`}
            title={`Errors (${errorCount})`}
          >
            <AlertCircle className="w-3.5 h-3.5" />
            <span>{errorCount}</span>
          </button>
          <div className="w-px h-3 bg-slate-700" />
          <button
            onClick={clearLogs}
            className="p-1 text-slate-400 hover:text-slate-300 hover:bg-slate-700/50 rounded transition"
            title="Clear Output"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {expanded && (
        <div className="flex-1 overflow-y-auto bg-slate-800">
          {filteredMessages.length === 0 ? (
            <div className="p-3 text-slate-500 text-xs">
              {filter === "all" ? "No messages yet" : `No ${filter} messages`}
            </div>
          ) : (
            <div className="space-y-0.5 font-mono text-xs">
              {filteredMessages.map((msg) => (
                <div
                  key={msg.id}
                  className="flex items-start gap-2 px-3 py-1.5 border-l-2 border-slate-700 hover:bg-slate-700/40 hover:border-slate-600 transition"
                >
                  {getIcon(msg.type)}
                  <div className="flex-1 min-w-0">
                    <p className="text-slate-100 truncate">{msg.message}</p>
                    <p className="text-slate-500 text-xs mt-0.5">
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
