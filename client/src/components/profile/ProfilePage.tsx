import { useEffect, useState } from 'react';
import { useProfile, PlayerAvatar } from '@/lib/stores/useProfile';
import { useStudio } from '@/lib/stores/useStudio';
import { Avatar3DCustomizer } from './Avatar3DCustomizer';
import { ArrowLeft, Edit2, Save, X } from 'lucide-react';

const BACON_AVATAR: PlayerAvatar = {
  skinColor: '#f4a460',
  shirtColor: '#ffff00',
  pantsColor: '#0000ff',
  shoesColor: '#8B4513',
  hairType: 'short',
  hairColor: '#8B7355',
  eyeColor: '#000000',
  skinTone: 'tan',
  hatType: 'none',
  hatColor: '#ff0000',
  glassesType: 'none',
  glassesColor: '#000000',
  scarfColor: '#ff0000',
  shoulderpadType: 'none',
  shoulderpadColor: '#808080',
  bodyType: 'normal',
  armsColor: '#f4a460',
  pattern: 'none',
  patternColor: '#000000'
};

export function ProfilePage() {
  const { profile, updateAvatar, createProfile, loadProfile } = useProfile();
  const { setMode } = useStudio();
  const [isEditing, setIsEditing] = useState(!profile);
  const [newUsername, setNewUsername] = useState('');
  const [avatar, setAvatar] = useState<PlayerAvatar>(
    profile?.avatar || BACON_AVATAR
  );

  useEffect(() => {
    loadProfile();
  }, [loadProfile]);

  if (!profile && !isEditing) {
    return (
      <div className="w-full h-full bg-gradient-to-b from-slate-950 to-slate-900 flex items-center justify-center">
        <button
          onClick={() => setMode('home')}
          className="absolute top-6 left-6 bg-slate-800 hover:bg-slate-700 text-white p-2 rounded-lg transition flex items-center gap-2"
        >
          <ArrowLeft className="w-5 h-5" />
          Back
        </button>

        <div className="bg-slate-800 rounded-2xl p-8 max-w-md w-full mx-4 text-center border border-slate-700">
          <h2 className="text-2xl font-bold text-white mb-6">Create Profile</h2>
          <input
            type="text"
            value={newUsername}
            onChange={e => setNewUsername(e.target.value)}
            placeholder="Enter your username"
            maxLength={20}
            className="w-full bg-slate-700 text-white px-4 py-3 rounded-lg border border-slate-600 focus:border-purple-500 outline-none mb-6"
          />
          <button
            onClick={() => {
              createProfile(newUsername);
              setIsEditing(false);
            }}
            disabled={!newUsername.trim()}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-3 rounded-lg transition disabled:opacity-50"
          >
            Create Profile
          </button>
        </div>
      </div>
    );
  }

  if (!profile) return null;

  return (
    <div className="w-full h-full bg-gradient-to-b from-slate-950 to-slate-900 overflow-auto">
      <button
        onClick={() => setMode('home')}
        className="fixed top-6 left-6 z-10 bg-slate-800 hover:bg-slate-700 text-white p-2 rounded-lg transition flex items-center gap-2"
      >
        <ArrowLeft className="w-5 h-5" />
        Back
      </button>

      <div className="max-w-4xl mx-auto px-8 py-12">
        {/* Profile Header */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-8 text-white mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2">{profile.username}</h1>
              <div className="flex gap-6">
                <div>
                  <p className="text-sm text-purple-200">Level</p>
                  <p className="text-2xl font-bold">{profile.level}</p>
                </div>
                <div>
                  <p className="text-sm text-purple-200">Experience</p>
                  <p className="text-2xl font-bold">{profile.experience}</p>
                </div>
                <div>
                  <p className="text-sm text-purple-200">Games Played</p>
                  <p className="text-2xl font-bold">{profile.gamesPlayed}</p>
                </div>
                <div>
                  <p className="text-sm text-purple-200">Wins</p>
                  <p className="text-2xl font-bold">{profile.wins}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Avatar Customization */}
        <div className="bg-slate-800 rounded-2xl p-8 border border-slate-700">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white">🎮 3D Avatar Customization</h2>
            {!isEditing && (
              <button
                onClick={() => setIsEditing(true)}
                className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition flex items-center gap-2"
              >
                <Edit2 className="w-4 h-4" />
                Edit
              </button>
            )}
          </div>

          {isEditing ? (
            <div>
              <Avatar3DCustomizer avatar={avatar} onAvatarChange={setAvatar} />
              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => {
                    updateAvatar(avatar);
                    setIsEditing(false);
                  }}
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-lg transition flex items-center justify-center gap-2"
                >
                  <Save className="w-5 h-5" />
                  Save Avatar
                </button>
                <button
                  onClick={() => {
                    setAvatar(profile.avatar);
                    setIsEditing(false);
                  }}
                  className="flex-1 bg-slate-700 hover:bg-slate-600 text-white font-bold py-3 rounded-lg transition flex items-center justify-center gap-2"
                >
                  <X className="w-5 h-5" />
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Avatar Preview */}
              <div className="flex items-center justify-center">
                <AvatarPreview avatar={avatar} />
              </div>

              {/* Color Pickers */}
              {false && (
              <div className="space-y-4">
              </div>
              )}
                <div>
                  <label className="text-white text-sm font-semibold block mb-2">Skin Color</label>
                  <input
                    type="color"
                    value={avatar.skinColor}
                    onChange={e => setAvatar({ ...avatar, skinColor: e.target.value })}
                    className="w-full h-12 rounded-lg cursor-pointer"
                  />
                </div>

                <div>
                  <label className="text-white text-sm font-semibold block mb-2">Shirt Color</label>
                  <input
                    type="color"
                    value={avatar.shirtColor}
                    onChange={e => setAvatar({ ...avatar, shirtColor: e.target.value })}
                    className="w-full h-12 rounded-lg cursor-pointer"
                  />
                </div>

                <div>
                  <label className="text-white text-sm font-semibold block mb-2">Pants Color</label>
                  <input
                    type="color"
                    value={avatar.pantsColor}
                    onChange={e => setAvatar({ ...avatar, pantsColor: e.target.value })}
                    className="w-full h-12 rounded-lg cursor-pointer"
                  />
                </div>

                <div>
                  <label className="text-white text-sm font-semibold block mb-2">Hat Color</label>
                  <input
                    type="color"
                    value={avatar.hatColor}
                    onChange={e => setAvatar({ ...avatar, hatColor: e.target.value })}
                    className="w-full h-12 rounded-lg cursor-pointer"
                  />
                </div>

                <div>
                  <label className="text-white text-sm font-semibold block mb-2">Hat Type</label>
                  <select
                    value={avatar.hatType}
                    onChange={e => setAvatar({ ...avatar, hatType: e.target.value as any })}
                    className="w-full bg-slate-700 text-white px-4 py-2 rounded-lg border border-slate-600 focus:border-purple-500 outline-none"
                  >
                    <option value="none">None</option>
                    <option value="cap">Cap</option>
                    <option value="crown">Crown</option>
                    <option value="visor">Visor</option>
                  </select>
                </div>

                <div className="flex gap-2 pt-4">
                  <button
                    onClick={() => {
                      updateAvatar(avatar);
                      setIsEditing(false);
                    }}
                    className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-2 rounded-lg transition"
                  >
                    Save Changes
                  </button>
                  <button
                    onClick={() => setIsEditing(false)}
                    className="flex-1 bg-slate-700 hover:bg-slate-600 text-white font-bold py-2 rounded-lg transition"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function AvatarPreview({ avatar }: { avatar: PlayerAvatar }) {
  return (
    <div className="w-32 h-40 relative">
      {/* Head */}
      <div
        className="absolute top-0 left-1/2 transform -translate-x-1/2 w-12 h-12 rounded-full"
        style={{ backgroundColor: avatar.skinColor }}
      />

      {/* Hat */}
      {avatar.hatType !== 'none' && (
        <div
          className={`absolute ${
            avatar.hatType === 'cap' ? 'top-0 left-1/2 transform -translate-x-1/2 w-14 h-2' :
            avatar.hatType === 'crown' ? 'top-0 left-1/2 transform -translate-x-1/2 w-12 h-6' :
            'top-1 left-1/2 transform -translate-x-1/2 w-10 h-2'
          } rounded`}
          style={{ backgroundColor: avatar.hatColor }}
        />
      )}

      {/* Body */}
      <div
        className="absolute top-12 left-1/2 transform -translate-x-1/2 w-10 h-8 rounded"
        style={{ backgroundColor: avatar.shirtColor }}
      />

      {/* Legs */}
      <div
        className="absolute top-20 left-1/2 transform -translate-x-1/2 w-10 h-8 rounded"
        style={{ backgroundColor: avatar.pantsColor }}
      />
    </div>
  );
}
