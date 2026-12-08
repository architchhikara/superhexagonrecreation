/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @file constants.ts
 * @description Static game configurations, difficulty level tiers, and achievements.
 * 
 * ==========================================
 * WHERE TO MAKE CHANGES:
 * - To add a new difficulty level, add an entry to `LEVELS`.
 * - To add new unlockable achievements, add an entry to `INITIAL_ACHIEVEMENTS`.
 * ==========================================
 */

import { LevelConfig, Achievement } from './types';

export const LEVELS: LevelConfig[] = [
  {
    id: 'hexagon',
    name: 'HEXAGON',
    subtitle: 'LEVEL 1 — THE CLASSIC START',
    sides: 6,
    rotationSpeed: 0.014,
    speedMultiplier: 0.9,
    colorScheme: {
      name: 'Cyber Crimson',
      bg1: '#1a0505',
      bg2: '#3d0a0a',
      walls: ['#ff3333', '#ff6633', '#ff9933', '#ff3366', '#ff0055', '#ff4400'],
      player: '#ffffff',
      center: '#881111'
    }
  },
  {
    id: 'hexagoner',
    name: 'HEXAGONER',
    subtitle: 'LEVEL 2 — FASTER SPINS',
    sides: 6,
    rotationSpeed: 0.020,
    speedMultiplier: 1.15,
    colorScheme: {
      name: 'Electric Cyan',
      bg1: '#05141a',
      bg2: '#0a323d',
      walls: ['#00f0ff', '#0099ff', '#00ffaa', '#3388ff', '#00ffff', '#33ffaa'],
      player: '#ffffff',
      center: '#004466'
    },
    unlockRequirement: 25
  },
  {
    id: 'hexagonest',
    name: 'HEXAGONEST',
    subtitle: 'LEVEL 3 — INTENSE VELOCITY',
    sides: 6,
    rotationSpeed: 0.027,
    speedMultiplier: 1.35,
    colorScheme: {
      name: 'Neon Violet',
      bg1: '#14051a',
      bg2: '#330a42',
      walls: ['#d933ff', '#9933ff', '#ff33cc', '#aa00ff', '#cc33ff', '#7700ff'],
      player: '#ffffff',
      center: '#441166'
    },
    unlockRequirement: 40
  },
  {
    id: 'hyper',
    name: 'HYPER HEXAGON',
    subtitle: 'LEVEL 4 — OCTAGONAL MADNESS',
    sides: 8,
    rotationSpeed: 0.024,
    speedMultiplier: 1.55,
    colorScheme: {
      name: 'Matrix Emerald',
      bg1: '#051a0a',
      bg2: '#0a421c',
      walls: ['#00ff66', '#33ff00', '#00ffcc', '#66ff00', '#00cc66', '#33ff99', '#00ff33', '#66ff33'],
      player: '#ffffff',
      center: '#115522'
    },
    unlockRequirement: 50
  }
];

export const INITIAL_ACHIEVEMENTS: Achievement[] = [
  { id: 'survive_10', title: 'Novice Navigator', description: 'Survive for 10 seconds on any level', icon: 'Zap', unlocked: false },
  { id: 'survive_30', title: 'Polygon Pilot', description: 'Survive for 30 seconds on Hexagon', icon: 'Award', unlocked: false },
  { id: 'survive_60', title: 'Zenith Master', description: 'Survive for 60 seconds on any level', icon: 'Trophy', unlocked: false },
  { id: 'unlock_all', title: 'Dimension Breaker', description: 'Unlock all 4 difficulty tiers', icon: 'Sparkles', unlocked: false },
  { id: 'play_10_games', title: 'Relentless', description: 'Play 10 total rounds', icon: 'Flame', unlocked: false }
];
