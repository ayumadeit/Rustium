export type MobId = 'axolotl' | 'bee' | 'fox' | 'allay' | 'slime' | 'creeper';

export interface MobProfile {
  id: MobId;
  name: string;
  biome: string;
  mood: string;
  description: string;
  quote: string;
  accentHex: string;
  reactionType: 'hearts' | 'petals' | 'notes' | 'sparkles';
  motionStyle: 'float' | 'bounce' | 'hop' | 'wander';
  defaultX: number; // % inside meadow
  speedSec: number;
}

export const MOBS: MobProfile[] = [
  {
    id: 'axolotl',
    name: 'Blossom Axolotl',
    biome: 'Lush Pond',
    mood: 'Wiggly & cheerful',
    description:
      'A pastel-pink water buddy who loves swimming beneath drifting cherry petals and blinking at glowing lanterns.',
    quote: 'Mrrp! *happy gill wiggle*',
    accentHex: 'var(--cFFA8C8)',
    reactionType: 'hearts',
    motionStyle: 'wander',
    defaultX: 16,
    speedSec: 18,
  },
  {
    id: 'bee',
    name: 'Lantern Bee',
    biome: 'Cherry Grove',
    mood: 'Buzzy & helpful',
    description:
      'A chubby golden voxel bee carrying warm lantern dust from blossom to blossom through the twilight breeze.',
    quote: 'Bzz! Found a fresh blossom!',
    accentHex: '#FFC978',
    reactionType: 'sparkles',
    motionStyle: 'float',
    defaultX: 34,
    speedSec: 14,
  },
  {
    id: 'fox',
    name: 'Twilight Fox',
    biome: 'Berry Ridge',
    mood: 'Cozy & curious',
    description:
      'A sleepy berry-tinted fox with a fluffy pearl tail tip who curls up softly until you tap its little ears.',
    quote: '*yip!* Ears perked right up!',
    accentHex: '#FF9BB8',
    reactionType: 'hearts',
    motionStyle: 'hop',
    defaultX: 52,
    speedSec: 21,
  },
  {
    id: 'allay',
    name: 'Cherry Allay',
    biome: 'Moonlit Sky',
    mood: 'Musical & dreamy',
    description:
      'A glowing pastel wisp that drifts beside the crescent moon and hums soft chimes whenever petals fall.',
    quote: '♪ *gentle chime melody* ♪',
    accentHex: '#D8B4FE',
    reactionType: 'notes',
    motionStyle: 'float',
    defaultX: 70,
    speedSec: 16,
  },
  {
    id: 'slime',
    name: 'Dew Slime',
    biome: 'Moss Bank',
    mood: 'Bouncy & squishy',
    description:
      'A tiny translucent garden slime that squishes flat like jelly and springs right back into the stars.',
    quote: '*boing!* So squishy!',
    accentHex: '#9FE8C8',
    reactionType: 'sparkles',
    motionStyle: 'bounce',
    defaultX: 84,
    speedSec: 19,
  },
  {
    id: 'creeper',
    name: 'Sakura Creeper',
    biome: 'Blossom Path',
    mood: 'Shy & friendly',
    description:
      'A gentle mossy-pink creeper that prefers puffing confetti-soft cherry petals instead of making booms.',
    quote: 'Tss... *puffs pink petals!*',
    accentHex: 'var(--cF26C9C)',
    reactionType: 'petals',
    motionStyle: 'wander',
    defaultX: 25,
    speedSec: 24,
  },
];
