import { useState } from "react";
import { X, Copy, Check, Lock, Globe } from "lucide-react";

interface ShareDialogProps {
  isOpen: boolean;
  onClose: () => void;
  worldName: string;
  shareId: string;
  isPublic: boolean;
  onTogglePublic: (isPublic: boolean) => void;
}

export function ShareDialog({
  isOpen,
  onClose,
  worldName,
  shareId,
  isPublic,
  onTogglePublic,
}: ShareDialogProps) {
  const [copied, setCopied] = useState(false);
  const shareUrl = `${window.location.origin}?shareId=${shareId}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={onClose}>
      <div
        className="bg-gray-800 border border-gray-700 rounded-lg shadow-xl max-w-md w-full mx-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-700">
          <h2 className="text-lg font-bold text-gray-200">Share "{worldName}"</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-300 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 space-y-4">
          {/* Visibility Toggle */}
          <div>
            <label className="text-xs font-semibold text-gray-400 uppercase">Visibility</label>
            <div className="flex gap-2 mt-2">
              <button
                onClick={() => onTogglePublic(false)}
                className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded transition ${
                  !isPublic
                    ? "bg-blue-600 text-white"
                    : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                }`}
              >
                <Lock className="w-4 h-4" />
                Private
              </button>
              <button
                onClick={() => onTogglePublic(true)}
                className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded transition ${
                  isPublic
                    ? "bg-blue-600 text-white"
                    : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                }`}
              >
                <Globe className="w-4 h-4" />
                Public
              </button>
            </div>
          </div>

          {/* Share Link */}
          <div>
            <label className="text-xs font-semibold text-gray-400 uppercase">Share Link</label>
            <div className="flex gap-2 mt-2">
              <input
                type="text"
                value={shareUrl}
                readOnly
                className="flex-1 px-3 py-2 bg-gray-700 border border-gray-600 rounded text-xs text-gray-300 font-mono"
              />
              <button
                onClick={handleCopy}
                className="px-3 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded transition flex items-center gap-2"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
          </div>

          {/* Share ID */}
          <div>
            <label className="text-xs font-semibold text-gray-400 uppercase">World ID</label>
            <div className="mt-2 px-3 py-2 bg-gray-700 border border-gray-600 rounded text-xs text-gray-300 font-mono break-all">
              {shareId}
            </div>
          </div>

          {/* Info */}
          <div className="bg-gray-700/50 border border-gray-600 rounded px-3 py-2 text-xs text-gray-300">
            {isPublic
              ? "🌍 Anyone with the link can view your world"
              : "🔒 Only you can access this world. Share the link to collaborate"}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-700 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-gray-300 rounded transition"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
