/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @file SettingsView.tsx
 * @description Studio Ghibli settings configuration view allowing audio toggles and synthwave soundtrack selection.
 */

import React from 'react';
import { ArrowLeft, Music } from 'lucide-react';
import { GameState } from '../types';
import { audioManager } from '../utils/audio';

interface SettingsViewProps {
  setGameState: (state: GameState) => void;
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;
  musicEnabled: boolean;
  setMusicEnabled: (enabled: boolean) => void;
  selectedTrack: 'cyberpulse' | 'neondrift' | 'hypergrid';
  setSelectedTrack: (track: 'cyberpulse' | 'neondrift' | 'hypergrid') => void;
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
        className="inline-flex items-center gap-2 text-xs font-semibold text-[#9bb0a5] hover:text-[#ffd166] mb-4 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Title
      </button>
      <h2 className="text-3xl font-black font-orbitron tracking-tight text-[#fffaed] mb-2">SYNTHWAVE & SETTINGS</h2>
      <p className="text-xs text-[#c8d6ce] mb-8 font-mono">Configure your high-energy arcade soundtrack and audio preferences.</p>

      <div className="space-y-6">
        {/* Music Master Toggle */}
        <div className="p-6 rounded-2xl bg-[#203a2e] border border-[#2d5240] flex items-center justify-between shadow-sm">
          <div>
            <h4 className="text-sm font-bold font-orbitron text-[#fffaed] mb-1 flex items-center gap-2">
              <Music className="w-4 h-4 text-[#ffd166]" /> Background Synthwave
            </h4>
            <p className="text-xs text-[#c8d6ce] font-mono">Enable or disable procedural electronic soundtrack.</p>
          </div>
          <button 
            onClick={() => {
              const next = !musicEnabled;
              setMusicEnabled(next);
              if (next) {
                audioManager.startMusic(selectedTrack, true);
              } else {
                audioManager.stopMusic();
              }
            }}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold font-orbitron transition-all ${musicEnabled ? 'bg-[#ffd166] text-[#12221b] shadow-lg shadow-[#ffd166]/20' : 'bg-[#162920] text-[#9bb0a5]'}`}
          >
            {musicEnabled ? 'ENABLED' : 'DISABLED'}
          </button>
        </div>

        {/* Soundtrack Track Selector */}
        <div className="p-6 rounded-2xl bg-[#203a2e] border border-[#2d5240] space-y-4 shadow-sm">
          <h4 className="text-sm font-bold font-orbitron text-[#fffaed]">Select Synthwave Track</h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { id: 'cyberpulse', title: '⚡ Cyberpulse', desc: 'Aggressive 180 BPM Beat' },
              { id: 'neondrift', title: '🌀 Neon Drift', desc: 'Hypnotic Synthwave Arpeggios' },
              { id: 'hypergrid', title: '🔥 Hypergrid', desc: 'High-Energy Electronic' }
            ].map(track => (
              <button
                key={track.id}
                onClick={() => {
                  setSelectedTrack(track.id as any);
                  try {
                    localStorage.setItem('hexagon_zenith_track', track.id);
                  } catch (e) {}
                  if (musicEnabled) {
                    audioManager.startMusic(track.id as any, true);
                  } else {
                    audioManager.init();
                    audioManager.playChord([330, 440, 550], 0.2, soundEnabled);
                  }
                }}
                className={`p-4 rounded-xl border text-left transition-all ${
                  selectedTrack === track.id 
                    ? 'bg-[#ffd166]/10 border-[#ffd166] text-[#fffaed] shadow-lg shadow-[#ffd166]/10' 
                    : 'bg-[#162920]/60 border-[#2d5240] text-[#c8d6ce] hover:text-[#fffaed]'
                }`}
              >
                <span className="text-xs font-bold font-orbitron text-[#ffd166] block mb-1">{track.title}</span>
                <span className="text-[11px] font-mono text-[#9bb0a5]">{track.desc}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Sound FX Master Toggle */}
        <div className="p-6 rounded-2xl bg-[#203a2e] border border-[#2d5240] flex items-center justify-between shadow-sm">
          <div>
            <h4 className="text-sm font-bold font-orbitron text-[#fffaed] mb-1">Sound FX Synthesizer</h4>
            <p className="text-xs text-[#c8d6ce] font-mono">Play interactive audio feedback beeps and explosions.</p>
          </div>
          <button 
            onClick={() => setSoundEnabled(!soundEnabled)}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold font-orbitron transition-all ${soundEnabled ? 'bg-[#ffd166] text-[#12221b] shadow-lg shadow-[#ffd166]/20' : 'bg-[#162920] text-[#9bb0a5]'}`}
          >
            {soundEnabled ? 'ENABLED' : 'DISABLED'}
          </button>
        </div>

        {/* Controls Guide */}
        <div className="p-6 rounded-2xl bg-[#203a2e] border border-[#2d5240] shadow-sm">
          <h4 className="text-sm font-bold font-orbitron text-[#fffaed] mb-2">Controls Guide</h4>
          <div className="grid grid-cols-2 gap-4 text-xs font-mono text-[#c8d6ce] mt-4">
            <div className="p-4 rounded-2xl bg-[#162920] border border-[#2d5240]">
              <span className="text-[#ffd166] block font-bold mb-1">Desktop:</span>
              Hold A / D or Left / Right Arrow keys for smooth continuous rotation. Esc / P to pause.
            </div>
            <div className="p-4 rounded-2xl bg-[#162920] border border-[#2d5240]">
              <span className="text-[#ffd166] block font-bold mb-1">Mobile / Touch:</span>
              Hold on-screen left and right touch buttons.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
