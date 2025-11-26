import { useState } from 'react';
import { useStudio } from '@/lib/stores/useStudio';
import { useProfile } from '@/lib/stores/useProfile';
import { X, Plus, Trash2 } from 'lucide-react';

export function WorldSettings() {
  const { currentWorld, setWorldSettings } = useStudio();
  const { profile } = useProfile();
  const [isOpen, setIsOpen] = useState(false);
  const [newCollaborator, setNewCollaborator] = useState('');
  const [collaborators, setCollaborators] = useState(currentWorld?.collaborators || []);

  if (!currentWorld || currentWorld.owner !== profile?.username) {
    return null;
  }

  const handleAddCollaborator = () => {
    if (newCollaborator.trim() && !collaborators.includes(newCollaborator)) {
      const updated = [...collaborators, newCollaborator];
      setCollaborators(updated);
      setNewCollaborator('');
    }
  };

  const handleRemoveCollaborator = (name: string) => {
    setCollaborators(collaborators.filter(c => c !== name));
  };

  const handleSave = () => {
    setWorldSettings({ collaborators } as any);
    setIsOpen(false);
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="bg-slate-700 hover:bg-slate-600 text-white px-3 py-2 rounded-lg text-sm transition"
      >
        Settings
      </button>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-slate-800 rounded-2xl p-8 max-w-md w-full border border-slate-700">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold text-white">World Settings</h3>
          <button
            onClick={() => setIsOpen(false)}
            className="text-white hover:bg-white/20 p-1 rounded transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mb-6">
          <div className="text-slate-300 text-sm mb-2">Owner</div>
          <div className="bg-slate-700 text-white px-4 py-2 rounded-lg">
            {currentWorld.owner}
          </div>
        </div>

        <div className="mb-6">
          <label className="text-white font-semibold block mb-3">Collaborators</label>
          <div className="space-y-2 mb-3">
            {collaborators.map(collab => (
              <div
                key={collab}
                className="bg-slate-700 text-white px-4 py-2 rounded-lg flex items-center justify-between"
              >
                <span>{collab}</span>
                <button
                  onClick={() => handleRemoveCollaborator(collab)}
                  className="text-red-400 hover:text-red-300 transition"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              value={newCollaborator}
              onChange={e => setNewCollaborator(e.target.value)}
              placeholder="Username"
              className="flex-1 bg-slate-700 text-white px-4 py-2 rounded-lg border border-slate-600 focus:border-blue-500 outline-none text-sm"
              onKeyDown={e => e.key === 'Enter' && handleAddCollaborator()}
            />
            <button
              onClick={handleAddCollaborator}
              className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-lg transition"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleSave}
            className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-2 rounded-lg transition"
          >
            Save
          </button>
          <button
            onClick={() => setIsOpen(false)}
            className="flex-1 bg-slate-700 hover:bg-slate-600 text-white font-bold py-2 rounded-lg transition"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
