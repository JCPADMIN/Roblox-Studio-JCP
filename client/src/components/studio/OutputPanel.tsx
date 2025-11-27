import { useState, useEffect } from "react";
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
    {
      id: "2",
      type: "info",
      message: "Ready to create your world",
      timestamp: new Date(),
    },
  ]);

  // Listen for console messages
  useEffect(() => {
    const originalLog = console.log;
    const originalWarn = console.warn;
    const originalError = console.error;

    console.log = (...args: any[]) => {
      const message = args.map(a => typeof a === 'string' ? a : JSON.stringify(a)).join(' ');
      setMessages(prev => [...prev, {
        id: Math.random().toString(36).substring(7),
        type: "info",
        message,
        timestamp: new Date(),
      }]);
      originalLog(...args);
    };

    console.warn = (...args: any[]) => {
      const message = args.map(a => typeof a === 'string' ? a : JSON.stringify(a)).join(' ');
      setMessages(prev => [...prev, {
        id: Math.random().toString(36).substring(7),
        type: "warning",
        message,
        timestamp: new Date(),
      }]);
      originalWarn(...args);
    };

    console.error = (...args: any[]) => {
      const message = args.map(a => typeof a === 'string' ? a : JSON.stringify(a)).join(' ');
      setMessages(prev => [...prev, {
        id: Math.random().toString(36).substring(7),
        type: "error",
        message,
        timestamp: new Date(),
      }]);
      originalError(...args);
    };

    return () => {
      console.log = originalLog;
      console.warn = originalWarn;
      console.error = originalError;
    };
  }, []);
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
    <div className="h-32 bg-gray-850 border-t border-gray-700 flex flex-col overflow-hidden">
      <div className="h-8 flex items-center px-3 bg-gray-900 border-b border-gray-700">
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-2 text-xs font-bold text-gray-400 hover:text-gray-200 transition uppercase tracking-wider"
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
                : "text-gray-400 hover:text-gray-300 hover:bg-gray-700/50"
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
                : "text-gray-400 hover:text-gray-300 hover:bg-gray-700/50"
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
                : "text-gray-400 hover:text-gray-300 hover:bg-gray-700/50"
            }`}
            title={`Errors (${errorCount})`}
          >
            <AlertCircle className="w-3.5 h-3.5" />
            <span>{errorCount}</span>
          </button>
          <div className="w-px h-3 bg-gray-700" />
          <button
            onClick={clearLogs}
            className="p-1 text-gray-400 hover:text-gray-300 hover:bg-gray-700/50 rounded transition"
            title="Clear Output"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {expanded && (
        <div className="flex-1 overflow-y-auto bg-gray-800">
          {filteredMessages.length === 0 ? (
            <div className="p-3 text-gray-500 text-xs">
              {filter === "all" ? "No messages yet" : `No ${filter} messages`}
            </div>
          ) : (
            <div className="space-y-0.5 font-mono text-xs">
              {filteredMessages.map((msg) => (
                <div
                  key={msg.id}
                  className="flex items-start gap-2 px-3 py-1.5 border-l-2 border-gray-700 hover:bg-gray-700/40 hover:border-gray-600 transition"
                >
                  {getIcon(msg.type)}
                  <div className="flex-1 min-w-0">
                    <p className="text-gray-100 truncate">{msg.message}</p>
                    <p className="text-gray-500 text-xs mt-0.5">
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
