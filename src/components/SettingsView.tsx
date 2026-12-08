/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @file SettingsView.tsx
 * @description Settings configuration view allowing audio toggles, soundtrack selection (Courtesy, Focus, Distortion),
 * and review of desktop/mobile control guides.
 */

import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { GameState } from '../types';
import { audioManager } from '../utils/audio';

interface SettingsViewProps {
  setGameState: (state: GameState) => void;
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;
  musicEnabled: boolean;
  setMusicEnabled: (enabled: boolean) => void;
  selectedTrack: 'courtesy' | 'focus' | 'distortion';
  setSelectedTrack: (track: 'courtesy' | 'focus' | 'distortion') => void;
}

export function SettingsView({ 
  setGameState, 
  soundEnabled, 
  setSoundEnabled, 
  musicEnabled, 
  setMusicEnabled, 
  selectedTrack, 
  setSelectedTrack 
}: SettingsViewProps) {
  return (
    <div className="max-w-2xl w-full py-8 animate-in fade-in duration-300">
      <button 
        onClick={() => setGameState('TITLE')} 
        className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-cyan-400 mb-4 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Title
      </button>
      <h2 className="text-3xl font-black font-orbitron tracking-tight text-white mb-2">SOUNDTRACK & SETTINGS</h2>
      <p className="text-xs text-slate-400 mb-8 font-mono">Choose your free high-energy engaging chiptune soundtrack.</p>

      <div className="space-y-6">
        {/* Music Master Toggle */}
        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between">
          <div>
            <h4 className="text-sm font-bold font-orbitron text-white mb-1">Background Chiptune Music</h4>
            <p className="text-xs text-slate-400 font-mono">Enable or disable procedural synthwave soundtrack.</p>
          </div>
          <button 
            onClick={() => setMusicEnabled(!musicEnabled)}
            className={`px-4 py-2 rounded-xl text-xs font-bold font-orbitron transition-all ${musicEnabled ? 'bg-cyan-400 text-black shadow-lg shadow-cyan-400/20' : 'bg-slate-800 text-slate-400'}`}
          >
            {musicEnabled ? 'ENABLED' : 'DISABLED'}
          </button>
        </div>

        {/* Soundtrack Track Selector */}
        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
          <h4 className="text-sm font-bold font-orbitron text-white">Select Soundtrack Track</h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { id: 'courtesy', title: 'Courtesy', desc: 'Uplifting Arpeggios' },
              { id: 'focus', title: 'Focus', desc: 'Trance Pulse' },
              { id: 'distortion', title: 'Distortion', desc: 'Cyberpunk Beat' }
            ].map(track => (
              <button
                key={track.id}
                onClick={() => {
                  setSelectedTrack(track.id as any);
                  try {
                    localStorage.setItem('hexagon_zenith_track', track.id);
                  } catch (e) {}
                  audioManager.init();
                  audioManager.playChord([330, 440, 550], 0.2, soundEnabled);
                }}
                className={`p-4 rounded-xl border text-left transition-all ${
                  selectedTrack === track.id 
                    ? 'bg-cyan-500/10 border-cyan-400 text-white shadow-lg shadow-cyan-500/10' 
                    : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                <span className="text-xs font-bold font-orbitron text-cyan-400 block mb-1 uppercase">{track.title}</span>
                <span className="text-[11px] font-mono text-slate-500">{track.desc}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Sound FX Master Toggle */}
        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between">
          <div>
            <h4 className="text-sm font-bold font-orbitron text-white mb-1">Sound FX Synthesizer</h4>
            <p className="text-xs text-slate-400 font-mono">Play interactive audio feedback beeps and crashes.</p>
          </div>
          <button 
            onClick={() => setSoundEnabled(!soundEnabled)}
            className={`px-4 py-2 rounded-xl text-xs font-bold font-orbitron transition-all ${soundEnabled ? 'bg-cyan-400 text-black shadow-lg shadow-cyan-400/20' : 'bg-slate-800 text-slate-400'}`}
          >
            {soundEnabled ? 'ENABLED' : 'DISABLED'}
          </button>
        </div>

        {/* Controls Guide */}
        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
          <h4 className="text-sm font-bold font-orbitron text-white mb-2">Controls Guide</h4>
          <div className="grid grid-cols-2 gap-4 text-xs font-mono text-slate-400 mt-4">
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-white block font-bold mb-1">Desktop:</span>
              Hold A / D or Left / Right Arrow keys for smooth continuous rotation. Esc / P to pause.
            </div>
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-white block font-bold mb-1">Mobile / Touch:</span>
              Hold on-screen left and right touch buttons.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
