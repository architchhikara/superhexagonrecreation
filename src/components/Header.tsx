/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @file Header.tsx
 * @description Top navigation header styled with Ghibli forest green and warm golden accents.
 */

import React from 'react';
import { Volume2, VolumeX, Trophy, Music, Sparkles } from 'lucide-react';
import { GameState, LevelConfig } from '../types';
import { LEVELS } from '../constants';

interface HeaderProps {
  setGameState: (state: GameState) => void;
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;
  onStartLevel: (level: LevelConfig) => void;
}

export function Header({ setGameState, soundEnabled, setSoundEnabled, onStartLevel }: HeaderProps) {
  return (
    <header className="flex items-center justify-between gap-8 px-6 py-4 border-b border-[#2d5240] bg-[#162920]/90 backdrop-blur-md sticky top-0 z-50 shadow-sm">
      {/* Brand Logo */}
      <div className="flex items-center gap-3 cursor-pointer group" onClick={() => setGameState('TITLE')}>
        <div className="w-10 h-10 bg-gradient-to-br from-[#8fbc8f] to-[#3cb371] rounded-2xl flex items-center justify-center shadow-md shadow-[#8fbc8f]/20 group-hover:scale-105 transition-transform">
          <Sparkles className="w-5 h-5 text-[#12221b]" />
        </div>
        <span className="text-xl font-black font-orbitron tracking-wider text-[#fffaed]">
          HEXAGON ZENITH
        </span>
      </div>

      {/* Nav Links */}
      <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#c8d6ce]">
        <button onClick={() => setGameState('DIFFICULTY_SELECT')} className="hover:text-[#ffd166] transition-colors whitespace-nowrap shrink-0">
          Realms
        </button>
        <button onClick={() => setGameState('ACHIEVEMENTS')} className="hover:text-[#ffd166] transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5">
          <Trophy className="w-4 h-4 text-[#ffd166]" />
          Honors
        </button>
        <button onClick={() => setGameState('SETTINGS')} className="hover:text-[#ffd166] transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5">
          <Music className="w-4 h-4 text-[#8fbc8f]" />
          Synthwave
        </button>
      </nav>

      {/* Actions */}
      <div className="flex items-center gap-3 shrink-0">
        <button 
          onClick={() => setSoundEnabled(!soundEnabled)} 
          className="p-2.5 rounded-xl bg-[#203a2e] border border-[#2d5240] text-[#c8d6ce] hover:text-[#fffaed] hover:border-[#8fbc8f] transition-colors shadow-sm"
          title={soundEnabled ? "Mute Sound FX" : "Unmute Sound FX"}
        >
          {soundEnabled ? <Volume2 className="w-4 h-4 text-[#8fbc8f]" /> : <VolumeX className="w-4 h-4 text-slate-500" />}
        </button>
        <button 
          onClick={() => onStartLevel(LEVELS[0])}
          className="px-5 py-2 text-xs font-bold font-orbitron tracking-wider text-[#12221b] bg-[#ffd166] rounded-xl hover:bg-[#ffb703] transition-colors shadow-lg shadow-[#ffd166]/20 whitespace-nowrap shrink-0"
        >
          START ARCADE
        </button>
      </div>
    </header>
  );
}
