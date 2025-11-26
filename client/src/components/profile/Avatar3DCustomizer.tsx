import React, { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { PlayerAvatar } from '@/lib/stores/useProfile';
import { ChevronDown, RotateCw } from 'lucide-react';
import * as THREE from 'three';

interface Avatar3DCustomizerProps {
  avatar: PlayerAvatar;
  onAvatarChange: (avatar: PlayerAvatar) => void;
}

function Avatar3DModel({ avatar }: { avatar: PlayerAvatar }) {
  const bodyScales: Record<string, number> = {
    slim: 0.7,
    normal: 1,
    athletic: 1.2,
    bulky: 1.4
  };

  const bodyScale = bodyScales[avatar.bodyType];

  return (
    <group>
      {/* Head */}
      <mesh position={[0, 1.2, 0]} scale={0.5}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial color={avatar.skinColor} />
      </mesh>

      {/* Hair */}
      <mesh position={[0, 1.35, 0]} scale={[0.55, 0.3, 0.5]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color={avatar.hairColor} />
      </mesh>

      {/* Eyes */}
      <mesh position={[-0.15, 1.25, 0.45]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial color={avatar.eyeColor} />
      </mesh>
      <mesh position={[0.15, 1.25, 0.45]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial color={avatar.eyeColor} />
      </mesh>

      {/* Glasses if selected */}
      {avatar.glassesType !== 'none' && (
        <>
          <mesh position={[-0.15, 1.25, 0.5]}>
            <boxGeometry args={[0.16, 0.12, 0.05]} />
            <meshStandardMaterial color={avatar.glassesColor} />
          </mesh>
          <mesh position={[0.15, 1.25, 0.5]}>
            <boxGeometry args={[0.16, 0.12, 0.05]} />
            <meshStandardMaterial color={avatar.glassesColor} />
          </mesh>
        </>
      )}

      {/* Body/Torso */}
      <mesh position={[0, 0.6, 0]} scale={[bodyScale * 0.6, 0.8, bodyScale * 0.4]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color={avatar.shirtColor} />
      </mesh>

      {/* Shoulder Pads if selected */}
      {avatar.shoulderpadType !== 'none' && (
        <>
          <mesh position={[-0.5 * bodyScale, 0.8, 0]} scale={[0.3 * bodyScale, 0.3, 0.3 * bodyScale]}>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color={avatar.shoulderpadColor} />
          </mesh>
          <mesh position={[0.5 * bodyScale, 0.8, 0]} scale={[0.3 * bodyScale, 0.3, 0.3 * bodyScale]}>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color={avatar.shoulderpadColor} />
          </mesh>
        </>
      )}

      {/* Arms */}
      <mesh position={[-0.5 * bodyScale, 0.5, 0]} scale={[0.2, 0.7, 0.2]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color={avatar.armsColor} />
      </mesh>
      <mesh position={[0.5 * bodyScale, 0.5, 0]} scale={[0.2, 0.7, 0.2]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color={avatar.armsColor} />
      </mesh>

      {/* Legs */}
      <mesh position={[-0.15 * bodyScale, 0, 0]} scale={[0.25, 0.6, 0.25]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color={avatar.pantsColor} />
      </mesh>
      <mesh position={[0.15 * bodyScale, 0, 0]} scale={[0.25, 0.6, 0.25]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color={avatar.pantsColor} />
      </mesh>

      {/* Shoes */}
      <mesh position={[-0.15 * bodyScale, -0.35, 0]} scale={[0.3, 0.15, 0.3]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color={avatar.shoesColor} />
      </mesh>
      <mesh position={[0.15 * bodyScale, -0.35, 0]} scale={[0.3, 0.15, 0.3]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color={avatar.shoesColor} />
      </mesh>

      {/* Hat if selected */}
      {avatar.hatType !== 'none' && (
        <mesh position={[0, 1.5, 0]} scale={[0.6, 0.3, 0.6]}>
          <coneGeometry args={[1, 1, 32]} />
          <meshStandardMaterial color={avatar.hatColor} />
        </mesh>
      )}
    </group>
  );
}

export function Avatar3DCustomizer({ avatar, onAvatarChange }: Avatar3DCustomizerProps) {
  const [expandedSection, setExpandedSection] = useState<string | null>('colors');

  const updateAvatar = (key: keyof PlayerAvatar, value: any) => {
    onAvatarChange({ ...avatar, [key]: value });
  };

  const ColorPicker = ({ label, value, onChange }: any) => (
    <div className="flex items-center gap-3 mb-3">
      <label className="text-sm text-slate-300 w-24">{label}</label>
      <input
        type="color"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-12 h-10 rounded cursor-pointer border border-slate-600"
      />
      <span className="text-xs text-slate-400">{value}</span>
    </div>
  );

  const SelectPicker = ({ label, value, options, onChange }: any) => (
    <div className="mb-3">
      <label className="text-sm text-slate-300 block mb-1">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-slate-700 text-white px-3 py-2 rounded border border-slate-600 text-sm"
      >
        {options.map((opt: any) => (
          <option key={opt} value={opt}>
            {opt.charAt(0).toUpperCase() + opt.slice(1)}
          </option>
        ))}
      </select>
    </div>
  );

  const Section = ({ title, children, id }: any) => (
    <div className="bg-slate-700/50 rounded-lg p-4 mb-3 border border-slate-600">
      <button
        onClick={() => setExpandedSection(expandedSection === id ? null : id)}
        className="w-full flex items-center justify-between text-white font-semibold mb-3"
      >
        {title}
        <ChevronDown
          className={`w-4 h-4 transition ${expandedSection === id ? 'rotate-180' : ''}`}
        />
      </button>
      {expandedSection === id && <div>{children}</div>}
    </div>
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* 3D Preview */}
      <div className="lg:col-span-1 bg-slate-700 rounded-lg overflow-hidden border border-slate-600 h-96">
        <Canvas camera={{ position: [0, 0, 2.5], fov: 50 }}>
          <ambientLight intensity={0.6} />
          <directionalLight position={[5, 5, 5]} intensity={0.8} castShadow />
          <Avatar3DModel avatar={avatar} />
          <OrbitControls autoRotate autoRotateSpeed={2} />
        </Canvas>
      </div>

      {/* Customization Panel */}
      <div className="lg:col-span-2 space-y-3 max-h-96 overflow-y-auto">
        <Section id="colors" title="🎨 Colors">
          <ColorPicker
            label="Skin Color"
            value={avatar.skinColor}
            onChange={(v: string) => updateAvatar('skinColor', v)}
          />
          <ColorPicker
            label="Shirt Color"
            value={avatar.shirtColor}
            onChange={(v: string) => updateAvatar('shirtColor', v)}
          />
          <ColorPicker
            label="Pants Color"
            value={avatar.pantsColor}
            onChange={(v: string) => updateAvatar('pantsColor', v)}
          />
          <ColorPicker
            label="Shoes Color"
            value={avatar.shoesColor}
            onChange={(v: string) => updateAvatar('shoesColor', v)}
          />
          <ColorPicker
            label="Arms Color"
            value={avatar.armsColor}
            onChange={(v: string) => updateAvatar('armsColor', v)}
          />
        </Section>

        <Section id="hair" title="💇 Hair & Face">
          <SelectPicker
            label="Hair Type"
            value={avatar.hairType}
            options={['short', 'long', 'curly', 'spiky', 'bald']}
            onChange={(v: string) => updateAvatar('hairType', v)}
          />
          <ColorPicker
            label="Hair Color"
            value={avatar.hairColor}
            onChange={(v: string) => updateAvatar('hairColor', v)}
          />
          <ColorPicker
            label="Eye Color"
            value={avatar.eyeColor}
            onChange={(v: string) => updateAvatar('eyeColor', v)}
          />
          <SelectPicker
            label="Skin Tone"
            value={avatar.skinTone}
            options={['light', 'medium', 'dark', 'tan']}
            onChange={(v: string) => updateAvatar('skinTone', v)}
          />
        </Section>

        <Section id="accessories" title="✨ Accessories">
          <SelectPicker
            label="Hat"
            value={avatar.hatType}
            options={['none', 'cap', 'crown', 'visor', 'beanie', 'tophat']}
            onChange={(v: string) => updateAvatar('hatType', v)}
          />
          {avatar.hatType !== 'none' && (
            <ColorPicker
              label="Hat Color"
              value={avatar.hatColor}
              onChange={(v: string) => updateAvatar('hatColor', v)}
            />
          )}
          <SelectPicker
            label="Glasses"
            value={avatar.glassesType}
            options={['none', 'round', 'square', 'aviator', 'sunglasses']}
            onChange={(v: string) => updateAvatar('glassesType', v)}
          />
          {avatar.glassesType !== 'none' && (
            <ColorPicker
              label="Glasses Color"
              value={avatar.glassesColor}
              onChange={(v: string) => updateAvatar('glassesColor', v)}
            />
          )}
          <SelectPicker
            label="Shoulder Pads"
            value={avatar.shoulderpadType}
            options={['none', 'small', 'medium', 'large']}
            onChange={(v: string) => updateAvatar('shoulderpadType', v)}
          />
          {avatar.shoulderpadType !== 'none' && (
            <ColorPicker
              label="Pad Color"
              value={avatar.shoulderpadColor}
              onChange={(v: string) => updateAvatar('shoulderpadColor', v)}
            />
          )}
        </Section>

        <Section id="body" title="💪 Body">
          <SelectPicker
            label="Body Type"
            value={avatar.bodyType}
            options={['slim', 'normal', 'athletic', 'bulky']}
            onChange={(v: string) => updateAvatar('bodyType', v)}
          />
        </Section>
      </div>
    </div>
  );
}
