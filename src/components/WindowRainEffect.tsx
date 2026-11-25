'use client';

import React, { useEffect, useRef } from 'react';

// Exact calibrated percentage coordinates of the 6 window glass panes
// These exclude the wooden mullions, window frame, right wall, and the lamp below.
const GLASS_PANES = [
  { x1: 0.031, y1: 0.000, x2: 0.425, y2: 0.150 }, // Top-Left
  { x1: 0.475, y1: 0.000, x2: 0.712, y2: 0.150 }, // Top-Right
  { x1: 0.031, y1: 0.173, x2: 0.425, y2: 0.464 }, // Mid-Left (Sunset sky)
  { x1: 0.475, y1: 0.173, x2: 0.712, y2: 0.464 }, // Mid-Right (Sunset sky)
  { x1: 0.031, y1: 0.505, x2: 0.425, y2: 0.627 }, // Lower-Left (Above lamp)
  { x1: 0.475, y1: 0.505, x2: 0.712, y2: 0.627 }, // Lower-Right (Above lamp)
];

interface RainStreak {
  x: number;
  y: number;
  length: number;
  speed: number;
  thickness: number;
  opacity: number;
}

export default function WindowRainEffect() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    // Initialize atmospheric rain streaks
    const STREAK_COUNT = 75;
    const streaks: RainStreak[] = [];
    for (let i = 0; i < STREAK_COUNT; i++) {
      streaks.push({
        x: Math.random() * (width || 200),
        y: Math.random() * (height || 500) - 40,
        length: 14 + Math.random() * 18,
        speed: 14 + Math.random() * 16,
        thickness: 0.6 + Math.random() * 0.4,
        opacity: 0.14 + Math.random() * 0.22,
      });
    }

    let lightningIntensity = 0;
    let nextLightningTime = performance.now() + 10000 + Math.random() * 15000;

    const render = (now: number) => {
      if (!ctx || width === 0 || height === 0) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      // Save context state before clipping
      ctx.save();

      // STRICT OCCLUSION CLIP:
      // Rain is ONLY drawn inside the 6 glass panes.
      // The wooden frame, central mullion, crossbars, wall, and lamp NEVER get rain drawn on them.
      ctx.beginPath();
      for (const pane of GLASS_PANES) {
        const px = pane.x1 * width;
        const py = pane.y1 * height;
        const pw = (pane.x2 - pane.x1) * width;
        const ph = (pane.y2 - pane.y1) * height;
        ctx.rect(px, py, pw, ph);
      }
      ctx.clip();

      // 1. Distant lightning pulse in the outside stormy sky (clipped to glass only!)
      if (now > nextLightningTime) {
        lightningIntensity = 0.25;
        nextLightningTime = now + 16000 + Math.random() * 18000;
      }

      if (lightningIntensity > 0) {
        ctx.fillStyle = `rgba(255, 90, 60, ${lightningIntensity * 0.22})`;
        ctx.fillRect(0, 0, width, height);
        lightningIntensity *= 0.90;
        if (lightningIntensity < 0.01) lightningIntensity = 0;
      }

      // 2. Falling Rain Streaks (Slanted wind: drift -0.15)
      const windDrift = -0.15;
      ctx.lineCap = 'round';

      for (let i = 0; i < STREAK_COUNT; i++) {
        const s = streaks[i];

        // Soft, authentic cool rain tint blending with outdoor dusk sky
        ctx.strokeStyle = `rgba(195, 215, 235, ${s.opacity})`;
        ctx.lineWidth = s.thickness;

        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x + windDrift * s.length, s.y + s.length);
        ctx.stroke();

        // Update position
        s.y += s.speed;
        s.x += windDrift * s.speed;

        // Reset if moved past the pane zone
        if (s.y > height * 0.65) {
          s.y = -25 - Math.random() * 20;
          s.x = Math.random() * (width * 0.85);
          s.speed = 14 + Math.random() * 16;
          s.length = 14 + Math.random() * 18;
          s.opacity = 0.14 + Math.random() * 0.22;
        }
      }

      // Restore context (unclip)
      ctx.restore();

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div className="window-rain-container" aria-hidden="true">
      <canvas ref={canvasRef} className="window-rain-canvas" />
    </div>
  );
}
