/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @file AchievementsView.tsx
 * @description Displays player survival achievements and milestone unlock status.
 */

import React from 'react';
import { ArrowLeft, Award, Shield } from 'lucide-react';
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
        className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-cyan-400 mb-4 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Title
      </button>
      <h2 className="text-3xl font-black font-orbitron tracking-tight text-white mb-2">ACHIEVEMENTS & MILESTONES</h2>
      <p className="text-xs text-slate-400 mb-8 font-mono">Unlock zenith honors by conquering survival milestones.</p>

      {/* Achievement List */}
      <div className="space-y-4">
        {achievements.map((ach) => (
          <div 
            key={ach.id}
            className={`p-5 rounded-xl border flex items-center justify-between transition-all ${
              ach.unlocked 
                ? 'bg-slate-900/90 border-emerald-500/30 shadow-lg shadow-emerald-500/5' 
                : 'bg-slate-950/40 border-slate-900 opacity-60'
            }`}
          >
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${ach.unlocked ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-400' : 'bg-slate-900 border border-slate-800 text-slate-600'}`}>
                {ach.unlocked ? <Award className="w-6 h-6" /> : <Shield className="w-6 h-6" />}
              </div>
              <div>
                <h4 className="text-base font-bold font-orbitron text-white mb-0.5">{ach.title}</h4>
                <p className="text-xs text-slate-400 font-mono">{ach.description}</p>
              </div>
            </div>

            <div>
              {ach.unlocked ? (
                <span className="text-xs font-bold text-emerald-400 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 font-mono">
                  UNLOCKED
                </span>
              ) : (
                <span className="text-xs text-slate-600 font-mono">LOCKED</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
