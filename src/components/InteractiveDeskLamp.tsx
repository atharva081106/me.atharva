'use client';

import React, { useState, useRef } from 'react';

interface InteractiveDeskLampProps {
  isOn: boolean;
  onToggle: () => void;
}

export default function InteractiveDeskLamp({ isOn, onToggle }: InteractiveDeskLampProps) {
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const isTogglingRef = useRef<boolean>(false);

  const playClickSound = (targetState: boolean) => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      const now = ctx.currentTime;
      // High-frequency snap
      const snap = ctx.createOscillator();
      const snapGain = ctx.createGain();
      snap.type = 'triangle';
      snap.frequency.setValueAtTime(targetState ? 2400 : 1500, now);
      snap.frequency.exponentialRampToValueAtTime(70, now + 0.025);
      snapGain.gain.setValueAtTime(0.24, now);
      snapGain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);
      snap.connect(snapGain);
      snapGain.connect(ctx.destination);
      snap.start(now);
      snap.stop(now + 0.03);

      // Low mechanical thud of vintage switch
      const thud = ctx.createOscillator();
      const thudGain = ctx.createGain();
      thud.type = 'sine';
      thud.frequency.setValueAtTime(targetState ? 200 : 120, now);
      thud.frequency.exponentialRampToValueAtTime(30, now + 0.07);
      thudGain.gain.setValueAtTime(0.32, now);
      thudGain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      thud.connect(thudGain);
      thudGain.connect(ctx.destination);
      thud.start(now);
      thud.stop(now + 0.08);
    } catch {
      // AudioContext unavailable
    }
  };

  const handleToggle = (e?: React.MouseEvent | React.KeyboardEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    // Prevent double-firing or bubbling bounce
    if (isTogglingRef.current) return;
    isTogglingRef.current = true;
    setTimeout(() => {
      isTogglingRef.current = false;
    }, 140);

    const nextState = !isOn;
    playClickSound(nextState);
    onToggle();
  };

  return (
    <>
      {/* 1. Interactive Lamp Trigger Zone (Spanning Entire Lamp Shade, Neck & Base) */}
      <div
        className={`interactive-lamp-trigger ${isOn ? 'is-on' : 'is-off'}`}
        onClick={handleToggle}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            handleToggle(e);
          }
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        role="button"
        tabIndex={0}
        aria-label={`Hawkins Desk Lamp: currently ${isOn ? 'on' : 'off'}. Click to toggle light.`}
        title={isOn ? 'Click to switch off lamp' : 'Click to turn on lamp'}
      >
        {/* Subtle breathing amber ring when lamp is OFF to invite user to turn it on */}
        {!isOn && (
          <div className="lamp-invite-pulse" onClick={handleToggle}>
            <span className="pulse-wave" />
            <span className="pulse-core" />
          </div>
        )}

        {/* Full-coverage hitbox covering the physical black lampshade, bulb, and arm */}
        <div className="lamp-switch-hitbox" onClick={handleToggle} />

        {/* Prominent Tactile Retro Switch Pill (Always visible & clickable!) */}
        <div
          className={`lamp-status-tooltip is-visible ${!isOn ? 'is-prompt' : 'is-active-switch'}`}
          onClick={handleToggle}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              handleToggle(e);
            }
          }}
          role="button"
          tabIndex={0}
          title={isOn ? 'Click to switch off lamp' : 'Click to turn on lamp'}
        >
          <div className="tooltip-header-row">
            <span className="tooltip-dot" />
            <span className="tooltip-text">
              {isOn ? 'SWITCH OFF LAMP' : '⚡ TURN ON LIGHT'}
            </span>
          </div>
          <span className="tooltip-subtext">{isOn ? 'CLICK TO DIM ROOM' : 'CLICK TO ILLUMINATE'}</span>
        </div>
      </div>

      {/* 2. Incandescent Bulb Emission Hotspot (x: 7.81%, y: 63.89%) */}
      <div
        className={`lamp-bulb-emission ${isOn ? 'is-active' : 'is-dark'}`}
        onClick={handleToggle}
        role="button"
        tabIndex={0}
        title={isOn ? 'Click to switch off lamp' : 'Click to turn on lamp'}
      >
        <div className="bulb-filament-core" />
        <div className="bulb-halo-glow" />
      </div>

      {/* 3. Volumetric Warm Light Cone Projecting Across Desk and Shelf */}
      <div className={`lamp-volumetric-beam ${isOn ? 'is-illuminated' : 'is-extinguished'}`}>
        {/* Primary Warm Desk Cone */}
        <div className="beam-cone-gradient" />
        
        {/* Desk Surface Warm Bounce Reflection */}
        <div className="desk-surface-bounce" />

        {/* Atmospheric Floating Dust Motes Dancing in the Beam */}
        <div className="beam-dust-motes">
          <span className="dust-particle dp-1" />
          <span className="dust-particle dp-2" />
          <span className="dust-particle dp-3" />
          <span className="dust-particle dp-4" />
          <span className="dust-particle dp-5" />
          <span className="dust-particle dp-6" />
          <span className="dust-particle dp-7" />
          <span className="dust-particle dp-8" />
        </div>
      </div>
    </>
  );
}
