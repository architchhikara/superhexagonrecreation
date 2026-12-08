/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @file GameOverModal.tsx
 * @description Game over overlay displaying survival time, skill rank, personal best status,
 * and quick restart actions.
 */

import React from 'react';
import { RotateCcw } from 'lucide-react';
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
    <div className="absolute inset-0 z-50 bg-black/85 backdrop-blur-lg flex items-center justify-center p-4 animate-in fade-in zoom-in-95 duration-300">
      <div className="max-w-md w-full bg-slate-900/90 border border-slate-800 p-8 rounded-2xl text-center shadow-2xl relative overflow-hidden">
        
        {/* New high score celebration banner */}
        {isNewHighScore && (
          <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-amber-500 to-yellow-400 text-black text-[10px] font-black font-orbitron py-1 tracking-widest uppercase">
            ⭐ NEW PERSONAL BEST RECORD ⭐
          </div>
        )}

        <span className="text-xs font-semibold font-orbitron text-red-400 block mb-1 mt-2">
          COLLISION DETECTED
        </span>
        <h2 className="text-4xl font-black font-orbitron text-white mb-6">GAME OVER</h2>

        {/* Score & Rank breakdown box */}
        <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 mb-6">
          <span className="text-xs text-slate-500 block mb-1">SURVIVED FOR</span>
          <span className="text-4xl font-black font-orbitron text-cyan-400 mb-2 block">
            {formatTime(lastScoreTime)}
          </span>
          <div className="inline-block px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-[11px] font-bold font-orbitron">
            RANK: {currentRank}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button 
            onClick={onRestart}
            className="w-full py-4 bg-cyan-400 hover:bg-cyan-300 text-black font-black font-orbitron text-xs tracking-wider rounded-xl transition-all shadow-lg shadow-cyan-400/20 flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-4 h-4" /> PLAY AGAIN
          </button>
          <button 
            onClick={() => setGameState('DIFFICULTY_SELECT')}
            className="w-full py-4 bg-slate-800 hover:bg-slate-700 text-slate-200 font-orbitron text-xs tracking-wider rounded-xl transition-all"
          >
            SELECT LEVEL
          </button>
          <button 
            onClick={() => setGameState('TITLE')}
            className="w-full py-4 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white font-orbitron text-xs tracking-wider rounded-xl transition-all border border-slate-800"
          >
            MAIN MENU
          </button>
        </div>
      </div>
    </div>
  );
}
