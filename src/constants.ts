/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @file constants.ts
 * @description Static game configurations, Studio Ghibli-inspired level color schemes, and achievements.
 */

import { LevelConfig, Achievement } from './types';

export const LEVELS: LevelConfig[] = [
  {
    id: 'hexagon',
    name: 'FOREST GLADE',
    subtitle: 'LEVEL 1 — THE WHISPERING WOODS',
    sides: 6,
    rotationSpeed: 0.014,
    speedMultiplier: 0.9,
    colorScheme: {
      name: 'Forest Moss',
      bg1: '#1b3026',
      bg2: '#28483b',
      walls: ['#8fbc8f', '#20b2aa', '#3cb371', '#66cdaa', '#48d1cc', '#556b2f'],
      player: '#fffaed',
      center: '#12221b'
    }
  },
  {
    id: 'hexagoner',
    name: 'SKY CASTLE',
    subtitle: 'LEVEL 2 — BREEZY CLOUDS',
    sides: 6,
    rotationSpeed: 0.020,
    speedMultiplier: 1.15,
    colorScheme: {
      name: 'Azure Sky',
      bg1: '#1e3845',
      bg2: '#2c5267',
      walls: ['#7ec8e3', '#b1f8f2', '#64b6ac', '#52b788', '#90e0ef', '#00b4d8'],
      player: '#fffaed',
      center: '#13242e'
    },
    unlockRequirement: 25
  },
  {
    id: 'hexagonest',
    name: 'SPIRIT VALLEY',
    subtitle: 'LEVEL 3 — TWILIGHT LANTERNS',
    sides: 6,
    rotationSpeed: 0.027,
    speedMultiplier: 1.35,
    colorScheme: {
      name: 'Twilight Lavender',
      bg1: '#2e2137',
      bg2: '#453253',
      walls: ['#e0aaff', '#c77dff', '#9d4edd', '#b5179e', '#f72585', '#7209b7'],
      player: '#fffaed',
      center: '#1d1424'
    },
    unlockRequirement: 40
  },
  {
    id: 'hyper',
    name: 'SUNNY MEADOW',
    subtitle: 'LEVEL 4 — GOLDEN SUNFLOWERS',
    sides: 8,
    rotationSpeed: 0.024,
    speedMultiplier: 1.55,
    colorScheme: {
      name: 'Sunny Meadow',
      bg1: '#36301d',
      bg2: '#52492a',
      walls: ['#ffd166', '#ffb703', '#fb8500', '#f4a261', '#e76f51', '#2a9d8f', '#e9c46a', '#f39233'],
      player: '#fffaed',
      center: '#221e12'
    },
    unlockRequirement: 50
  }
];

export const INITIAL_ACHIEVEMENTS: Achievement[] = [
  { id: 'survive_10', title: 'Forest Wanderer', description: 'Survive for 10 seconds in any realm', icon: 'Zap', unlocked: false },
  { id: 'survive_30', title: 'Sky Glider', description: 'Survive for 30 seconds in Forest Glade', icon: 'Award', unlocked: false },
  { id: 'survive_60', title: 'Spirit Guardian', description: 'Survive for 60 seconds in any realm', icon: 'Trophy', unlocked: false },
  { id: 'unlock_all', title: 'Realm Master', description: 'Unlock all 4 Ghibli-inspired difficulty tiers', icon: 'Sparkles', unlocked: false },
  { id: 'play_10_games', title: 'Curious Explorer', description: 'Play 10 total arcade runs', icon: 'Flame', unlocked: false }
];
