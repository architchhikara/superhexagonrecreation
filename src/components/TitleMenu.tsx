/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @file TitleMenu.tsx
 * @description Studio Ghibli-inspired warm landing menu with soft forest palettes and cozy typography.
 */

import React from 'react';
import { Play, ChevronRight, Leaf, Music } from 'lucide-react';
import { GameState, LevelConfig, HighScores, Achievement } from '../types';
import { LEVELS } from '../constants';

interface TitleMenuProps {
  setGameState: (state: GameState) => void;
  totalGamesPlayed: number;
  highScores: HighScores;
  achievements: Achievement[];
  selectedTrack: string;
  onStartLevel: (level: LevelConfig) => void;
}

export function TitleMenu({ setGameState, totalGamesPlayed, highScores, achievements, selectedTrack, onStartLevel }: TitleMenuProps) {
  const bestScore = Math.max(...Object.values(highScores).map(s => s.time), 0);
  const unlockedCount = achievements.filter(a => a.unlocked).length;

  return (
    <div className="max-w-3xl w-full flex flex-col items-center text-center my-auto py-12 animate-in fade-in zoom-in-95 duration-300">
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#28483b] border border-[#3c6452] text-[#8fbc8f] text-xs font-semibold mb-6 shadow-sm">
        <Leaf className="w-3.5 h-3.5 text-[#ffd166]" />
        Magical Ghibli-Inspired Reflex Journey
      </div>

      <h1 className="text-5xl md:text-7xl font-black font-orbitron tracking-tight mb-4 text-[#fffaed] drop-shadow-md">
        HEXAGON ZENITH
      </h1>

      <p className="text-[#c8d6ce] text-base md:text-lg max-w-xl mb-10 leading-relaxed font-mono">
        Dodge rotating polygonal walls across enchanted forest glades and breezy sky castles accompanied by driving synthwave soundtracks.
      </p>

      <div className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center max-w-md">
        {/* START ARCADE: Instantly starts the default realm (Level 1) */}
        <button 
          onClick={() => onStartLevel(LEVELS[0])}
          className="w-full sm:w-auto px-8 py-4 bg-[#ffd166] hover:bg-[#ffb703] text-[#12221b] font-black font-orbitron text-sm tracking-wider rounded-2xl transition-all shadow-xl shadow-[#ffd166]/20 flex items-center justify-center gap-3 group"
        >
          <Play className="w-5 h-5 fill-[#12221b] group-hover:scale-110 transition-transform" />
          START ARCADE
        </button>
        {/* SELECT SECTORS: Goes to realm selection screen */}
        <button 
          onClick={() => setGameState('DIFFICULTY_SELECT')}
          className="w-full sm:w-auto px-6 py-4 bg-[#203a2e] hover:bg-[#28483b] text-[#fffaed] border border-[#2d5240] font-orbitron text-xs tracking-wider rounded-2xl transition-all flex items-center justify-center gap-2 shadow-sm"
        >
          SELECT SECTORS
          <ChevronRight className="w-4 h-4 text-[#8fbc8f]" />
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-2xl mt-16 pt-8 border-t border-[#28483b]/80">
        <div className="p-4 rounded-2xl bg-[#203a2e]/70 border border-[#2d5240] text-left shadow-sm">
          <span className="text-xs text-[#9bb0a5] block mb-1">TOTAL RUNS</span>
          <span className="text-2xl font-black font-orbitron text-[#ffd166]">{totalGamesPlayed}</span>
        </div>
        <div className="p-4 rounded-2xl bg-[#203a2e]/70 border border-[#2d5240] text-left shadow-sm">
          <span className="text-xs text-[#9bb0a5] block mb-1">BEST SURVIVAL</span>
          <span className="text-2xl font-black font-orbitron text-[#8fbc8f]">{bestScore.toFixed(1)}s</span>
        </div>
        <div className="p-4 rounded-2xl bg-[#203a2e]/70 border border-[#2d5240] text-left shadow-sm">
          <span className="text-xs text-[#9bb0a5] block mb-1">HONORS</span>
          <span className="text-2xl font-black font-orbitron text-[#7ec8e3]">{unlockedCount} / {achievements.length}</span>
        </div>
        <div className="p-4 rounded-2xl bg-[#203a2e]/70 border border-[#2d5240] text-left cursor-pointer hover:border-[#8fbc8f] transition-colors shadow-sm" onClick={() => setGameState('SETTINGS')}>
          <span className="text-xs text-[#9bb0a5] block mb-1 flex items-center gap-1">
            <Music className="w-3 h-3 text-[#ffd166]" /> SYNTHWAVE
          </span>
          <span className="text-xs font-black font-orbitron text-[#ffd166] uppercase truncate block mt-0.5">{selectedTrack}</span>
        </div>
      </div>
    </div>
  );
}
