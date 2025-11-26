import React, { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { PlayerAvatar } from '@/lib/stores/useProfile';
import * as THREE from 'three';

interface Avatar3DCustomizerProps {
  avatar: PlayerAvatar;
  onAvatarChange: (avatar: PlayerAvatar) => void;
}

function Avatar3DModel({ avatar }: { avatar: PlayerAvatar }) {
  const bodyScales: Record<string, number> = {
    slim: 0.85,
    normal: 1,
    athletic: 1.12,
    bulky: 1.25
  };

  const bodyScale = bodyScales[avatar.bodyType];

  return (
    <group>
      {/* Head - Large chunky cube with peg on bottom */}
      <mesh position={[0, 1.15, 0]} scale={[0.5, 0.5, 0.5]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color={avatar.skinColor} />
      </mesh>

      {/* Head peg (connection) */}
      <mesh position={[0, 0.9, 0]} scale={[0.15, 0.15, 0.15]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color={avatar.skinColor} />
      </mesh>

      {/* Eyes - Flat squares */}
      <mesh position={[-0.12, 1.18, 0.25]}>
        <boxGeometry args={[0.12, 0.15, 0.02]} />
        <meshStandardMaterial color={avatar.eyeColor} />
      </mesh>
      <mesh position={[0.12, 1.18, 0.25]}>
        <boxGeometry args={[0.12, 0.15, 0.02]} />
        <meshStandardMaterial color={avatar.eyeColor} />
      </mesh>

      {/* Hair - Thick cubic block */}
      <mesh position={[0, 1.45, 0]} scale={[0.55, 0.4, 0.52]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color={avatar.hairColor} />
      </mesh>

      {/* Glasses if selected */}
      {avatar.glassesType !== 'none' && (
        <>
          <mesh position={[-0.12, 1.18, 0.26]}>
            <boxGeometry args={[0.14, 0.16, 0.06]} />
            <meshStandardMaterial color={avatar.glassesColor} />
          </mesh>
          <mesh position={[0.12, 1.18, 0.26]}>
            <boxGeometry args={[0.14, 0.16, 0.06]} />
            <meshStandardMaterial color={avatar.glassesColor} />
          </mesh>
        </>
      )}

      {/* Torso - Main body, thick chunk */}
      <mesh position={[0, 0.6, 0]} scale={[bodyScale * 0.55, 0.8, bodyScale * 0.38]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color={avatar.shirtColor} />
      </mesh>

      {/* Shoulder Pads - Chunky extensions */}
      {avatar.shoulderpadType !== 'none' && (
        <>
          <mesh position={[-bodyScale * 0.45, 0.8, 0]} scale={[0.28 * bodyScale, 0.35, 0.28 * bodyScale]}>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color={avatar.shoulderpadColor} />
          </mesh>
          <mesh position={[bodyScale * 0.45, 0.8, 0]} scale={[0.28 * bodyScale, 0.35, 0.28 * bodyScale]}>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color={avatar.shoulderpadColor} />
          </mesh>
        </>
      )}

      {/* Left Arm - Chunky separate piece */}
      <mesh position={[-bodyScale * 0.48, 0.6, 0]} scale={[0.24 * bodyScale, 0.75, 0.24 * bodyScale]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color={avatar.armsColor} />
      </mesh>

      {/* Right Arm - Chunky separate piece */}
      <mesh position={[bodyScale * 0.48, 0.6, 0]} scale={[0.24 * bodyScale, 0.75, 0.24 * bodyScale]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color={avatar.armsColor} />
      </mesh>

      {/* Left Leg - Thick chunky piece */}
      <mesh position={[-bodyScale * 0.18, 0.15, 0]} scale={[0.26, 0.65, 0.26]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color={avatar.pantsColor} />
      </mesh>

      {/* Right Leg - Thick chunky piece */}
      <mesh position={[bodyScale * 0.18, 0.15, 0]} scale={[0.26, 0.65, 0.26]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color={avatar.pantsColor} />
      </mesh>

      {/* Left Foot - Separate piece */}
      <mesh position={[-bodyScale * 0.18, -0.28, 0]} scale={[0.3, 0.22, 0.32]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color={avatar.shoesColor} />
      </mesh>

      {/* Right Foot - Separate piece */}
      <mesh position={[bodyScale * 0.18, -0.28, 0]} scale={[0.3, 0.22, 0.32]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color={avatar.shoesColor} />
      </mesh>

      {/* Hat - Various LEGO styles */}
      {avatar.hatType !== 'none' && (
        <>
          {avatar.hatType === 'cap' && (
            <mesh position={[0, 1.55, 0.08]} scale={[0.55, 0.3, 0.4]}>
              <boxGeometry args={[1, 1, 1]} />
              <meshStandardMaterial color={avatar.hatColor} />
            </mesh>
          )}
          {avatar.hatType === 'crown' && (
            <>
              <mesh position={[0, 1.5, 0]} scale={[0.52, 0.18, 0.5]}>
                <boxGeometry args={[1, 1, 1]} />
                <meshStandardMaterial color={avatar.hatColor} />
              </mesh>
              <mesh position={[-0.18, 1.6, 0]} scale={[0.14, 0.3, 0.14]}>
                <boxGeometry args={[1, 1, 1]} />
                <meshStandardMaterial color={avatar.hatColor} />
              </mesh>
              <mesh position={[0.18, 1.6, 0]} scale={[0.14, 0.3, 0.14]}>
                <boxGeometry args={[1, 1, 1]} />
                <meshStandardMaterial color={avatar.hatColor} />
              </mesh>
            </>
          )}
          {(avatar.hatType === 'beanie' || avatar.hatType === 'visor') && (
            <mesh position={[0, 1.48, 0]} scale={[0.55, 0.24, 0.5]}>
              <boxGeometry args={[1, 1, 1]} />
              <meshStandardMaterial color={avatar.hatColor} />
            </mesh>
          )}
        </>
      )}
    </group>
  );
}

const TABS = ['Body', 'Clothing', 'Hair', 'Accessories'] as const;

export function Avatar3DCustomizer({ avatar, onAvatarChange }: Avatar3DCustomizerProps) {
  const [activeTab, setActiveTab] = useState<typeof TABS[number]>('Body');

  const updateAvatar = (key: keyof PlayerAvatar, value: any) => {
    onAvatarChange({ ...avatar, [key]: value });
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'Body':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-white font-bold mb-2">Body Type</label>
              <div className="grid grid-cols-2 gap-2">
                {['slim', 'normal', 'athletic', 'bulky'].map((type) => (
                  <button
                    key={type}
                    onClick={() => updateAvatar('bodyType', type as any)}
                    className={`py-2 px-3 rounded font-bold transition ${
                      avatar.bodyType === type
                        ? 'bg-blue-500 text-white'
                        : 'bg-slate-600 text-slate-300 hover:bg-slate-500'
                    }`}
                  >
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-white font-bold mb-2">Skin Color</label>
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  value={avatar.skinColor}
                  onChange={(e) => updateAvatar('skinColor', e.target.value)}
                  className="w-16 h-12 rounded cursor-pointer border-2 border-blue-400"
                />
                <span className="text-slate-300">{avatar.skinColor}</span>
              </div>
            </div>

            <div>
              <label className="block text-white font-bold mb-2">Arms Color</label>
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  value={avatar.armsColor}
                  onChange={(e) => updateAvatar('armsColor', e.target.value)}
                  className="w-16 h-12 rounded cursor-pointer border-2 border-blue-400"
                />
                <span className="text-slate-300">{avatar.armsColor}</span>
              </div>
            </div>
          </div>
        );

      case 'Clothing':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-white font-bold mb-2">Shirt Color</label>
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  value={avatar.shirtColor}
                  onChange={(e) => updateAvatar('shirtColor', e.target.value)}
                  className="w-16 h-12 rounded cursor-pointer border-2 border-blue-400"
                />
                <span className="text-slate-300">{avatar.shirtColor}</span>
              </div>
            </div>

            <div>
              <label className="block text-white font-bold mb-2">Pants Color</label>
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  value={avatar.pantsColor}
                  onChange={(e) => updateAvatar('pantsColor', e.target.value)}
                  className="w-16 h-12 rounded cursor-pointer border-2 border-blue-400"
                />
                <span className="text-slate-300">{avatar.pantsColor}</span>
              </div>
            </div>

            <div>
              <label className="block text-white font-bold mb-2">Shoes Color</label>
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  value={avatar.shoesColor}
                  onChange={(e) => updateAvatar('shoesColor', e.target.value)}
                  className="w-16 h-12 rounded cursor-pointer border-2 border-blue-400"
                />
                <span className="text-slate-300">{avatar.shoesColor}</span>
              </div>
            </div>
          </div>
        );

      case 'Hair':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-white font-bold mb-2">Hair Type</label>
              <div className="grid grid-cols-2 gap-2">
                {['short', 'long', 'curly', 'spiky', 'bald'].map((type) => (
                  <button
                    key={type}
                    onClick={() => updateAvatar('hairType', type as any)}
                    className={`py-2 px-3 rounded font-bold transition ${
                      avatar.hairType === type
                        ? 'bg-blue-500 text-white'
                        : 'bg-slate-600 text-slate-300 hover:bg-slate-500'
                    }`}
                  >
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-white font-bold mb-2">Hair Color</label>
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  value={avatar.hairColor}
                  onChange={(e) => updateAvatar('hairColor', e.target.value)}
                  className="w-16 h-12 rounded cursor-pointer border-2 border-blue-400"
                />
                <span className="text-slate-300">{avatar.hairColor}</span>
              </div>
            </div>

            <div>
              <label className="block text-white font-bold mb-2">Eye Color</label>
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  value={avatar.eyeColor}
                  onChange={(e) => updateAvatar('eyeColor', e.target.value)}
                  className="w-16 h-12 rounded cursor-pointer border-2 border-blue-400"
                />
                <span className="text-slate-300">{avatar.eyeColor}</span>
              </div>
            </div>
          </div>
        );

      case 'Accessories':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-white font-bold mb-2">Hat</label>
              <div className="grid grid-cols-2 gap-2 mb-3">
                {['none', 'cap', 'crown', 'visor', 'beanie'].map((type) => (
                  <button
                    key={type}
                    onClick={() => updateAvatar('hatType', type as any)}
                    className={`py-2 px-3 rounded font-bold transition text-sm ${
                      avatar.hatType === type
                        ? 'bg-blue-500 text-white'
                        : 'bg-slate-600 text-slate-300 hover:bg-slate-500'
                    }`}
                  >
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </button>
                ))}
              </div>
              {avatar.hatType !== 'none' && (
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    value={avatar.hatColor}
                    onChange={(e) => updateAvatar('hatColor', e.target.value)}
                    className="w-16 h-12 rounded cursor-pointer border-2 border-blue-400"
                  />
                  <span className="text-slate-300 text-sm">Hat Color</span>
                </div>
              )}
            </div>

            <div>
              <label className="block text-white font-bold mb-2">Glasses</label>
              <div className="grid grid-cols-2 gap-2 mb-3">
                {['none', 'round', 'square', 'aviator'].map((type) => (
                  <button
                    key={type}
                    onClick={() => updateAvatar('glassesType', type as any)}
                    className={`py-2 px-3 rounded font-bold transition text-sm ${
                      avatar.glassesType === type
                        ? 'bg-blue-500 text-white'
                        : 'bg-slate-600 text-slate-300 hover:bg-slate-500'
                    }`}
                  >
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </button>
                ))}
              </div>
              {avatar.glassesType !== 'none' && (
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    value={avatar.glassesColor}
                    onChange={(e) => updateAvatar('glassesColor', e.target.value)}
                    className="w-16 h-12 rounded cursor-pointer border-2 border-blue-400"
                  />
                  <span className="text-slate-300 text-sm">Glasses Color</span>
                </div>
              )}
            </div>

            <div>
              <label className="block text-white font-bold mb-2">Shoulder Pads</label>
              <div className="grid grid-cols-2 gap-2 mb-3">
                {['none', 'small', 'medium', 'large'].map((type) => (
                  <button
                    key={type}
                    onClick={() => updateAvatar('shoulderpadType', type as any)}
                    className={`py-2 px-3 rounded font-bold transition text-sm ${
                      avatar.shoulderpadType === type
                        ? 'bg-blue-500 text-white'
                        : 'bg-slate-600 text-slate-300 hover:bg-slate-500'
                    }`}
                  >
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </button>
                ))}
              </div>
              {avatar.shoulderpadType !== 'none' && (
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    value={avatar.shoulderpadColor}
                    onChange={(e) => updateAvatar('shoulderpadColor', e.target.value)}
                    className="w-16 h-12 rounded cursor-pointer border-2 border-blue-400"
                  />
                  <span className="text-slate-300 text-sm">Pad Color</span>
                </div>
              )}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6">
      {/* 3D Preview */}
      <div className="lg:w-2/5 flex flex-col items-center">
        <div className="w-full bg-gradient-to-b from-slate-600 to-slate-800 rounded-lg overflow-hidden border-4 border-blue-500 h-96">
          <Canvas camera={{ position: [0, 0, 2.5], fov: 50 }}>
            <ambientLight intensity={0.8} />
            <directionalLight position={[5, 5, 5]} intensity={1} castShadow />
            <Avatar3DModel avatar={avatar} />
            <OrbitControls autoRotate autoRotateSpeed={2.5} />
          </Canvas>
        </div>
        <div className="mt-3 text-center text-slate-300 text-sm">Drag to rotate • Scroll to zoom</div>
      </div>

      {/* Customization Panel */}
      <div className="lg:w-3/5">
        {/* Tab Navigation */}
        <div className="flex gap-2 mb-6 bg-slate-700 p-2 rounded-lg">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-3 px-4 rounded font-bold transition ${
                activeTab === tab
                  ? 'bg-blue-500 text-white shadow-lg'
                  : 'bg-slate-600 text-slate-300 hover:bg-slate-500'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="bg-slate-700 rounded-lg p-6 max-h-96 overflow-y-auto">
          {renderTabContent()}
        </div>
      </div>
    </div>
  );
}
