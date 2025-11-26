export interface EmoteDefinition {
  id: string;
  name: string;
  description: string;
  animation: (jumpBob: number, time: number) => {
    armRotation: number;
    legRotation: number;
    bodyTilt: number;
    armHeight: number;
  };
  sound?: string;
  duration: number; // in seconds
}

export const emotes: EmoteDefinition[] = [
  {
    id: 'wave',
    name: 'Wave',
    description: 'Give a friendly wave',
    animation: (jumpBob: number, time: number) => {
      const wave = Math.sin(time * 6) * 0.5;
      return {
        armRotation: wave * 1.2,
        legRotation: 0,
        bodyTilt: 0,
        armHeight: 0.3 + Math.abs(wave) * 0.2,
      };
    },
    duration: 1.5,
  },
  {
    id: 'dance',
    name: 'Dance',
    description: 'Bust a move!',
    animation: (jumpBob: number, time: number) => {
      const bounce = Math.sin(time * 8) * 0.3;
      const sway = Math.sin(time * 4) * 0.4;
      return {
        armRotation: sway,
        legRotation: sway * 0.5,
        bodyTilt: sway * 0.3,
        armHeight: bounce * 0.5,
      };
    },
    sound: '/sounds/dance.mp3',
    duration: 2,
  },
  {
    id: 'jump_celebrate',
    name: 'Celebrate',
    description: 'Jump and celebrate!',
    animation: (jumpBob: number, time: number) => {
      const pulse = Math.sin(time * 10) * 0.2;
      return {
        armRotation: 0,
        legRotation: 0,
        bodyTilt: 0,
        armHeight: 1.5 + pulse,
      };
    },
    duration: 1.5,
  },
  {
    id: 'spin',
    name: 'Spin',
    description: 'Spin around',
    animation: (jumpBob: number, time: number) => {
      return {
        armRotation: Math.sin(time * 12) * 0.3,
        legRotation: Math.sin(time * 12) * 0.3,
        bodyTilt: Math.cos(time * 8) * 0.5,
        armHeight: 0.2,
      };
    },
    duration: 1.5,
  },
  {
    id: 'flex',
    name: 'Flex',
    description: 'Show your muscles',
    animation: (jumpBob: number, time: number) => {
      const flex = Math.sin(time * 4) * 0.5;
      return {
        armRotation: flex * 0.8,
        legRotation: 0,
        bodyTilt: 0,
        armHeight: 0.7 + Math.abs(flex) * 0.3,
      };
    },
    duration: 2,
  },
  {
    id: 'sit',
    name: 'Sit',
    description: 'Take a seat',
    animation: (jumpBob: number, time: number) => {
      return {
        armRotation: 0,
        legRotation: 0.8,
        bodyTilt: 0.3,
        armHeight: -0.5,
      };
    },
    duration: 1,
  },
  {
    id: 'laugh',
    name: 'Laugh',
    description: 'Laugh out loud',
    animation: (jumpBob: number, time: number) => {
      const bob = Math.sin(time * 12) * 0.2;
      return {
        armRotation: Math.sin(time * 8) * 0.3,
        legRotation: 0,
        bodyTilt: bob * 0.3,
        armHeight: bob,
      };
    },
    duration: 1.5,
  },
];
