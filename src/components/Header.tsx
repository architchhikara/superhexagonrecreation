/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @file Header.tsx
 * @description Top navigation bar component adhering to Google 3-zone design contract.
 * Displays brand logo, navigation links, and sound/play CTA controls.
 */

import React from 'react';
import { Volume2, VolumeX, Trophy, Music, Hexagon as HexagonIcon } from 'lucide-react';
import { GameState } from '../types';

interface HeaderProps {
  setGameState: (state: GameState) => void;
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;
}

export function Header({ setGameState, soundEnabled, setSoundEnabled }: HeaderProps) {
  return (
    <header className="flex items-center justify-between gap-8 px-6 py-4 border-b border-slate-800 bg-[#090a0f]/90 backdrop-blur-md sticky top-0 z-50">
      {/* Brand Logo & Wordmark */}
      <div className="flex items-center gap-3 cursor-pointer" onClick={() => setGameState('TITLE')}>
        <div className="w-9 h-9 bg-gradient-to-br from-cyan-500 to-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-cyan-500/20">
          <HexagonIcon className="w-5 h-5 text-black stroke-[2.5]" />
        </div>
        <span className="text-xl font-black font-orbitron tracking-wider bg-gradient-to-r from-white via-cyan-200 to-cyan-400 bg-clip-text text-transparent">
          HEXAGON ZENITH
        </span>
      </div>

      {/* Navigation Links */}
      <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
        <button onClick={() => setGameState('DIFFICULTY_SELECT')} className="hover:text-cyan-400 transition-colors whitespace-nowrap shrink-0">
          Select Level
        </button>
        <button onClick={() => setGameState('ACHIEVEMENTS')} className="hover:text-cyan-400 transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5">
          <Trophy className="w-4 h-4 text-amber-400" />
          Achievements
        </button>
        <button onClick={() => setGameState('SETTINGS')} className="hover:text-cyan-400 transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5">
          <Music className="w-4 h-4 text-indigo-400" />
          Settings & Music
        </button>
      </nav>

      {/* Quick Action Controls */}
      <div className="flex items-center gap-3 shrink-0">
        <button 
          onClick={() => setSoundEnabled(!soundEnabled)} 
          className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 transition-colors"
          title={soundEnabled ? "Mute Sound FX" : "Unmute Sound FX"}
        >
          {soundEnabled ? <Volume2 className="w-4 h-4 text-cyan-400" /> : <VolumeX className="w-4 h-4 text-slate-600" />}
        </button>
        <button 
          onClick={() => setGameState('DIFFICULTY_SELECT')}
          className="px-4 py-2 text-xs font-bold font-orbitron tracking-wider text-black bg-cyan-400 rounded-lg hover:bg-cyan-300 transition-colors shadow-lg shadow-cyan-400/20 whitespace-nowrap shrink-0"
        >
          PLAY NOW
        </button>
      </div>
    </header>
  );
}
