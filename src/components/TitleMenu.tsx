/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @file TitleMenu.tsx
 * @description Landing title menu component presenting game introduction,
 * start call-to-action, and summary metric cards (rounds played, best survival score, achievements).
 */

import React from 'react';
import { Play, ChevronRight, Sparkles, Music } from 'lucide-react';
import { GameState, HighScores, Achievement } from '../types';

interface TitleMenuProps {
  setGameState: (state: GameState) => void;
  totalGamesPlayed: number;
  highScores: HighScores;
  achievements: Achievement[];
  selectedTrack: string;
}

export function TitleMenu({ setGameState, totalGamesPlayed, highScores, achievements, selectedTrack }: TitleMenuProps) {
  const bestScore = Math.max(...Object.values(highScores).map(s => s.time), 0);
  const unlockedCount = achievements.filter(a => a.unlocked).length;

  return (
    <div className="max-w-3xl w-full flex flex-col items-center text-center my-auto py-12 animate-in fade-in zoom-in-95 duration-300">
      {/* Subtitle Badge */}
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold mb-6">
        <Sparkles className="w-3.5 h-3.5" />
        High-Velocity Arcade Reflex Challenge Inspired by Super Hexagon
      </div>

      {/* Main Title Heading */}
      <h1 className="text-5xl md:text-7xl font-black font-orbitron tracking-tight mb-4 bg-gradient-to-r from-white via-cyan-100 to-cyan-500 bg-clip-text text-transparent">
        HEXAGON ZENITH
      </h1>

      <p className="text-slate-400 text-base md:text-lg max-w-xl mb-10 leading-relaxed font-mono">
        Hypnotic geometry, psychedelic color flashes, driving chiptune sound tracks, and ultra-smooth rotational twitch gameplay.
      </p>

      {/* Primary Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center max-w-md">
        <button 
          onClick={() => setGameState('DIFFICULTY_SELECT')}
          className="w-full sm:w-auto px-8 py-4 bg-cyan-400 hover:bg-cyan-300 text-black font-black font-orbitron text-sm tracking-wider rounded-xl transition-all shadow-xl shadow-cyan-400/30 flex items-center justify-center gap-3 group"
        >
          <Play className="w-5 h-5 fill-black group-hover:scale-110 transition-transform" />
          START GAME
        </button>
        <button 
          onClick={() => setGameState('DIFFICULTY_SELECT')}
          className="w-full sm:w-auto px-6 py-4 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 hover:border-slate-700 font-orbitron text-xs tracking-wider rounded-xl transition-all flex items-center justify-center gap-2"
        >
          LEVELS & MODES
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-2xl mt-16 pt-8 border-t border-slate-800/80">
        <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800 text-left">
          <span className="text-xs text-slate-500 block mb-1">TOTAL ROUNDS</span>
          <span className="text-2xl font-black font-orbitron text-cyan-400">{totalGamesPlayed}</span>
        </div>
        <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800 text-left">
          <span className="text-xs text-slate-500 block mb-1">BEST SURVIVAL</span>
          <span className="text-2xl font-black font-orbitron text-amber-400">{bestScore.toFixed(1)}s</span>
        </div>
        <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800 text-left">
          <span className="text-xs text-slate-500 block mb-1">ACHIEVEMENTS</span>
          <span className="text-2xl font-black font-orbitron text-emerald-400">{unlockedCount} / {achievements.length}</span>
        </div>
        <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800 text-left cursor-pointer hover:border-slate-700 transition-colors" onClick={() => setGameState('SETTINGS')}>
          <span className="text-xs text-slate-500 block mb-1 flex items-center gap-1">
            <Music className="w-3 h-3 text-indigo-400" /> TRACK
          </span>
          <span className="text-sm font-black font-orbitron text-indigo-400 uppercase truncate block">{selectedTrack}</span>
        </div>
      </div>
    </div>
  );
}
