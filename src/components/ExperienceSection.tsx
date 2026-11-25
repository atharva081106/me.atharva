'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { foley } from '@/utils/foleyAudio';

export interface PinnedExperience {
  id: string;
  category: string;
  classification: string;
  role: string;
  organization: string;
  period: string;
  stampText: string;
  stampColor: 'red' | 'blue' | 'green' | 'amber';
  tiltDeg: number;
  pinOffset: number; // horizontal pin position variance in px
  summary: string;
  deliverables: string[];
  metrics: string[];
  links?: { label: string; url: string }[];
}

export const PINNED_EXPERIENCES: PinnedExperience[] = [
  {
    id: 'boatigo',
    category: 'INDUSTRY RESEARCH',
    classification: 'CONFIDENTIAL // PRODUCTION SYSTEM',
    role: 'AI Engineer Intern',
    organization: 'Boatigo Private Limited · Remote',
    period: 'Sep 2026 – Nov 2026',
    stampText: 'VERIFIED PRODUCTION',
    stampColor: 'red',
    tiltDeg: -1.2,
    pinOffset: -4,
    summary: 'Architected agentic marketing engines and low-latency travel recommendation pipelines for production deployment.',
    deliverables: [
      'Agentic Marketing Engine (StandBharat): Designed and deployed multi-agent platform automating strategy synthesis and ad generation.',
      'AI Recommendation Engine: Integrated structured LLM itinerary workflows with caching, achieving < 200 ms latency.',
      'Inference Microservices: Developed high-throughput FastAPI microservices with rigorous Pydantic schema validation.'
    ],
    metrics: [
      '< 200 ms reported response latency via prompt caching',
      'End-to-end multi-agent pipeline automation',
      'Production FastAPI schema validation'
    ],
    links: [
      { label: 'StandBharat Demo ↗', url: 'https://github.com/atharva081106' },
      { label: 'Atharva GitHub ↗', url: 'https://github.com/atharva081106' }
    ]
  },
  {
    id: 'opensource',
    category: 'OPEN SOURCE DISPATCH',
    classification: 'CORE REPOSITORY // AST AUDIT',
    role: 'Core Contributor',
    organization: 'gstack & API Dash · GitHub Open Source',
    period: '2026 – Present',
    stampText: 'MERGED PULL REQUESTS',
    stampColor: 'blue',
    tiltDeg: 0.8,
    pinOffset: 3,
    summary: 'Engineered security heuristics, test automation suites, and multimodal format normalization for developer tooling.',
    deliverables: [
      'gstack (TypeScript / Node.js): Hardened secrets-detection heuristics, normalized Gemini image formats, and optimized test-audit branch resolution across PRs #4309, #4314, #4315, #4316.',
      'API Dash (Flutter / Dart / Riverpod): Authored asynchronous unit and widget test harnesses for CellField and SearchField across PRs #1936 and #1939.'
    ],
    metrics: [
      '6 Merged/Reviewed Production PRs',
      'Cross-ecosystem tooling (TypeScript, Flutter, Python)',
      'Automated security & AST regression testing'
    ],
    links: [
      { label: 'gstack Pull Requests ↗', url: 'https://github.com/atharva081106' },
      { label: 'API Dash Pull Requests ↗', url: 'https://github.com/atharva081106' }
    ]
  },
  {
    id: 'code-club',
    category: 'CAMPUS LEADERSHIP',
    classification: 'DIVISION OF TECHNICAL WORKSHOPS',
    role: 'AI/ML Lead',
    organization: 'CoDE Club · PES Modern College of Engineering',
    period: '2026 – Present',
    stampText: 'TECHNICAL LEAD',
    stampColor: 'amber',
    tiltDeg: -0.6,
    pinOffset: 2,
    summary: 'Directing AI developer bootcamps, mentoring peers in deep learning architectures, and competing in algorithmic challenges.',
    deliverables: [
      'Technical Workshops: Conducted hands-on bootcamps on Computer Vision, Generative AI, and Agentic Workflows for 300+ students.',
      'Competitive Problem Solving: Solved 250+ data structures and algorithms challenges across LeetCode, CodeChef, and HackerRank.',
      'Hackathon Architecture: Organized university-wide hackathons and guided student developer teams through real-world deployments.'
    ],
    metrics: [
      '250+ Algorithmic Challenges Solved',
      '300+ Students Mentored in AI Workshops',
      'Technical Event Architecture & Hackathons'
    ],
    links: [
      { label: 'LeetCode Profile ↗', url: 'https://leetcode.com' },
      { label: 'GitHub Repositories ↗', url: 'https://github.com/atharva081106' }
    ]
  },
  {
    id: 'education',
    category: 'ACADEMIC FOUNDATIONS',
    classification: 'DUAL DEGREE CANDIDACY // HONORS',
    role: 'Undergraduate Scholar',
    organization: 'PES MCOE (Pune) & IIT Madras (Online)',
    period: 'Expected 2028',
    stampText: 'CGPA 8.98 / 10',
    stampColor: 'green',
    tiltDeg: 1.4,
    pinOffset: -2,
    summary: 'Pursuing simultaneous rigorous degrees in Artificial Intelligence & Machine Learning and Data Science at premier institutions.',
    deliverables: [
      'B.E. in Artificial Intelligence & Machine Learning — PES Modern College of Engineering, Pune (SPPU) · Cumulative CGPA: 8.98 / 10.',
      'B.S. in Data Science & Applications (Online) — Indian Institute of Technology Madras (IIT Madras) · Commenced Jan 2025.',
      'Core Specializations: Deep Learning, Neural Networks, Computer Vision, Natural Language Processing, Distributed Systems, Database Architecture.'
    ],
    metrics: [
      'CGPA 8.98 / 10 Academic Standing',
      'Dual Degree Enrollment (SPPU & IIT Madras)',
      'Specialized in AI/ML & Applied Data Science'
    ],
    links: [
      { label: 'IIT Madras Portal ↗', url: 'https://study.iitm.ac.in' }
    ]
  }
];

export default function ExperienceSection() {
  const [isBoardOpen, setIsBoardOpen] = useState<boolean>(false);
  const [selectedPageId, setSelectedPageId] = useState<string | null>(null);

  // Close on ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (selectedPageId) {
          setSelectedPageId(null);
        } else if (isBoardOpen) {
          foley.playLeatherSlide();
          setIsBoardOpen(false);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isBoardOpen, selectedPageId]);

  const handleOpenBoard = useCallback(() => {
    foley.playPolaroidShuffle();
    setIsBoardOpen(true);
  }, []);

  const handleCloseBoard = useCallback(() => {
    foley.playLeatherSlide();
    setIsBoardOpen(false);
    setSelectedPageId(null);
  }, []);

  const handlePageClick = useCallback((id: string) => {
    foley.playKeyClack();
    setSelectedPageId(prev => (prev === id ? null : id));
  }, []);

  return (
    <>
      <section
        id="experience-section"
        className="experience-lab-section"
        aria-label="Experience - Hawkins Operations"
      >
        <div className="experience-scene-stage">
          <div className="experience-canvas-frame">
            {/* 1. Pristine Hawkins Experience Background */}
            <Image
              src="/hawkins_experience_environment.jpg"
              alt="Hawkins Operations Room & Career Experience Archive"
              fill
              priority
              sizes="100vw"
              unoptimized
              className="experience-bg-image"
            />

            {/* 2. Atmospheric CRT Vignette & Warm Lamp Glow */}
            <div className="experience-scanline-mesh" />
            <div className="experience-vignette" />
            <div className="experience-lamp-ambient" />
          </div>

          {/* 3. Interactive Hotspot covering the vintage 'EXPERIENCE' sign on the wall (invisible clickable zone, no border/box) */}
          <button
            type="button"
            className="exp-sign-hotspot"
            onClick={handleOpenBoard}
            aria-label="Click Experience Bulletin Board to inspect pinned records"
            title="Click Experience to view pinned records"
          />

          {/* 4. Curved Arrow Indicator Pointing towards the 'EXPERIENCE' Sign */}
          <div
            className="exp-pointer-callout"
            onClick={handleOpenBoard}
            role="button"
            tabIndex={0}
            aria-label="Click here to inspect experience records"
          >
            {/* Written text: No box, purely hand-written text */}
            <span className="exp-callout-text">Click here</span>

            {/* Custom Smooth Hand-Drawn Curved Arrow SVG */}
            <svg
              className="exp-curved-arrow-svg"
              viewBox="0 0 280 140"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="xMidYMid meet"
            >
              <defs>
                <filter id="arrow-glow-filter" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur in="SourceGraphic" stdDeviation="2.5" result="glow" />
                  <feMerge>
                    <feMergeNode in="glow" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <marker
                  id="arrow-head-marker"
                  viewBox="0 0 14 14"
                  refX="11"
                  refY="7"
                  markerWidth="11"
                  markerHeight="11"
                  orient="auto-start-reverse"
                >
                  <path d="M 1 1 L 12 7 L 1 13 Z" fill="#ff2222" />
                </marker>
              </defs>

              {/* Glowing Curved Swoop Path */}
              <path
                d="M 15 115 C 90 120, 160 70, 260 25"
                stroke="#ff2222"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray="7 5"
                filter="url(#arrow-glow-filter)"
                markerEnd="url(#arrow-head-marker)"
              />
            </svg>
          </div>
        </div>
      </section>

      {/* ==========================================================================
          5. THE HAWKINS BULLETIN BOARD: AUTHENTIC PINNED PAGES MODAL
          ========================================================================== */}
      {isBoardOpen && (
        <div
          className="corkboard-modal-backdrop"
          onClick={handleCloseBoard}
          role="dialog"
          aria-modal="true"
          aria-label="Hawkins Bulletin Board - Career Experience Records"
        >
          {/* Heavy Corkboard Frame */}
          <div
            className="corkboard-frame-container"
            onClick={e => e.stopPropagation()}
          >
            {/* Top Bulletin Board Brass Header Strip */}
            <div className="corkboard-header-bar">
              <div className="corkboard-header-left">
                <span className="corkboard-rivet" />
                <span className="corkboard-plaque-title">
                  HAWKINS NATIONAL LABORATORY // RECORD BULLETIN BOARD
                </span>
                <span className="corkboard-plaque-sub">:: FIELD DOSSIER ARCHIVE</span>
              </div>
              <div className="corkboard-header-actions">
                <a
                  href="/Atharva_wani_AI.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="corkboard-resume-btn"
                  title="Download Official Atharva Wani Resume"
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  <span>OFFICIAL RESUME (PDF)</span>
                </a>
                <button
                  type="button"
                  className="corkboard-close-btn"
                  onClick={handleCloseBoard}
                  aria-label="Close Bulletin Board"
                >
                  [ × CLOSE BOARD ]
                </button>
              </div>
            </div>

            {/* The Authentic Corkboard Surface */}
            <div className="corkboard-surface-area">
              <div className="corkboard-texture-overlay" />
              <div className="corkboard-ambient-light" />

              {/* The 4 Authentically Pinned Paper Dossier Pages */}
              <div className="pinned-papers-grid">
                {PINNED_EXPERIENCES.map((exp, index) => {
                  const isSelected = selectedPageId === exp.id;
                  return (
                    <article
                      key={exp.id}
                      className={`pinned-paper-sheet ${isSelected ? 'is-focused' : ''} sheet-tilt-${index}`}
                      style={{
                        transform: isSelected
                          ? 'scale(1.04) rotate(0deg) translateY(-8px)'
                          : `rotate(${exp.tiltDeg}deg)`
                      }}
                      onClick={() => handlePageClick(exp.id)}
                      tabIndex={0}
                      role="button"
                      aria-label={`Inspect ${exp.role} at ${exp.organization}`}
                    >
                      {/* 3D Realistic Pushpin (Red head + metallic pin shadow) */}
                      <div
                        className="thumbtack-pin"
                        style={{ left: `calc(50% + ${exp.pinOffset}px)` }}
                        aria-hidden="true"
                      >
                        <span className="pin-head-bulb" />
                        <span className="pin-head-shadow" />
                      </div>

                      {/* Authentic Faded Ink Rubber Stamp */}
                      <div className={`paper-rubber-stamp stamp-${exp.stampColor}`}>
                        <div className="stamp-inner-border">
                          <span>{exp.stampText}</span>
                        </div>
                      </div>

                      {/* Paper Document Content (Typewriter/Memo aesthetic) */}
                      <div className="paper-sheet-inner">
                        {/* Memo Header */}
                        <div className="memo-header-block">
                          <div className="memo-classification">{exp.classification}</div>
                          <div className="memo-category-badge">{exp.category}</div>
                        </div>

                        {/* Title & Role */}
                        <h3 className="memo-role-title">{exp.role}</h3>
                        <div className="memo-org-name">{exp.organization}</div>
                        <div className="memo-period-date">{exp.period}</div>

                        {/* Summary */}
                        <p className="memo-summary-text">{exp.summary}</p>

                        {/* Tactical Deliverables */}
                        <div className="memo-deliverables-section">
                          <div className="memo-section-tag">// FIELD DELIVERABLES:</div>
                          <ul className="memo-bullet-points">
                            {exp.deliverables.map((item, i) => (
                              <li key={i}>{item}</li>
                            ))}
                          </ul>
                        </div>

                        {/* Key Performance Metrics */}
                        <div className="memo-metrics-strip">
                          {exp.metrics.map((m, i) => (
                            <span key={i} className="memo-metric-tag">
                              ◆ {m}
                            </span>
                          ))}
                        </div>

                        {/* Verified Links (Clickable) */}
                        {exp.links && exp.links.length > 0 && (
                          <div className="memo-footer-links">
                            {exp.links.map(link => (
                              <a
                                key={link.label}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="memo-link-pill"
                                onClick={e => e.stopPropagation()}
                              >
                                <span>{link.label}</span>
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>

            {/* Bottom Wood Sill with Instructions */}
            <div className="corkboard-footer-sill">
              <span className="corkboard-hint-text">
                TIP: CLICK ANY PINNED MEMO TO FOCUS // PRESS [ESC] TO RETURN TO HALLWAY
              </span>
              <span className="corkboard-doc-count">4 ACTIVE CASE FILES ATTACHED</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
