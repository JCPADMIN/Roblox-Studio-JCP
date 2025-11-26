import { create } from 'zustand';

export interface Keyframe {
  time: number;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: [number, number, number];
  color?: string;
}

export interface Animation {
  id: string;
  name: string;
  objectId: string;
  keyframes: Keyframe[];
  duration: number;
  loop: boolean;
}

interface AnimationState {
  animations: Animation[];
  selectedAnimationId: string | null;
  isAnimationEditorOpen: boolean;
  animationPlaying: Record<string, boolean>;

  addAnimation: (objectId: string, name: string) => void;
  deleteAnimation: (animationId: string) => void;
  updateAnimation: (animationId: string, updates: Partial<Animation>) => void;
  selectAnimation: (animationId: string | null) => void;
  addKeyframe: (animationId: string, keyframe: Keyframe) => void;
  deleteKeyframe: (animationId: string, time: number) => void;
  setEditorOpen: (open: boolean) => void;
  toggleAnimationPlayback: (animationId: string) => void;
  getObjectAnimations: (objectId: string) => Animation[];
  getAnimationAtTime: (animationId: string, time: number) => Partial<Keyframe> | null;
}

export const useAnimation = create<AnimationState>((set, get) => ({
  animations: [],
  selectedAnimationId: null,
  isAnimationEditorOpen: false,
  animationPlaying: {},

  addAnimation: (objectId, name) => {
    const id = `anim_${Date.now()}`;
    set(s => ({
      animations: [...s.animations, {
        id,
        name,
        objectId,
        keyframes: [],
        duration: 2,
        loop: false
      }],
      selectedAnimationId: id
    }));
  },

  deleteAnimation: (animationId) => {
    set(s => ({
      animations: s.animations.filter(a => a.id !== animationId),
      selectedAnimationId: s.selectedAnimationId === animationId ? null : s.selectedAnimationId
    }));
  },

  updateAnimation: (animationId, updates) => {
    set(s => ({
      animations: s.animations.map(a =>
        a.id === animationId ? { ...a, ...updates } : a
      )
    }));
  },

  selectAnimation: (animationId) => {
    set({ selectedAnimationId: animationId });
  },

  addKeyframe: (animationId, keyframe) => {
    set(s => ({
      animations: s.animations.map(a =>
        a.id === animationId
          ? {
              ...a,
              keyframes: [...a.keyframes, keyframe].sort((a, b) => a.time - b.time)
            }
          : a
      )
    }));
  },

  deleteKeyframe: (animationId, time) => {
    set(s => ({
      animations: s.animations.map(a =>
        a.id === animationId
          ? {
              ...a,
              keyframes: a.keyframes.filter(k => k.time !== time)
            }
          : a
      )
    }));
  },

  setEditorOpen: (open) => {
    set({ isAnimationEditorOpen: open });
  },

  toggleAnimationPlayback: (animationId) => {
    set(s => ({
      animationPlaying: {
        ...s.animationPlaying,
        [animationId]: !s.animationPlaying[animationId]
      }
    }));
  },

  getObjectAnimations: (objectId) => {
    return get().animations.filter(a => a.objectId === objectId);
  },

  getAnimationAtTime: (animationId, time) => {
    const animation = get().animations.find(a => a.id === animationId);
    if (!animation) return null;

    const keyframes = animation.keyframes.sort((a, b) => a.time - b.time);
    if (keyframes.length === 0) return null;

    let currentKey = keyframes[0];
    let nextKey = keyframes[1];

    for (let i = 0; i < keyframes.length; i++) {
      if (keyframes[i].time <= time) {
        currentKey = keyframes[i];
        nextKey = keyframes[i + 1];
      }
    }

    if (!nextKey) return currentKey;

    const progress = (time - currentKey.time) / (nextKey.time - currentKey.time);

    const interpolate = (a: number | undefined, b: number | undefined) => {
      if (a === undefined || b === undefined) return a || b;
      return a + (b - a) * progress;
    };

    return {
      position: currentKey.position && nextKey.position
        ? [
            interpolate(currentKey.position[0], nextKey.position[0]),
            interpolate(currentKey.position[1], nextKey.position[1]),
            interpolate(currentKey.position[2], nextKey.position[2])
          ] as [number, number, number]
        : currentKey.position,
      rotation: currentKey.rotation && nextKey.rotation
        ? [
            interpolate(currentKey.rotation[0], nextKey.rotation[0]),
            interpolate(currentKey.rotation[1], nextKey.rotation[1]),
            interpolate(currentKey.rotation[2], nextKey.rotation[2])
          ] as [number, number, number]
        : currentKey.rotation,
      scale: currentKey.scale && nextKey.scale
        ? [
            interpolate(currentKey.scale[0], nextKey.scale[0]),
            interpolate(currentKey.scale[1], nextKey.scale[1]),
            interpolate(currentKey.scale[2], nextKey.scale[2])
          ] as [number, number, number]
        : currentKey.scale,
      color: currentKey.color || nextKey.color
    };
  }
}));
