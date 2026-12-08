/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @file types.ts
 * @description Central TypeScript type definitions and interfaces.
 * 
 * ==========================================
 * WHERE TO MAKE CHANGES:
 * - Add new UI screens to `GameState`.
 * - Add new properties to `LevelConfig` if you want to customize level physics.
 * ==========================================
 */

export type GameState = 'TITLE' | 'DIFFICULTY_SELECT' | 'PLAYING' | 'PAUSED' | 'GAMEOVER' | 'ACHIEVEMENTS' | 'SETTINGS';

export interface LevelConfig {
  id: string;
  name: string;
  subtitle: string;
  sides: number;             // Number of polygon sides (e.g., 6 for hexagon, 8 for octagon)
  rotationSpeed: number;     // Base rotation velocity of the arena
  speedMultiplier: number;   // Incoming wall speed modifier
  colorScheme: {
    name: string;
    bg1: string;
    bg2: string;
    walls: string[];
    player: string;
    center: string;
  };
  unlockRequirement?: number; // Seconds survived on previous tier needed to unlock
}

export interface HighScores {
  [levelId: string]: {
    time: number; // Survival time in seconds
    date: string; // Date achieved
  };
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: string;
}
