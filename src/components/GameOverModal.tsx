/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @file GameOverModal.tsx
 * @description Studio Ghibli-themed game over modal with warm forest tones and encouraging rankings.
 */

import React from 'react';
import { RotateCcw, Leaf } from 'lucide-react';
import { GameState } from '../types';

interface GameOverModalProps {
  lastScoreTime: number;
  currentRank: string;
  isNewHighScore: boolean;
  onRestart: () => void;
  setGameState: (state: GameState) => void;
}

export function GameOverModal({ lastScoreTime, currentRank, isNewHighScore, onRestart, setGameState }: GameOverModalProps) {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = (seconds % 60).toFixed(2);
    return `${mins < 10 ? '0' : ''}${mins}:${parseFloat(secs) < 10 ? '0' : ''}${secs}`;
  };

  return (
    <div className="absolute inset-0 z-50 bg-[#12221b]/85 backdrop-blur-lg flex items-center justify-center p-4 animate-in fade-in zoom-in-95 duration-300">
      <div className="max-w-md w-full bg-[#1b3026] border border-[#2d5240] p-8 rounded-3xl text-center shadow-2xl relative overflow-hidden">
        
        {isNewHighScore && (
          <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-[#ffd166] to-[#ffb703] text-[#12221b] text-[10px] font-black font-orbitron py-1.5 tracking-widest uppercase">
            ⭐ NEW REALM RECORD ⭐
          </div>
        )}

        <div className="inline-flex items-center gap-1.5 text-xs font-semibold font-orbitron text-[#8fbc8f] mb-1 mt-2">
          <Leaf className="w-4 h-4 text-[#ffd166]" /> JOURNEY CONCLUDED
        </div>
        <h2 className="text-4xl font-black font-orbitron text-[#fffaed] mb-6">WELL WANDERED</h2>

        <div className="p-5 rounded-2xl bg-[#12221b]/80 border border-[#2d5240] mb-6 shadow-inner">
          <span className="text-xs text-[#9bb0a5] block mb-1">SURVIVED FOR</span>
          <span className="text-4xl font-black font-orbitron text-[#ffd166] mb-3 block">
            {formatTime(lastScoreTime)}
          </span>
          <div className="inline-block px-3.5 py-1.5 rounded-xl bg-[#ffd166]/10 border border-[#ffd166]/25 text-[#ffd166] text-xs font-bold font-orbitron">
            HONOR: {currentRank}
          </div>
        </div>

        <div className="space-y-3">
          <button 
            onClick={onRestart}
            className="w-full py-4 bg-[#ffd166] hover:bg-[#ffb703] text-[#12221b] font-black font-orbitron text-xs tracking-wider rounded-2xl transition-all shadow-lg shadow-[#ffd166]/25 flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-4 h-4" /> WANDER AGAIN
          </button>
          <button 
            onClick={() => setGameState('DIFFICULTY_SELECT')}
            className="w-full py-4 bg-[#203a2e] hover:bg-[#28483b] text-[#fffaed] border border-[#2d5240] font-orbitron text-xs tracking-wider rounded-2xl transition-all"
          >
            CHOOSE REALM
          </button>
          <button 
            onClick={() => setGameState('TITLE')}
            className="w-full py-4 bg-[#162920] hover:bg-[#203a2e] text-[#9bb0a5] hover:text-[#fffaed] font-orbitron text-xs tracking-wider rounded-2xl transition-all border border-[#2d5240]"
          >
            MAIN MENU
          </button>
        </div>
      </div>
    </div>
  );
}
