'use client';

import React, { useEffect, useState } from 'react';

const SPORES = [
  { left: '8%', top: '18%', size: 3, dur: '4.6s', delay: '0s', op: 0.75 },
  { left: '16%', top: '74%', size: 2, dur: '5.3s', delay: '0.3s', op: 0.5 },
  { left: '24%', top: '34%', size: 4, dur: '4.1s', delay: '0.7s', op: 0.85 },
  { left: '33%', top: '82%', size: 2, dur: '5.8s', delay: '0.2s', op: 0.45 },
  { left: '42%', top: '14%', size: 3, dur: '4.8s', delay: '1.1s', op: 0.7 },
  { left: '53%', top: '78%', size: 3, dur: '5.0s', delay: '0.5s', op: 0.65 },
  { left: '64%', top: '22%', size: 4, dur: '4.4s', delay: '0.9s', op: 0.8 },
  { left: '72%', top: '66%', size: 2, dur: '5.5s', delay: '0.4s', op: 0.5 },
  { left: '83%', top: '28%', size: 3, dur: '4.3s', delay: '1.2s', op: 0.75 },
  { left: '91%', top: '70%', size: 2, dur: '4.9s', delay: '0.6s', op: 0.6 },
  { left: '12%', top: '52%', size: 2, dur: '5.2s', delay: '1.4s', op: 0.55 },
  { left: '87%', top: '46%', size: 3, dur: '4.5s', delay: '0.8s', op: 0.7 },
];

export default function SignalPreloader() {
  const [fading, setFading] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [signalReady, setSignalReady] = useState(false);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    let minElapsed = false;
    let preloadDone = false;
    let dismissed = false;

    const start = performance.now();
    const tickPct = setInterval(() => {
      const elapsed = performance.now() - start;
      setPct(prev => {
        const target = preloadDone ? 100 : Math.min(92, Math.round((elapsed / 2400) * 92));
        return Math.max(prev, target);
      });
    }, 50);

    const tryDismiss = () => {
      if (dismissed) return;
      if (minElapsed && preloadDone) {
        dismissed = true;
        setPct(100);
        setTimeout(() => {
          setFading(true);
          setTimeout(() => setHidden(true), 700);
        }, 180);
      }
    };

    const minTimer = setTimeout(() => {
      minElapsed = true;
      tryDismiss();
    }, 2150);

    const maxTimer = setTimeout(() => {
      if (dismissed) return;
      dismissed = true;
      preloadDone = true;
      setSignalReady(true);
      setPct(100);
      setTimeout(() => {
        setFading(true);
        setTimeout(() => setHidden(true), 700);
      }, 150);
    }, 3500);

    const onPreload = () => {
      preloadDone = true;
      setSignalReady(true);
      tryDismiss();
    };

    window.addEventListener('hawkins:preload', onPreload);
    return () => {
      window.removeEventListener('hawkins:preload', onPreload);
      clearInterval(tickPct);
      clearTimeout(minTimer);
      clearTimeout(maxTimer);
    };
  }, []);

  if (hidden) return null;

  return (
    <div aria-hidden="true" className={`st2-preloader ${fading ? 'is-fading' : ''}`}>
      {/* Deep Upside Down Vignette + Crimson Rift */}
      <div className="st2-rift-bloom" />
      <div className="st2-scanlines" />
      <div className="st2-vignette" />

      {/* Retro VHS / Hawkins Lab Corner Framing */}
      <div className="st2-corner st2-tl">
        <span className="st2-rec-dot" />
        <span>REC // CH-011</span>
      </div>
      <div className="st2-corner st2-tr">HAWKINS, IN · 1985</div>
      <div className="st2-corner st2-bl">UPSIDE DOWN TELEMETRY</div>
      <div className="st2-corner st2-br">{String(pct).padStart(3, '0')}%</div>

      {/* Drifting Crimson Spores */}
      {SPORES.map((s, i) => (
        <span
          key={i}
          className="st2-spore"
          style={{
            left: s.left,
            top: s.top,
            width: `${s.size}px`,
            height: `${s.size}px`,
            opacity: s.op,
            animationDuration: s.dur,
            animationDelay: s.delay,
          }}
        />
      ))}

      {/* Converging Stranger Things Title Lockup */}
      <div className="st2-stage">
        <div className="st2-eyebrow">A PORTFOLIO BY</div>
        <div className="st2-lockup">
          <div className="st2-top-bar" />
          <div className="st2-word st2-first">ATHARVA</div>
          <div className="st2-bottom-row">
            <span className="st2-side-bar st2-bar-l" />
            <span className="st2-word st2-last">WANI</span>
            <span className="st2-side-bar st2-bar-r" />
          </div>
        </div>

        {/* Oscilloscope Waveform + Crimson Progress Track */}
        <div className="st2-telemetry">
          <svg className="st2-wave" viewBox="0 0 240 24" width="220" height="22" fill="none">
            <path
              className="st2-wave-path"
              d="M0 12 L42 12 L52 4 L60 20 L68 2 L76 22 L84 9 L92 15 L100 12 L140 12 L148 5 L156 19 L164 3 L172 21 L180 10 L188 14 L196 12 L240 12"
              stroke="#ff242e"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <div className="st2-progress-track">
            <div className="st2-progress-fill" style={{ width: `${pct}%` }} />
          </div>
          <div className="st2-status">
            {signalReady ? 'SIGNAL LOCKED // ENTERING RIFT' : 'TUNING FREQUENCY // LOADING FRAMES'}
          </div>
        </div>
      </div>

      <style>{`
        .st2-preloader {
          position: fixed;
          inset: 0;
          z-index: 9999;
          background: #030305;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          opacity: 1;
          transform: scale(1);
          filter: brightness(1);
          transition:
            opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1),
            transform 0.7s cubic-bezier(0.16, 1, 0.3, 1),
            filter 0.7s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .st2-preloader.is-fading {
          opacity: 0;
          transform: scale(1.1);
          filter: brightness(1.35);
          pointer-events: none;
        }
        .st2-rift-bloom {
          position: absolute;
          width: 78vw;
          height: 52vh;
          max-width: 920px;
          background: radial-gradient(
            ellipse at center,
            rgba(229, 9, 20, 0.24) 0%,
            rgba(150, 0, 14, 0.09) 45%,
            transparent 72%
          );
          filter: blur(34px);
          animation: st2Bloom 2.6s ease-in-out infinite alternate;
          pointer-events: none;
        }
        .st2-scanlines {
          position: absolute;
          inset: 0;
          background: repeating-linear-gradient(
            to bottom,
            rgba(255, 255, 255, 0.022) 0px,
            rgba(255, 255, 255, 0.022) 1px,
            transparent 1px,
            transparent 3px
          );
          pointer-events: none;
        }
        .st2-vignette {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at center, transparent 48%, rgba(0, 0, 0, 0.85) 100%);
          pointer-events: none;
        }
        .st2-corner {
          position: absolute;
          font-family: var(--font-mono), monospace;
          font-size: 0.66rem;
          letter-spacing: 0.2em;
          color: rgba(255, 255, 255, 0.45);
          display: flex;
          align-items: center;
          gap: 8px;
          pointer-events: none;
        }
        .st2-tl { top: 24px; left: 28px; }
        .st2-tr { top: 24px; right: 28px; }
        .st2-bl { bottom: 24px; left: 28px; }
        .st2-br {
          bottom: 24px;
          right: 28px;
          color: #ff444d;
          text-shadow: 0 0 10px rgba(229, 9, 20, 0.7);
        }
        .st2-rec-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #ff242e;
          box-shadow: 0 0 8px #ff242e;
          animation: st2Blink 1s steps(2, start) infinite;
        }
        .st2-spore {
          position: absolute;
          border-radius: 50%;
          background: #ff4550;
          box-shadow: 0 0 8px rgba(229, 9, 20, 0.9);
          animation: st2Spore linear infinite;
          pointer-events: none;
        }
        .st2-stage {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 0 20px;
          z-index: 2;
        }
        .st2-eyebrow {
          font-family: var(--font-mono), monospace;
          font-size: 0.68rem;
          letter-spacing: 0.42em;
          color: rgba(255, 255, 255, 0.56);
          margin-bottom: 18px;
          animation: st2FadeUp 0.9s ease-out forwards;
        }
        .st2-lockup {
          display: flex;
          flex-direction: column;
          align-items: center;
          animation: st2Converge 1.9s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .st2-top-bar {
          width: 100%;
          height: 3px;
          background: #ff1e27;
          box-shadow: 0 0 12px #ff1e27, 0 0 28px rgba(229, 9, 20, 0.85);
          margin-bottom: 10px;
          transform-origin: center;
          animation: st2BarExpand 1.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .st2-word {
          font-family: var(--font-benguiat), Georgia, serif;
          font-weight: 700;
          line-height: 0.92;
          color: transparent;
          -webkit-text-stroke: 1.7px #ff2630;
          text-shadow:
            0 0 12px rgba(255, 30, 40, 0.9),
            0 0 32px rgba(229, 9, 20, 0.55),
            0 0 60px rgba(180, 0, 15, 0.35);
          text-transform: uppercase;
          user-select: none;
        }
        .st2-first {
          font-size: clamp(2.4rem, 6.8vw, 5.1rem);
          letter-spacing: 0.11em;
          animation: st2NeonFlicker 3s infinite;
        }
        .st2-bottom-row {
          display: flex;
          align-items: center;
          gap: 16px;
          width: 100%;
          margin-top: 6px;
        }
        .st2-side-bar {
          flex: 1;
          height: 3px;
          background: #ff1e27;
          box-shadow: 0 0 12px #ff1e27, 0 0 26px rgba(229, 9, 20, 0.85);
        }
        .st2-bar-l { transform-origin: right; animation: st2BarExpand 1.4s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .st2-bar-r { transform-origin: left; animation: st2BarExpand 1.4s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .st2-last {
          font-size: clamp(1.9rem, 5.2vw, 3.8rem);
          letter-spacing: 0.15em;
        }
        .st2-telemetry {
          margin-top: 34px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
        }
        .st2-wave {
          filter: drop-shadow(0 0 6px rgba(255, 36, 46, 0.8));
          opacity: 0.9;
        }
        .st2-wave-path {
          stroke-dasharray: 280;
          stroke-dashoffset: 280;
          animation: st2WaveDraw 1.6s ease-in-out infinite;
        }
        .st2-progress-track {
          width: 220px;
          height: 2px;
          background: rgba(255, 255, 255, 0.1);
          overflow: hidden;
          border-radius: 2px;
        }
        .st2-progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #a8000c, #ff2b35);
          box-shadow: 0 0 12px #ff242e;
          transition: width 0.12s linear;
        }
        .st2-status {
          font-family: var(--font-mono), monospace;
          font-size: 0.65rem;
          letter-spacing: 0.24em;
          color: rgba(255, 255, 255, 0.62);
          text-transform: uppercase;
        }
        @keyframes st2Converge {
          0% {
            opacity: 0;
            transform: scale(1.48);
            filter: blur(6px);
          }
          35% {
            opacity: 1;
            filter: blur(1px);
          }
          100% {
            opacity: 1;
            transform: scale(1);
            filter: blur(0px);
          }
        }
        @keyframes st2BarExpand {
          0% { transform: scaleX(0); opacity: 0; }
          100% { transform: scaleX(1); opacity: 1; }
        }
        @keyframes st2FadeUp {
          0% { opacity: 0; transform: translateY(8px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes st2Bloom {
          0% { transform: scale(0.92); opacity: 0.72; }
          100% { transform: scale(1.08); opacity: 1; }
        }
        @keyframes st2Spore {
          0% { transform: translateY(0) translateX(0); }
          50% { transform: translateY(-24px) translateX(10px); }
          100% { transform: translateY(-48px) translateX(-6px); opacity: 0.1; }
        }
        @keyframes st2WaveDraw {
          0% { stroke-dashoffset: 280; opacity: 0.4; }
          50% { stroke-dashoffset: 0; opacity: 1; }
          100% { stroke-dashoffset: -280; opacity: 0.4; }
        }
        @keyframes st2Blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.15; }
        }
        @keyframes st2NeonFlicker {
          0%, 18%, 20%, 22%, 24%, 56%, 58%, 100% { opacity: 1; }
          19%, 23%, 57% { opacity: 0.72; }
        }
      `}</style>
    </div>
  );
}
