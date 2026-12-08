/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @file LevelSelect.tsx
 * @description Difficulty tier selection screen allowing players to pick Hexagon, Hexagoner,
 * Hexagonest, or Hyper Hexagon based on unlock requirements and high score records.
 */

import React from 'react';
import { ArrowLeft, CheckCircle2, Play } from 'lucide-react';
import { GameState, LevelConfig, HighScores } from '../types';
import { LEVELS } from '../constants';

interface LevelSelectProps {
  setGameState: (state: GameState) => void;
  highScores: HighScores;
  onStartLevel: (level: LevelConfig) => void;
}

export function LevelSelect({ setGameState, highScores, onStartLevel }: LevelSelectProps) {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = (seconds % 60).toFixed(2);
    return `${mins < 10 ? '0' : ''}${mins}:${parseFloat(secs) < 10 ? '0' : ''}${secs}`;
  };

  return (
    <div className="max-w-4xl w-full py-8 animate-in fade-in duration-300">
      <div className="flex items-center justify-between mb-8">
        <div>
          <button 
            onClick={() => setGameState('TITLE')} 
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-cyan-400 mb-2 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Title
          </button>
          <h2 className="text-3xl font-black font-orbitron tracking-tight text-white">SELECT DIFFICULTY TIER</h2>
        </div>
      </div>

      {/* Level Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {LEVELS.map((level, idx) => {
          const best = highScores[level.id]?.time || 0;
          const isUnlocked = !level.unlockRequirement || 
            Object.values(highScores).some(s => s.time >= level.unlockRequirement!);

          return (
            <div 
              key={level.id}
              className={`relative p-6 rounded-2xl border transition-all flex flex-col justify-between ${
                isUnlocked 
                  ? 'bg-slate-900/80 border-slate-800 hover:border-cyan-500/50 hover:shadow-xl hover:shadow-cyan-500/5 cursor-pointer group' 
                  : 'bg-slate-950/40 border-slate-900 opacity-60 cursor-not-allowed'
              }`}
              onClick={() => isUnlocked && onStartLevel(level)}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold font-orbitron tracking-wider text-cyan-400 px-2.5 py-1 rounded-md bg-cyan-500/10 border border-cyan-500/20">
                    TIER {idx + 1} // {level.sides} SIDES
                  </span>
                  {isUnlocked ? (
                    <span className="text-xs text-emerald-400 flex items-center gap-1 font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5" /> UNLOCKED
                    </span>
                  ) : (
                    <span className="text-xs text-slate-500 font-mono">
                      Requires {level.unlockRequirement}s on previous tier
                    </span>
                  )}
                </div>

                <h3 className="text-2xl font-black font-orbitron text-white group-hover:text-cyan-300 transition-colors mb-1">
                  {level.name}
                </h3>
                <p className="text-xs text-slate-400 mb-6 font-mono">{level.subtitle}</p>
              </div>

              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-500 block">PERSONAL BEST</span>
                  <span className="text-lg font-black font-orbitron text-amber-400">
                    {best > 0 ? formatTime(best) : '00.00s'}
                  </span>
                </div>

                {isUnlocked && (
                  <div className="w-10 h-10 rounded-xl bg-cyan-400/10 border border-cyan-400/30 flex items-center justify-center text-cyan-400 group-hover:bg-cyan-400 group-hover:text-black transition-all">
                    <Play className="w-4 h-4 fill-current ml-0.5" />
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
