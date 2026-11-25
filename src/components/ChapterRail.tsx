'use client';

import React, { useEffect, useState } from 'react';

const CHAPTERS = [
  { id: 'hero', label: '01', title: 'Intro', progress: 0.0, range: [0, 0.15] },
  { id: 'about', label: '02', title: 'About', progress: 0.24, range: [0.15, 0.38] },
  { id: 'projects', label: '03', title: 'Projects', progress: 0.48, range: [0.38, 0.60] },
  { id: 'techstack', label: '04', title: 'Tech Stack', progress: 0.68, range: [0.60, 0.78] },
  { id: 'experience', label: '05', title: 'Experience', progress: 0.835, range: [0.78, 0.93] },
  { id: 'contact', label: '06', title: 'Contact', progress: 0.99, range: [0.93, 1.01] },
];

export default function ChapterRail() {
  const [progress, setProgress] = useState(0);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  useEffect(() => {
    const onProgress = (e: Event) => {
      const p = (e as CustomEvent<{ progress?: number }>).detail?.progress;
      if (typeof p === 'number') setProgress(p);
    };
    window.addEventListener('hawkins:progress', onProgress);
    return () => window.removeEventListener('hawkins:progress', onProgress);
  }, []);

  const jumpTo = (targetProgress: number) => {
    window.dispatchEvent(new CustomEvent('hawkins:scrollTo', { detail: { progress: targetProgress } }));
  };

  return (
    <aside
      className="hidden md:flex"
      aria-label="Section Progress"
      style={{
        position: 'fixed',
        right: '18px',
        top: '50%',
        transform: 'translateY(-50%)',
        zIndex: 60,
        flexDirection: 'column',
        alignItems: 'flex-end',
        gap: '12px',
        pointerEvents: 'auto',
      }}
    >
      {CHAPTERS.map(ch => {
        const active = progress >= ch.range[0] && progress < ch.range[1];
        const showLabel = hoveredId === ch.id;
        return (
          <button
            key={ch.id}
            type="button"
            onClick={() => jumpTo(ch.progress)}
            onMouseEnter={() => setHoveredId(ch.id)}
            onMouseLeave={() => setHoveredId(null)}
            aria-label={`Jump to ${ch.title}`}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              background: 'transparent',
              border: 'none',
              padding: '3px 2px',
              cursor: 'pointer',
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-mono), monospace',
                fontSize: '0.62rem',
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: active ? '#ff4d57' : 'rgba(255,255,255,0.72)',
                opacity: showLabel ? 1 : 0,
                transform: showLabel ? 'translateX(0)' : 'translateX(6px)',
                transition: 'opacity 0.2s ease, transform 0.2s ease',
                pointerEvents: 'none',
                textShadow: '0 1px 6px rgba(0,0,0,0.9)',
              }}
            >
              {ch.label} · {ch.title}
            </span>
            <span
              style={{
                width: active ? '18px' : '8px',
                height: '2px',
                borderRadius: '2px',
                background: active ? '#e50914' : 'rgba(255,255,255,0.34)',
                boxShadow: active ? '0 0 8px rgba(229,9,20,0.85)' : 'none',
                transition: 'width 0.25s ease, background 0.25s ease, box-shadow 0.25s ease',
              }}
            />
          </button>
        );
      })}
    </aside>
  );
}

