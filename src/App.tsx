/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @file App.tsx
 * @description Main application controller for Hexagon Zenith.
 * Manages game state machine, difficulty tiers, 60fps HTML5 Canvas rendering loop,
 * step-wise wave difficulty scaling, continuous touch/keyboard controls, and UI navigation.
 */

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { GameState, LevelConfig, HighScores, Achievement } from './types';
import { INITIAL_ACHIEVEMENTS } from './constants';
import { audioManager } from './utils/audio';
import { Header } from './components/Header';
import { TitleMenu } from './components/TitleMenu';
import { LevelSelect } from './components/LevelSelect';
import { GameOverModal } from './components/GameOverModal';
import { AchievementsView } from './components/AchievementsView';
import { SettingsView } from './components/SettingsView';

export default function App() {
  const [gameState, setGameState] = useState<GameState>('TITLE');
  const [selectedLevel, setSelectedLevel] = useState<LevelConfig | null>(null);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [musicEnabled, setMusicEnabled] = useState<boolean>(true);
  const [selectedTrack, setSelectedTrack] = useState<'cyberpulse' | 'neondrift' | 'hypergrid'>('cyberpulse');
  const [highScores, setHighScores] = useState<HighScores>({});
  const [achievements, setAchievements] = useState<Achievement[]>(INITIAL_ACHIEVEMENTS);
  const [totalGamesPlayed, setTotalGamesPlayed] = useState<number>(0);
  
  const [lastScoreTime, setLastScoreTime] = useState<number>(0);
  const [isNewHighScore, setIsNewHighScore] = useState<boolean>(false);
  const [currentRank, setCurrentRank] = useState<string>('BEGINNER');

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  
  /**
   * Mutable game state stored in a ref to avoid React re-render overhead during 60fps loops.
   */
  const gameStateRef = useRef<{
    active: boolean;
    paused: boolean;
    time: number;
    startTime: number;
    level: LevelConfig | null;
    player: {
      angle: number;
      radius: number;
    };
    keys: {
      left: boolean;
      right: boolean;
    };
    touchDir: number;
    walls: Array<{
      side: number;
      distance: number;
      width: number;
      gapWidth: number;
      colorIdx: number;
    }>;
    rotation: number;
    rotationSpeed: number;
    rotationTimer: number;
    nextWallTimer: number;
    pulseTimer: number;
    pulseIntensity: number;
    screenShake: number;
    particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      color: string;
      life: number;
      maxLife: number;
    }>;
    paletteCycleTimer: number;
    currentPaletteIdx: number;
    currentPhase: number; // Step-wise wave phase (1, 2, 3, 4)
    lastMilestoneAnnounced: number;
  }>({
    active: false,
    paused: false,
    time: 0,
    startTime: 0,
    level: null,
    player: { angle: 0, radius: 85 },
    keys: { left: false, right: false },
    touchDir: 0,
    walls: [],
    rotation: 0,
    rotationSpeed: 0.018,
    rotationTimer: 0,
    nextWallTimer: 0,
    pulseTimer: 0,
    pulseIntensity: 0,
    screenShake: 0,
    particles: [],
    paletteCycleTimer: 0,
    currentPaletteIdx: 0,
    currentPhase: 1,
    lastMilestoneAnnounced: 0
  });

  // Load High Scores and Achievements on mount
  useEffect(() => {
    try {
      const savedScores = localStorage.getItem('hexagon_zenith_scores');
      if (savedScores) setHighScores(JSON.parse(savedScores));

      const savedAch = localStorage.getItem('hexagon_zenith_achievements');
      if (savedAch) {
        const parsed = JSON.parse(savedAch);
        setAchievements(prev => prev.map(a => {
          const found = parsed.find((p: any) => p.id === a.id);
          return found ? { ...a, unlocked: found.unlocked } : a;
        }));
      }

      const savedGames = localStorage.getItem('hexagon_zenith_games');
      if (savedGames) setTotalGamesPlayed(parseInt(savedGames, 10));

      const savedTrack = localStorage.getItem('hexagon_zenith_track');
      if (savedTrack && (savedTrack === 'cyberpulse' || savedTrack === 'neondrift' || savedTrack === 'hypergrid')) {
        setSelectedTrack(savedTrack);
      }
    } catch (e) {}
  }, []);

  // Music sync effect
  useEffect(() => {
    if ((gameState === 'PLAYING' || gameState === 'SETTINGS') && musicEnabled) {
      audioManager.startMusic(selectedTrack, musicEnabled, () => {
        gameStateRef.current.pulseIntensity = 1.0;
      });
    } else {
      audioManager.stopMusic();
    }
    return () => {
      audioManager.stopMusic();
    };
  }, [gameState, musicEnabled, selectedTrack]);

  const calculateRank = (time: number) => {
    if (time >= 60) return 'GODLIKE // ZENITH MASTER';
    if (time >= 45) return 'LEGENDARY // DIAMOND PILOT';
    if (time >= 30) return 'ADVANCED // HYPER VETERAN';
    if (time >= 20) return 'INTERMEDIATE // POLYGON ADEPT';
    if (time >= 10) return 'SKILLED // CADET';
    return 'BEGINNER // TRAINEE';
  };

  const checkAchievements = useCallback((survivalTime: number) => {
    setAchievements(prev => {
      const updated = prev.map(a => {
        if (a.unlocked) return a;
        let shouldUnlock = false;
        if (a.id === 'survive_10' && survivalTime >= 10) shouldUnlock = true;
        if (a.id === 'survive_30' && survivalTime >= 30) shouldUnlock = true;
        if (a.id === 'survive_60' && survivalTime >= 60) shouldUnlock = true;
        if (a.id === 'play_10_games' && totalGamesPlayed + 1 >= 10) shouldUnlock = true;
        if (shouldUnlock) {
          audioManager.playChord([440, 554.37, 659.25, 880], 0.5, soundEnabled);
          return { ...a, unlocked: true, unlockedAt: new Date().toLocaleDateString() };
        }
        return a;
      });
      try {
        localStorage.setItem('hexagon_zenith_achievements', JSON.stringify(updated));
      } catch (e) {}
      return updated;
    });
  }, [highScores, totalGamesPlayed, soundEnabled]);

  const startGame = (level: LevelConfig) => {
    audioManager.init();
    setSelectedLevel(level);
    
    const newGamesCount = totalGamesPlayed + 1;
    setTotalGamesPlayed(newGamesCount);
    try {
      localStorage.setItem('hexagon_zenith_games', newGamesCount.toString());
    } catch (e) {}

    gameStateRef.current = {
      active: true,
      paused: false,
      time: 0,
      startTime: Date.now(),
      level: level,
      player: { angle: 0, radius: 85 },
      keys: { left: false, right: false },
      touchDir: 0,
      walls: [],
      rotation: 0,
      rotationSpeed: level.rotationSpeed,
      rotationTimer: 0,
      nextWallTimer: 0.5,
      pulseTimer: 0,
      pulseIntensity: 0,
      screenShake: 0,
      particles: [],
      paletteCycleTimer: 0,
      currentPaletteIdx: 0,
      currentPhase: 1,
      lastMilestoneAnnounced: 0
    };

    setGameState('PLAYING');
    audioManager.speak("Begin.", soundEnabled);
    audioManager.playChord([261.63, 329.63, 392.00], 0.3, soundEnabled);
  };

  const handleGameOver = useCallback((finalTime: number) => {
    gameStateRef.current.active = false;
    audioManager.stopMusic();
    setLastScoreTime(finalTime);
    setCurrentRank(calculateRank(finalTime));

    if (selectedLevel) {
      const currentBest = highScores[selectedLevel.id]?.time || 0;
      if (finalTime > currentBest) {
        setIsNewHighScore(true);
        const updatedScores = {
          ...highScores,
          [selectedLevel.id]: { time: finalTime, date: new Date().toLocaleDateString() }
        };
        setHighScores(updatedScores);
        try {
          localStorage.setItem('hexagon_zenith_scores', JSON.stringify(updatedScores));
        } catch (e) {}
        audioManager.playChord([523.25, 659.25, 783.99, 1046.50], 0.6, soundEnabled);
      } else {
        setIsNewHighScore(false);
        audioManager.playChord([220, 196, 164.81, 130.81], 0.4, soundEnabled);
      }
    }

    audioManager.speak("Game Over", soundEnabled);
    checkAchievements(finalTime);
    setGameState('GAMEOVER');
  }, [highScores, selectedLevel, checkAchievements, soundEnabled]);

  // Keyboard controls listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!gameStateRef.current.active) return;
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        gameStateRef.current.keys.left = true;
      }
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        gameStateRef.current.keys.right = true;
      }
      if (e.key === 'Escape' || e.key === 'p' || e.key === 'P') {
        gameStateRef.current.paused = !gameStateRef.current.paused;
        setGameState(gameStateRef.current.paused ? 'PAUSED' : 'PLAYING');
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        gameStateRef.current.keys.left = false;
      }
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        gameStateRef.current.keys.right = false;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  /**
   * Spawns Super Hexagon wall variations based on step-wise difficulty phase (1, 2, 3, 4).
   * Phase 1: Simple single gaps & alternating gates.
   * Phase 2: Introduces spiral staircases.
   * Phase 3: Introduces double wide gates & tunnel bars.
   * Phase 4: Full intensive mix with rapid dense barriers.
   */
  const spawnWallPattern = (sides: number, phase: number) => {
    const state = gameStateRef.current;
    const level = state.level;
    if (!level) return;
    const spawnDist = Math.max(window.innerWidth, window.innerHeight) * 0.9;
    
    // Pick pattern pool based on phase
    let allowedPatternMax = 1; // Phase 1: only simple patterns
    if (phase === 2) allowedPatternMax = 2; // Phase 2: adds spirals
    else if (phase === 3) allowedPatternMax = 4; // Phase 3: adds tunnels & double gates
    else if (phase >= 4) allowedPatternMax = 4; // Phase 4: full chaos

    const patternType = Math.floor(Math.random() * (allowedPatternMax + 1));
    const baseColorIdx = Math.floor(Math.random() * level.colorScheme.walls.length);

    switch (patternType) {
      case 0: {
        const gapSize = phase >= 3 ? 1 : 2; // tighter gaps in later phases
        const randomGap = Math.floor(Math.random() * sides);
        for (let i = 0; i < sides; i++) {
          let isGap = false;
          for (let g = 0; g < gapSize; g++) {
            if (i === (randomGap + g) % sides) {
              isGap = true;
              break;
            }
          }
          if (!isGap) {
            state.walls.push({
              side: i,
              distance: spawnDist,
              width: 34,
              gapWidth: gapSize,
              colorIdx: (baseColorIdx + i) % level.colorScheme.walls.length
            });
          }
        }
        break;
      }
      case 1: {
        const isEven = Math.random() > 0.5;
        for (let w = 0; w < 2; w++) {
          for (let i = 0; i < sides; i++) {
            if ((i % 2 === 0) === isEven) {
              state.walls.push({
                side: i,
                distance: spawnDist + (w * 105),
                width: 34,
                gapWidth: 1,
                colorIdx: (baseColorIdx + w) % level.colorScheme.walls.length
              });
            }
          }
        }
        break;
      }
      case 2: {
        // Spiral staircase
        const startSide = Math.floor(Math.random() * sides);
        const count = phase >= 4 ? 4 : 3;
        const spacing = phase >= 4 ? 100 : 120;
        for (let s = 0; s < count; s++) {
          const activeSide = (startSide + s) % sides;
          for (let i = 0; i < sides; i++) {
            if (i !== activeSide && i !== (activeSide + 1) % sides) {
              state.walls.push({
                side: i,
                distance: spawnDist + (s * spacing),
                width: 34,
                gapWidth: 2,
                colorIdx: (baseColorIdx + s) % level.colorScheme.walls.length
              });
            }
          }
        }
        break;
      }
      case 3: {
        // Double wide gate
        const randomGap = Math.floor(Math.random() * sides);
        for (let w = 0; w < 2; w++) {
          for (let i = 0; i < sides; i++) {
            if (i !== randomGap && i !== (randomGap + 1) % sides) {
              state.walls.push({
                side: i,
                distance: spawnDist + (w * 95),
                width: 34,
                gapWidth: 2,
                colorIdx: (baseColorIdx + w) % level.colorScheme.walls.length
              });
            }
          }
        }
        break;
      }
      case 4: {
        // Tunnel maze bars
        const safeSide = Math.floor(Math.random() * sides);
        for (let w = 0; w < 3; w++) {
          const wallSide = (safeSide + w + 1) % sides;
          for (let i = 0; i < sides; i++) {
            if (i === wallSide) {
              state.walls.push({
                side: i,
                distance: spawnDist + (w * 85),
                width: 34,
                gapWidth: 1,
                colorIdx: (baseColorIdx + w) % level.colorScheme.walls.length
              });
            }
          }
        }
        break;
      }
    }
  };

  /**
   * Main 60fps HTML5 Canvas rendering & step-wise difficulty escalation pipeline.
   */
  useEffect(() => {
    if (gameState !== 'PLAYING') return;

    let animationFrameId: number;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const updateCanvasSize = () => {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    updateCanvasSize();
    window.addEventListener('resize', updateCanvasSize);

    const render = () => {
      const state = gameStateRef.current;
      const level = state.level;
      if (!state.active || !level) return;

      if (!state.paused) {
        // Player smooth rotation
        const moveSpeed = 0.082;
        if (state.keys.left || state.touchDir === -1) {
          state.player.angle -= moveSpeed;
        }
        if (state.keys.right || state.touchDir === 1) {
          state.player.angle += moveSpeed;
        }

        const currentTime = (Date.now() - state.startTime) / 1000;
        state.time = currentTime;

        // --- STEP-WISE DIFFICULTY ESCALATION (NOT CONTINUOUS) ---
        // Every 15 seconds, difficulty steps up to the next wave phase
        let calculatedPhase = 1;
        if (currentTime >= 45) calculatedPhase = 4;
        else if (currentTime >= 30) calculatedPhase = 3;
        else if (currentTime >= 15) calculatedPhase = 2;

        if (calculatedPhase !== state.currentPhase) {
          state.currentPhase = calculatedPhase;
          audioManager.setPhase(calculatedPhase);
          state.pulseIntensity = 1.5; // Big visual pulse on phase change
          audioManager.playChord([523.25, 659.25, 783.99], 0.4, soundEnabled);
          if (calculatedPhase === 2) audioManager.speak("Accelerating.", soundEnabled);
          else if (calculatedPhase === 3) audioManager.speak("Critical velocity.", soundEnabled);
          else if (calculatedPhase === 4) audioManager.speak("Maximum overdrive.", soundEnabled);
        }

        // Background psychedelic palette cycle every 10s
        state.paletteCycleTimer += 0.016;
        if (state.paletteCycleTimer > 10) {
          state.paletteCycleTimer = 0;
          state.currentPaletteIdx = (state.currentPaletteIdx + 1) % 3;
        }

        // Arena rotation evolution (speeds up by phase)
        state.rotationTimer += 0.016;
        if (state.rotationTimer > 4.5) {
          state.rotationTimer = 0;
          const phaseMultiplier = 1 + (state.currentPhase - 1) * 0.35;
          state.rotationSpeed = (Math.random() > 0.45 ? 1 : -1) * (level.rotationSpeed * phaseMultiplier);
        }
        state.rotation += state.rotationSpeed;

        state.pulseTimer += 0.08;
        state.pulseIntensity = Math.max(0, state.pulseIntensity - 0.05);

        // Wall spawning timer (speeds up in steps per phase)
        state.nextWallTimer -= 0.016 * level.speedMultiplier * (1 + (state.currentPhase - 1) * 0.2);
        if (state.nextWallTimer <= 0) {
          spawnWallPattern(level.sides, state.currentPhase);
          const baseSpawnInterval = 2.8 - (state.currentPhase * 0.35);
          state.nextWallTimer = Math.max(1.1, baseSpawnInterval);
        }

        const sides = level.sides;
        const angleStep = (Math.PI * 2) / sides;

        // Synchronized collision detection
        let pAngle = state.player.angle % (Math.PI * 2);
        if (pAngle < 0) pAngle += Math.PI * 2;

        let arenaRelAngle = (pAngle - state.rotation) % (Math.PI * 2);
        if (arenaRelAngle < 0) arenaRelAngle += Math.PI * 2;

        const currentSide = Math.floor(arenaRelAngle / angleStep) % sides;

        const wallSpeed = (3.8 + (state.currentPhase * 0.8)) * level.speedMultiplier;
        for (let i = state.walls.length - 1; i >= 0; i--) {
          const w = state.walls[i];
          w.distance -= wallSpeed;

          if (w.distance <= state.player.radius + 14 && w.distance >= state.player.radius - 14) {
            if (w.side === currentSide) {
              state.screenShake = 18;
              for (let p = 0; p < 35; p++) {
                const ang = Math.random() * Math.PI * 2;
                const spd = Math.random() * 9 + 2;
                state.particles.push({
                  x: window.innerWidth / 2 + Math.cos(ang) * state.player.radius,
                  y: window.innerHeight / 2 + Math.sin(ang) * state.player.radius,
                  vx: Math.cos(ang) * spd,
                  vy: Math.sin(ang) * spd,
                  color: level.colorScheme.walls[w.side % level.colorScheme.walls.length],
                  life: 1,
                  maxLife: Math.random() * 30 + 20
                });
              }
              handleGameOver(state.time);
              return;
            }
          }

          if (w.distance < 40) {
            state.walls.splice(i, 1);
          }
        }

        // Particle updates
        for (let i = state.particles.length - 1; i >= 0; i--) {
          const pt = state.particles[i];
          pt.x += pt.vx;
          pt.y += pt.vy;
          pt.life -= 1 / pt.maxLife;
          if (pt.life <= 0) {
            state.particles.splice(i, 1);
          }
        }

        if (state.screenShake > 0) {
          state.screenShake *= 0.88;
          if (state.screenShake < 0.5) state.screenShake = 0;
        }
      }

      // --- RENDER PIPELINE ---
      ctx.save();
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const shakeX = (Math.random() - 0.5) * state.screenShake;
      const shakeY = (Math.random() - 0.5) * state.screenShake;
      ctx.translate(shakeX, shakeY);

      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      const sides = level.sides;
      const angleStep = (Math.PI * 2) / sides;

      const palettes = [
        [level.colorScheme.bg1, level.colorScheme.bg2],
        ['#0a1a2f', '#102a45'],
        ['#2a0a2f', '#451045']
      ];
      const currentPal = palettes[state.currentPaletteIdx % palettes.length];

      const bgGrad = ctx.createRadialGradient(centerX, centerY, 50, centerX, centerY, Math.max(canvas.width, canvas.height));
      bgGrad.addColorStop(0, currentPal[1]);
      bgGrad.addColorStop(1, currentPal[0]);
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      if (state.pulseIntensity > 0) {
        ctx.beginPath();
        for (let i = 0; i < sides; i++) {
          const ang = i * angleStep + state.rotation;
          const r = 60 + state.pulseIntensity * 35;
          const x = centerX + Math.cos(ang) * r;
          const y = centerY + Math.sin(ang) * r;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.fillStyle = level.colorScheme.center;
        ctx.fill();
      }

      // Draw walls
      state.walls.forEach(w => {
        ctx.beginPath();
        const color = level.colorScheme.walls[w.side % level.colorScheme.walls.length];
        ctx.strokeStyle = color;
        ctx.fillStyle = color + '66';
        ctx.lineWidth = 4;

        const rOuter = w.distance;
        const rInner = w.distance - w.width;

        const startAngle = w.side * angleStep + state.rotation;
        const endAngle = (w.side + 1) * angleStep + state.rotation;

        const x1 = centerX + Math.cos(startAngle) * rOuter;
        const y1 = centerY + Math.sin(startAngle) * rOuter;
        const x2 = centerX + Math.cos(endAngle) * rOuter;
        const y2 = centerY + Math.sin(endAngle) * rOuter;
        const x3 = centerX + Math.cos(endAngle) * rInner;
        const y3 = centerY + Math.sin(endAngle) * rInner;
        const x4 = centerX + Math.cos(startAngle) * rInner;
        const y4 = centerY + Math.sin(startAngle) * rInner;

        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.lineTo(x3, y3);
        ctx.lineTo(x4, y4);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      });

      // Center arena boundary
      ctx.beginPath();
      for (let i = 0; i < sides; i++) {
        const ang = i * angleStep + state.rotation;
        const r = 75;
        const x = centerX + Math.cos(ang) * r;
        const y = centerY + Math.sin(ang) * r;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.strokeStyle = '#ffffffbb';
      ctx.lineWidth = 3.5;
      ctx.stroke();

      // Draw player cursor triangle
      const pAngle = state.player.angle;
      const pDist = state.player.radius;
      const px = centerX + Math.cos(pAngle) * pDist;
      const py = centerY + Math.sin(pAngle) * pDist;

      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(pAngle + Math.PI / 2);
      ctx.beginPath();
      ctx.moveTo(0, -11);
      ctx.lineTo(-7, 9);
      ctx.lineTo(7, 9);
      ctx.closePath();
      ctx.fillStyle = level.colorScheme.player;
      ctx.shadowColor = level.colorScheme.walls[0];
      ctx.shadowBlur = 18;
      ctx.fill();
      ctx.restore();

      // Draw explosion particles
      state.particles.forEach(pt => {
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 4, 0, Math.PI * 2);
        ctx.fillStyle = pt.color;
        ctx.globalAlpha = pt.life;
        ctx.fill();
        ctx.globalAlpha = 1.0;
      });

      ctx.restore();

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', updateCanvasSize);
    };
  }, [gameState, handleGameOver]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = (seconds % 60).toFixed(2);
    return `${mins < 10 ? '0' : ''}${mins}:${parseFloat(secs) < 10 ? '0' : ''}${secs}`;
  };

  return (
    <div className="min-h-screen bg-[#1b3026] text-[#fffaed] flex flex-col selection:bg-[#ffd166] selection:text-[#12221b]">
      <Header 
        setGameState={setGameState} 
        soundEnabled={soundEnabled} 
        setSoundEnabled={setSoundEnabled}
        onStartLevel={startGame}
      />

      <main className="flex-1 flex flex-col items-center justify-center p-4 md:p-8 relative">
        {gameState === 'TITLE' && (
          <TitleMenu 
            setGameState={setGameState}
            totalGamesPlayed={totalGamesPlayed}
            highScores={highScores}
            achievements={achievements}
            selectedTrack={selectedTrack}
            onStartLevel={startGame}
          />
        )}

        {gameState === 'DIFFICULTY_SELECT' && (
          <LevelSelect 
            setGameState={setGameState}
            highScores={highScores}
            onStartLevel={startGame}
          />
        )}

        {gameState === 'PLAYING' && selectedLevel && (
          <div className="absolute inset-0 z-40 flex flex-col justify-between overflow-hidden">
            <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

            <div className="flex items-center justify-between p-6 z-10 bg-gradient-to-b from-black/80 to-transparent pointer-events-auto">
              <div className="flex items-center gap-4">
                <div className="px-3 py-1.5 rounded-lg bg-black/60 border border-slate-800 backdrop-blur-md">
                  <span className="text-[10px] text-slate-400 block tracking-wider">LEVEL</span>
                  <span className="text-sm font-black font-orbitron text-cyan-400">{selectedLevel.name}</span>
                </div>
                <div className="px-3 py-1.5 rounded-lg bg-black/60 border border-slate-800 backdrop-blur-md">
                  <span className="text-[10px] text-slate-400 block tracking-wider">SURVIVAL TIME</span>
                  <span className="text-lg font-black font-orbitron text-white tracking-widest">{formatTime(gameStateRef.current.time)}</span>
                </div>
                <div className="px-3 py-1.5 rounded-lg bg-black/60 border border-slate-800 backdrop-blur-md hidden sm:block">
                  <span className="text-[10px] text-slate-400 block tracking-wider">WAVE PHASE</span>
                  <span className="text-lg font-black font-orbitron text-amber-400">PHASE {gameStateRef.current.currentPhase}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button 
                  onClick={() => {
                    gameStateRef.current.paused = true;
                    setGameState('PAUSED');
                  }}
                  className="px-4 py-2 rounded-lg bg-black/60 border border-slate-800 hover:border-slate-700 font-orbitron text-xs text-slate-300 hover:text-white backdrop-blur-md transition-colors"
                >
                  PAUSE
                </button>
              </div>
            </div>

            {/* Mobile Touch Controls */}
            <div className="md:hidden flex items-center justify-between p-8 z-10 pointer-events-auto mt-auto">
              <button 
                onTouchStart={() => { gameStateRef.current.touchDir = -1; }}
                onTouchEnd={() => { gameStateRef.current.touchDir = 0; }}
                onMouseDown={() => { gameStateRef.current.touchDir = -1; }}
                onMouseUp={() => { gameStateRef.current.touchDir = 0; }}
                onMouseLeave={() => { gameStateRef.current.touchDir = 0; }}
                className="w-24 h-24 rounded-full bg-cyan-500/20 border-2 border-cyan-400 flex items-center justify-center text-cyan-300 font-bold active:scale-95 transition-transform backdrop-blur-md select-none"
              >
                ◀ LEFT
              </button>
              <button 
                onTouchStart={() => { gameStateRef.current.touchDir = 1; }}
                onTouchEnd={() => { gameStateRef.current.touchDir = 0; }}
                onMouseDown={() => { gameStateRef.current.touchDir = 1; }}
                onMouseUp={() => { gameStateRef.current.touchDir = 0; }}
                onMouseLeave={() => { gameStateRef.current.touchDir = 0; }}
                className="w-24 h-24 rounded-full bg-cyan-500/20 border-2 border-cyan-400 flex items-center justify-center text-cyan-300 font-bold active:scale-95 transition-transform backdrop-blur-md select-none"
              >
                RIGHT ▶
              </button>
            </div>
          </div>
        )}

        {gameState === 'PAUSED' && (
          <div className="absolute inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
            <div className="max-w-md w-full bg-slate-900 border border-slate-800 p-8 rounded-2xl text-center shadow-2xl">
              <h2 className="text-3xl font-black font-orbitron text-white mb-2">GAME PAUSED</h2>
              <p className="text-xs text-slate-400 mb-8 font-mono">Take a breath. The vortex awaits.</p>

              <div className="space-y-3">
                <button 
                  onClick={() => {
                    gameStateRef.current.paused = false;
                    setGameState('PLAYING');
                  }}
                  className="w-full py-4 bg-cyan-400 hover:bg-cyan-300 text-black font-black font-orbitron text-xs tracking-wider rounded-xl transition-all shadow-lg shadow-cyan-400/20"
                >
                  RESUME GAME
                </button>
                <button 
                  onClick={() => selectedLevel && startGame(selectedLevel)}
                  className="w-full py-4 bg-slate-800 hover:bg-slate-700 text-slate-200 font-orbitron text-xs tracking-wider rounded-xl transition-all"
                >
                  RESTART LEVEL
                </button>
                <button 
                  onClick={() => setGameState('DIFFICULTY_SELECT')}
                  className="w-full py-4 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white font-orbitron text-xs tracking-wider rounded-xl transition-all border border-slate-800"
                >
                  QUIT TO LEVELS
                </button>
              </div>
            </div>
          </div>
        )}

        {gameState === 'GAMEOVER' && (
          <GameOverModal 
            lastScoreTime={lastScoreTime}
            currentRank={currentRank}
            isNewHighScore={isNewHighScore}
            onRestart={() => selectedLevel && startGame(selectedLevel)}
            setGameState={setGameState}
          />
        )}

        {gameState === 'ACHIEVEMENTS' && (
          <AchievementsView 
            setGameState={setGameState}
            achievements={achievements}
          />
        )}

        {gameState === 'SETTINGS' && (
          <SettingsView 
            setGameState={setGameState}
            soundEnabled={soundEnabled}
            setSoundEnabled={setSoundEnabled}
            musicEnabled={musicEnabled}
            setMusicEnabled={setMusicEnabled}
            selectedTrack={selectedTrack}
            setSelectedTrack={setSelectedTrack}
          />
        )}
      </main>

      {/* FOOTER */}
      <footer className="px-6 py-4 border-t border-slate-800/80 bg-[#090a0f] text-center text-xs text-slate-500 font-mono">
        Hexagon Zenith — High-Speed Arcade Reimagined with Clean Google Code & Design Methods
      </footer>
    </div>
  );
}
