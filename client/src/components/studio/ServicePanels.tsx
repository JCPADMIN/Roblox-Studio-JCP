import React, { useState } from 'react';
import { useStudio, ServerScript, GuiElement, ReplicatedData } from '@/lib/stores/useStudio';
import { Code, Trash2, Plus, Copy } from 'lucide-react';

export function ServerScriptPanel() {
  const { serverScripts, addServerScript, updateServerScript, deleteServerScript } = useStudio();
  const [newName, setNewName] = useState('');
  const [newCode, setNewCode] = useState('');

  return (
    <div className="space-y-3">
      <div className="bg-slate-700 rounded-lg p-3 space-y-2">
        <input
          type="text"
          placeholder="Script name"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          className="w-full bg-slate-600 text-white px-2 py-1 rounded text-sm"
        />
        <textarea
          placeholder="Local script = LocalScript()..."
          value={newCode}
          onChange={(e) => setNewCode(e.target.value)}
          className="w-full bg-slate-600 text-white px-2 py-1 rounded text-sm h-20 font-mono text-xs"
        />
        <button
          onClick={() => {
            if (newName && newCode) {
              addServerScript(newName, newCode);
              setNewName('');
              setNewCode('');
            }
          }}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white text-xs py-1 rounded"
        >
          Add Script
        </button>
      </div>

      {serverScripts.map((script) => (
        <div key={script.id} className="bg-slate-700 rounded-lg p-2 space-y-1 group">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 flex-1 min-w-0">
              <Code className="w-4 h-4 text-blue-400 flex-shrink-0" />
              <span className="text-white text-sm font-semibold truncate">{script.name}</span>
            </div>
            <div className="flex items-center gap-1 flex-shrink-0">
              <button
                onClick={() => {
                  addServerScript(`${script.name}_Child`, `-- Child Script\nprint('Child of ${script.name}')`);
                }}
                className="p-1 opacity-0 group-hover:opacity-100 transition hover:bg-blue-600/50 rounded"
                title="Add child script"
              >
                <Plus className="w-4 h-4 text-blue-400" />
              </button>
              <button
                onClick={() => deleteServerScript(script.id)}
                className="p-1 hover:bg-red-600/50 rounded"
              >
                <Trash2 className="w-4 h-4 text-red-400" />
              </button>
            </div>
          </div>
          <p className="text-slate-300 text-xs truncate">{script.code.substring(0, 50)}...</p>
        </div>
      ))}
    </div>
  );
}

export function PlayerGuiPanel() {
  const { playerGui, addGuiElement, updateGuiElement, deleteGuiElement } = useStudio();
  const [elementType, setElementType] = useState<'TextLabel' | 'TextButton' | 'Frame' | 'ImageLabel'>('TextLabel');
  const [editingId, setEditingId] = useState<string | null>(null);

  return (
    <div className="space-y-3">
      <div className="bg-slate-700 rounded-lg p-3 space-y-2">
        <select
          value={elementType}
          onChange={(e) => setElementType(e.target.value as any)}
          className="w-full bg-slate-600 text-white px-2 py-1 rounded text-sm"
        >
          <option value="TextLabel">Text Label</option>
          <option value="TextButton">Text Button</option>
          <option value="Frame">Frame</option>
          <option value="ImageLabel">Image Label</option>
        </select>
        <button
          onClick={() =>
            addGuiElement({
              name: `${elementType} ${playerGui.length}`,
              type: elementType,
              position: [0, 0],
              size: [200, 50],
              properties: { text: 'New Element', backgroundColor: '#FFFFFF' }
            })
          }
          className="w-full bg-green-600 hover:bg-green-700 text-white text-xs py-1 rounded"
        >
          Add Element
        </button>
      </div>

      {playerGui.map((element) => (
        <div key={element.id} className="bg-slate-700 rounded-lg p-3 space-y-2 group">
          <div className="flex items-center justify-between gap-2">
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-semibold truncate">{element.name}</p>
              <p className="text-slate-300 text-xs">{element.type}</p>
            </div>
            <div className="flex gap-1 flex-shrink-0">
              <button
                onClick={() => {
                  addGuiElement({
                    name: `${element.name}_Child`,
                    type: 'TextLabel',
                    position: [0, 0],
                    size: [200, 50],
                    properties: { text: 'Child', backgroundColor: '#FFFFFF' }
                  });
                }}
                className="p-1 opacity-0 group-hover:opacity-100 transition hover:bg-green-600/50 rounded"
                title="Add child element"
              >
                <Plus className="w-4 h-4 text-green-400" />
              </button>
              <button
                onClick={() => setEditingId(editingId === element.id ? null : element.id)}
                className="p-1 hover:bg-blue-600/50 rounded"
              >
                <Code className="w-4 h-4 text-blue-400" />
              </button>
              <button
                onClick={() => deleteGuiElement(element.id)}
                className="p-1 hover:bg-red-600/50 rounded"
              >
                <Trash2 className="w-4 h-4 text-red-400" />
              </button>
            </div>
          </div>
          
          {editingId === element.id && (
            <div className="bg-slate-800 p-2 rounded space-y-2 border border-slate-600">
              <div className="space-y-1">
                <label className="text-xs text-slate-400 block">Text</label>
                <input
                  type="text"
                  value={element.properties.text || ''}
                  onChange={(e) => updateGuiElement(element.id, { properties: { ...element.properties, text: e.target.value } })}
                  className="w-full bg-slate-600 text-white px-2 py-1 rounded text-xs"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-slate-400 block">Position</label>
                <input
                  type="text"
                  value={`${element.position[0]}, ${element.position[1]}`}
                  onChange={(e) => {
                    const [x, y] = e.target.value.split(',').map(v => parseInt(v.trim()) || 0);
                    updateGuiElement(element.id, { position: [x, y] });
                  }}
                  className="w-full bg-slate-600 text-white px-2 py-1 rounded text-xs"
                  placeholder="x, y"
                />
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export function ReplicatedStoragePanel() {
  const { replicatedStorage, addReplicatedData, updateReplicatedData, deleteReplicatedData } = useStudio();
  const [newKey, setNewKey] = useState('');
  const [newValue, setNewValue] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);

  return (
    <div className="space-y-3">
      <div className="bg-slate-700 rounded-lg p-3 space-y-2">
        <input
          type="text"
          placeholder="Key (e.g., playerScore)"
          value={newKey}
          onChange={(e) => setNewKey(e.target.value)}
          className="w-full bg-slate-600 text-white px-2 py-1 rounded text-sm"
        />
        <input
          type="text"
          placeholder="Value (e.g., 1000)"
          value={newValue}
          onChange={(e) => setNewValue(e.target.value)}
          className="w-full bg-slate-600 text-white px-2 py-1 rounded text-sm"
        />
        <button
          onClick={() => {
            if (newKey && newValue) {
              addReplicatedData(newKey, newValue);
              setNewKey('');
              setNewValue('');
            }
          }}
          className="w-full bg-purple-600 hover:bg-purple-700 text-white text-xs py-1 rounded"
        >
          Add Data
        </button>
      </div>

      {replicatedStorage.map((data) => (
        <div key={data.id} className="bg-slate-700 rounded-lg p-3 space-y-2 group">
          <div className="flex items-center justify-between gap-2">
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-semibold truncate">{data.key}</p>
              <p className="text-slate-300 text-xs">{data.type}</p>
            </div>
            <div className="flex gap-1 flex-shrink-0">
              <button
                onClick={() => {
                  addReplicatedData(`${data.key}_Child`, { type: 'ModuleScript', code: '-- Child Module' });
                }}
                className="p-1 opacity-0 group-hover:opacity-100 transition hover:bg-purple-600/50 rounded"
                title="Add child item"
              >
                <Plus className="w-4 h-4 text-purple-400" />
              </button>
              <button
                onClick={() => setEditingId(editingId === data.id ? null : data.id)}
                className="p-1 hover:bg-blue-600/50 rounded"
              >
                <Code className="w-4 h-4 text-blue-400" />
              </button>
              <button
                onClick={() => deleteReplicatedData(data.id)}
                className="p-1 hover:bg-red-600/50 rounded"
              >
                <Trash2 className="w-4 h-4 text-red-400" />
              </button>
            </div>
          </div>
          
          {editingId === data.id && (
            <div className="bg-slate-800 p-2 rounded space-y-2 border border-slate-600">
              <div className="text-xs text-slate-300 break-words">
                {typeof data.value === 'object' ? JSON.stringify(data.value, null, 2) : String(data.value)}
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
