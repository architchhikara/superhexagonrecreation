/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @file LevelSelect.tsx
 * @description Studio Ghibli realm selection screen with cozy forest green cards and gold highlights.
 */

import React from 'react';
import { ArrowLeft, CheckCircle2, Play, Sparkles } from 'lucide-react';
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
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#9bb0a5] hover:text-[#ffd166] mb-2 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Title
          </button>
          <h2 className="text-3xl font-black font-orbitron tracking-tight text-[#fffaed]">CHOOSE YOUR REALM</h2>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {LEVELS.map((level, idx) => {
          const best = highScores[level.id]?.time || 0;
          const isUnlocked = !level.unlockRequirement || 
            Object.values(highScores).some(s => s.time >= level.unlockRequirement!);

          return (
            <div 
              key={level.id}
              className={`relative p-6 rounded-3xl border transition-all flex flex-col justify-between shadow-lg ${
                isUnlocked 
                  ? 'bg-[#203a2e]/90 border-[#2d5240] hover:border-[#8fbc8f] hover:shadow-[#8fbc8f]/10 cursor-pointer group' 
                  : 'bg-[#162920]/40 border-[#1f382d] opacity-60 cursor-not-allowed'
              }`}
              onClick={() => isUnlocked && onStartLevel(level)}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold font-orbitron tracking-wider text-[#ffd166] px-3 py-1 rounded-xl bg-[#ffd166]/10 border border-[#ffd166]/20">
                    REALM {idx + 1} // {level.sides} SIDES
                  </span>
                  {isUnlocked ? (
                    <span className="text-xs text-[#8fbc8f] flex items-center gap-1 font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5" /> UNLOCKED
                    </span>
                  ) : (
                    <span className="text-xs text-[#9bb0a5] font-mono">
                      Requires {level.unlockRequirement}s on previous realm
                    </span>
                  )}
                </div>

                <h3 className="text-2xl font-black font-orbitron text-[#fffaed] group-hover:text-[#ffd166] transition-colors mb-1">
                  {level.name}
                </h3>
                <p className="text-xs text-[#c8d6ce] mb-6 font-mono flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#ffd166]" /> {level.subtitle}
                </p>
              </div>

              <div className="pt-4 border-t border-[#2d5240] flex items-center justify-between">
                <div>
                  <span className="text-xs text-[#9bb0a5] block">PERSONAL BEST</span>
                  <span className="text-lg font-black font-orbitron text-[#ffd166]">
                    {best > 0 ? formatTime(best) : '00.00s'}
                  </span>
                </div>

                {isUnlocked && (
                  <div className="w-11 h-11 rounded-2xl bg-[#ffd166]/10 border border-[#ffd166]/30 flex items-center justify-center text-[#ffd166] group-hover:bg-[#ffd166] group-hover:text-[#12221b] transition-all">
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
