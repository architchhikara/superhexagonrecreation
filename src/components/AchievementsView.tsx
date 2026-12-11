/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @file AchievementsView.tsx
 * @description Studio Ghibli-themed honors view with cozy cards and emerald rewards.
 */

import React from 'react';
import { ArrowLeft, Award, Shield, Leaf } from 'lucide-react';
import { GameState, Achievement } from '../types';

interface AchievementsViewProps {
  setGameState: (state: GameState) => void;
  achievements: Achievement[];
}

export function AchievementsView({ setGameState, achievements }: AchievementsViewProps) {
  return (
    <div className="max-w-3xl w-full py-8 animate-in fade-in duration-300">
      <button 
        onClick={() => setGameState('TITLE')} 
        className="inline-flex items-center gap-2 text-xs font-semibold text-[#9bb0a5] hover:text-[#ffd166] mb-4 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Title
      </button>
      <h2 className="text-3xl font-black font-orbitron tracking-tight text-[#fffaed] mb-2">JOURNEY HONORS</h2>
      <p className="text-xs text-[#c8d6ce] mb-8 font-mono flex items-center gap-1.5">
        <Leaf className="w-4 h-4 text-[#ffd166]" /> Unlock forest honors by mastering your survival journeys.
      </p>

      <div className="space-y-4">
        {achievements.map((ach) => (
          <div 
            key={ach.id}
            className={`p-5 rounded-2xl border flex items-center justify-between transition-all shadow-sm ${
              ach.unlocked 
                ? 'bg-[#203a2e] border-[#3c6452] shadow-[#8fbc8f]/5' 
                : 'bg-[#162920]/40 border-[#1f382d] opacity-60'
            }`}
          >
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${ach.unlocked ? 'bg-[#ffd166]/15 border border-[#ffd166]/30 text-[#ffd166]' : 'bg-[#162920] border border-[#2d5240] text-[#557062]'}`}>
                {ach.unlocked ? <Award className="w-6 h-6" /> : <Shield className="w-6 h-6" />}
              </div>
              <div>
                <h4 className="text-base font-bold font-orbitron text-[#fffaed] mb-0.5">{ach.title}</h4>
                <p className="text-xs text-[#c8d6ce] font-mono">{ach.description}</p>
              </div>
            </div>

            <div>
              {ach.unlocked ? (
                <span className="text-xs font-bold text-[#8fbc8f] px-3.5 py-1.5 rounded-xl bg-[#8fbc8f]/10 border border-[#8fbc8f]/25 font-mono">
                  ACHIEVED
                </span>
              ) : (
                <span className="text-xs text-[#557062] font-mono">LOCKED</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
