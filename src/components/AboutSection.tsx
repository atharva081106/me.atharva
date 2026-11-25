'use client';

import React, { useState } from 'react';

type DossierCategory = 'experience' | 'education' | 'opensource' | 'stats' | null;

export default function AboutSection() {
  const [selectedDossier, setSelectedDossier] = useState<DossierCategory>(null);

  const openDossier = (category: DossierCategory) => {
    setSelectedDossier(category);
  };

  const closeDossier = () => {
    setSelectedDossier(null);
  };

  return (
    <>
      <section id="about-section" className="about-ui-layer" aria-label="About Me">
        {/* Left Content Column */}
        <div className="about-left-col">
          {/* Eyebrow Label with extending horizontal line */}
          <div className="about-eyebrow">
            <span className="eyebrow-num">01</span>
            <span className="eyebrow-sep">/</span>
            <span className="eyebrow-text">ABOUT</span>
            <div className="eyebrow-line" />
          </div>

          {/* Cinematic ABOUT ME Headline */}
          <div className="about-title-wrapper" aria-label="ABOUT ME">
            <svg className="about-title-svg" viewBox="0 0 320 135" width="100%" preserveAspectRatio="xMinYMid meet">
              <defs>
                <filter id="about-st-glow" filterUnits="userSpaceOnUse" x="-30" y="-30" width="380" height="195">
                  <feGaussianBlur in="SourceGraphic" stdDeviation="0.6" result="blur1" />
                  <feGaussianBlur in="SourceGraphic" stdDeviation="1.8" result="blur2" />
                  <feMerge>
                    <feMergeNode in="blur2" />
                    <feMergeNode in="blur1" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              <text className="about-svg-text" filter="url(#about-st-glow)">
                <tspan x="4" y="58" className="about-title-line">ABOUT</tspan>
                <tspan x="4" y="122" className="about-title-line">ME</tspan>
              </text>
            </svg>
          </div>

          {/* Bio Paragraph with Red Accent Line */}
          <div className="about-bio-container">
            <div className="about-bio-accent" />
            <p className="about-bio-text">
              I&apos;m Atharva Wani, an AI Engineer and Full-Stack Builder pursuing dual degrees at P.E.S. MCOE and IIT Madras. I build production agentic workflows, multimodal vision systems, and low-latency API infrastructure.
            </p>
          </div>

          {/* Bottom Metrics / Stats Grid */}
          <div className="about-stats-grid">
            {/* Card 1: 15+ Projects */}
            <button
              type="button"
              className="about-stat-card"
              onClick={() => openDossier('stats')}
              title="Click to view Project & System details"
            >
              <span className="stat-number">15+</span>
              <span className="stat-label">Projects delivered</span>
            </button>

            {/* Card 2: 150+ DSA */}
            <button
              type="button"
              className="about-stat-card"
              onClick={() => openDossier('stats')}
              title="Click to view DSA & Algorithm achievements"
            >
              <span className="stat-number">150+</span>
              <span className="stat-label">DSA solved</span>
            </button>

            {/* Card 3: 8.90 CGPA */}
            <button
              type="button"
              className="about-stat-card"
              onClick={() => openDossier('education')}
              title="Click to view Academic Credentials"
            >
              <span className="stat-number">8.90</span>
              <span className="stat-label">CGPA (PES MCOE)</span>
            </button>

            {/* Card 4: 6+ Open Source PRs */}
            <button
              type="button"
              className="about-stat-card"
              onClick={() => openDossier('opensource')}
              title="Click to view Open-Source Contributions"
            >
              <span className="stat-number">6+</span>
              <span className="stat-label">Open source PRs</span>
            </button>
          </div>
        </div>

        {/* Right Content Column (Experience, Education, Open Source Pillars) */}
        <div className="about-right-col">
          {/* Pillar 1: EXPERIENCE */}
          <div
            className="about-pillar-card"
            onClick={() => openDossier('experience')}
            role="button"
            tabIndex={0}
            title="Click to inspect Work Experience dossier"
          >
            <div className="pillar-badge-box">
              <svg className="pillar-icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#ff2222" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                {/* Briefcase / Work Experience Icon */}
                <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                <line x1="12" y1="12" x2="12" y2="12.01" />
              </svg>
            </div>
            <div className="pillar-content">
              <div className="pillar-header-row">
                <h3 className="pillar-heading">Experience</h3>
                <span className="pillar-tag">AI Engineer Intern</span>
              </div>
              <p className="pillar-sub">Boatigo • Sep – Nov 2026</p>
              <p className="pillar-text">Architected StandBharat agentic marketing platform &amp; sub-200ms LLM itinerary recommendation microservices.</p>
              <span className="pillar-action-hint">Inspect dossier →</span>
            </div>
          </div>

          {/* Pillar 2: EDUCATION */}
          <div
            className="about-pillar-card"
            onClick={() => openDossier('education')}
            role="button"
            tabIndex={0}
            title="Click to inspect Education credentials"
          >
            <div className="pillar-badge-box">
              <svg className="pillar-icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#ff2222" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                {/* Graduation Cap / Education Icon */}
                <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                <path d="M6 12v5c3 3 9 3 12 0v-5" />
              </svg>
            </div>
            <div className="pillar-content">
              <div className="pillar-header-row">
                <h3 className="pillar-heading">Education</h3>
                <span className="pillar-tag">Dual Degree</span>
              </div>
              <p className="pillar-sub">P.E.S. MCOE &amp; IIT Madras</p>
              <p className="pillar-text">B.Tech in Artificial Intelligence &amp; ML (8.90 CGPA) alongside BS in Data Science &amp; Applications.</p>
              <span className="pillar-action-hint">Inspect dossier →</span>
            </div>
          </div>

          {/* Pillar 3: OPEN SOURCE */}
          <div
            className="about-pillar-card"
            onClick={() => openDossier('opensource')}
            role="button"
            tabIndex={0}
            title="Click to inspect Open Source Pull Requests"
          >
            <div className="pillar-badge-box">
              <svg className="pillar-icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#ff2222" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                {/* Git Branch / Open Source PR Icon */}
                <line x1="6" y1="3" x2="6" y2="15" />
                <circle cx="18" cy="6" r="3" />
                <circle cx="6" cy="18" r="3" />
                <path d="M18 9a9 9 0 0 1-9 9" />
              </svg>
            </div>
            <div className="pillar-content">
              <div className="pillar-header-row">
                <h3 className="pillar-heading">Open Source</h3>
                <span className="pillar-tag">6+ PRs merged</span>
              </div>
              <p className="pillar-sub">API Dash &amp; gstack</p>
              <p className="pillar-text">Contributed asynchronous widget testing, security secret heuristics, and Gemini image format pipelines.</p>
              <span className="pillar-action-hint">View contributions →</span>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Stranger Things Terminal Dossier Modal */}
      {selectedDossier && (
        <div className="dossier-overlay" onClick={closeDossier} role="dialog" aria-modal="true">
          <div className="dossier-terminal-window" onClick={(e) => e.stopPropagation()}>
            {/* Terminal Window Header Bar */}
            <div className="dossier-titlebar">
              <div className="dossier-crt-indicator">
                <span className="crt-dot" />
                <span className="dossier-sys-label">// HAWKINS TERMINAL ARCHIVE: ATHARVA_WANI_{selectedDossier.toUpperCase()}</span>
              </div>
              <button type="button" className="dossier-close-btn" onClick={closeDossier} aria-label="Close Dossier">
                [ × Esc ]
              </button>
            </div>

            {/* Terminal Window Content Body */}
            <div className="dossier-body">
              {/* Category 1: EXPERIENCE */}
              {selectedDossier === 'experience' && (
                <div className="dossier-content-block">
                  <div className="dossier-header">
                    <span className="dossier-eyebrow">PROFESSIONAL EXPERIENCE</span>
                    <h2 className="dossier-main-title">Boatigo Private Limited</h2>
                    <div className="dossier-meta-row">
                      <span className="dossier-meta-pill">AI Engineer Intern</span>
                      <span className="dossier-meta-pill">Remote • Sep 2026 – Nov 2026</span>
                    </div>
                  </div>

                  <ul className="dossier-bullet-list">
                    <li>
                      <strong className="dossier-highlight">Agentic Marketing Platform:</strong> Architected and deployed <em>StandBharat</em>, an AI-powered platform automating marketing strategy generation, advertising content synthesis, and campaign analytics.
                    </li>
                    <li>
                      <strong className="dossier-highlight">AI Travel Recommendation Engine:</strong> Integrated an AI itinerary-generation engine into Boatigo’s travel platform using structured prompt workflows and caching, delivering response latency under 200 ms.
                    </li>
                    <li>
                      <strong className="dossier-highlight">Inference Infrastructure:</strong> Developed FastAPI microservices and optimized repeated LLM requests through response caching and API performance tuning for real-time travel queries.
                    </li>
                  </ul>

                  <div className="dossier-tech-strip">
                    <span className="tech-badge">FastAPI</span>
                    <span className="tech-badge">Python</span>
                    <span className="tech-badge">Agentic Workflows</span>
                    <span className="tech-badge">LLM Caching</span>
                    <span className="tech-badge">Prompt Engineering</span>
                    <span className="tech-badge">Microservices</span>
                  </div>
                </div>
              )}

              {/* Category 2: EDUCATION */}
              {selectedDossier === 'education' && (
                <div className="dossier-content-block">
                  <div className="dossier-header">
                    <span className="dossier-eyebrow">ACADEMIC BACKGROUND</span>
                    <h2 className="dossier-main-title">Higher Education &amp; Degrees</h2>
                  </div>

                  <div className="dossier-sub-card">
                    <div className="sub-card-header">
                      <h3>P.E.S. Modern College of Engineering</h3>
                      <span className="sub-card-date">Pune, India • Expected 2028</span>
                    </div>
                    <p className="sub-card-degree">B.Tech in Artificial Intelligence &amp; Machine Learning</p>
                    <p className="sub-card-score">Academic Standing: <strong>CGPA 8.90 / 10</strong></p>
                    <p className="sub-card-desc">Core focus on advanced deep learning architectures, vision-language models, distributed systems, and computer vision.</p>
                  </div>

                  <div className="dossier-sub-card">
                    <div className="sub-card-header">
                      <h3>Indian Institute of Technology Madras (IIT Madras)</h3>
                      <span className="sub-card-date">India • In Progress</span>
                    </div>
                    <p className="sub-card-degree">BS in Data Science and Applications</p>
                    <p className="sub-card-desc">Rigorous foundation in mathematical statistics, computational data analysis, algorithmic optimization, and enterprise database systems.</p>
                  </div>

                  <div className="dossier-tech-strip">
                    <span className="tech-badge">Artificial Intelligence</span>
                    <span className="tech-badge">Machine Learning</span>
                    <span className="tech-badge">Data Science</span>
                    <span className="tech-badge">IIT Madras</span>
                    <span className="tech-badge">8.90 CGPA</span>
                  </div>
                </div>
              )}

              {/* Category 3: OPEN SOURCE */}
              {selectedDossier === 'opensource' && (
                <div className="dossier-content-block">
                  <div className="dossier-header">
                    <span className="dossier-eyebrow">COMMUNITY CONTRIBUTIONS</span>
                    <h2 className="dossier-main-title">Open-Source Pull Requests</h2>
                  </div>

                  <div className="dossier-sub-card">
                    <div className="sub-card-header">
                      <h3>API Dash</h3>
                      <span className="sub-card-date">Flutter • Dart • Riverpod</span>
                    </div>
                    <p className="sub-card-desc">Added unit and widget tests for <code>CellField</code> and <code>SearchField</code>, validating asynchronous callbacks, theme adaptability, and controller state synchronization.</p>
                    <div className="dossier-pr-links">
                      <a href="https://github.com/foss42/apidash/pull/1936" target="_blank" rel="noopener noreferrer" className="pr-chip">PR #1936 ↗</a>
                      <a href="https://github.com/foss42/apidash/pull/1939" target="_blank" rel="noopener noreferrer" className="pr-chip">PR #1939 ↗</a>
                    </div>
                  </div>

                  <div className="dossier-sub-card">
                    <div className="sub-card-header">
                      <h3>gstack</h3>
                      <span className="sub-card-date">TypeScript • Node.js • Multimodal AI</span>
                    </div>
                    <p className="sub-card-desc">Contributed improvements to secrets-detection heuristics, Gemini image format normalization, test-audit branch resolution, and documentation retrieval.</p>
                    <div className="dossier-pr-links">
                      <a href="https://github.com/garrytan/gstack/pull/4309" target="_blank" rel="noopener noreferrer" className="pr-chip">PR #4309 ↗</a>
                      <a href="https://github.com/garrytan/gstack/pull/4314" target="_blank" rel="noopener noreferrer" className="pr-chip">PR #4314 ↗</a>
                      <a href="https://github.com/garrytan/gstack/pull/4315" target="_blank" rel="noopener noreferrer" className="pr-chip">PR #4315 ↗</a>
                      <a href="https://github.com/garrytan/gstack/pull/4316" target="_blank" rel="noopener noreferrer" className="pr-chip">PR #4316 ↗</a>
                    </div>
                  </div>
                </div>
              )}

              {/* Category 4: STATS & ACHIEVEMENTS */}
              {selectedDossier === 'stats' && (
                <div className="dossier-content-block">
                  <div className="dossier-header">
                    <span className="dossier-eyebrow">METRICS &amp; ACCOMPLISHMENTS</span>
                    <h2 className="dossier-main-title">Engineering Milestones</h2>
                  </div>

                  <div className="dossier-stats-breakdown">
                    <div className="stat-milestone-box">
                      <span className="milestone-number">15+</span>
                      <h4>Shipped Systems</h4>
                      <p>Built and deployed production-grade applications including <em>SatQuery AI</em>, <em>Voice-Enabled RAG Assistant</em>, and <em>ChurnLens</em>.</p>
                    </div>
                    <div className="stat-milestone-box">
                      <span className="milestone-number">150+</span>
                      <h4>LeetCode DSA Problems</h4>
                      <p>Demonstrated problem-solving proficiency across graph theory, dynamic programming, trees, and linked data structures.</p>
                    </div>
                    <div className="stat-milestone-box">
                      <span className="milestone-number">8.90</span>
                      <h4>Academic CGPA</h4>
                      <p>Top percentile academic consistency in B.Tech Artificial Intelligence and Machine Learning curriculum at P.E.S. MCOE.</p>
                    </div>
                    <div className="stat-milestone-box">
                      <span className="milestone-number">Lead</span>
                      <h4>AI/ML Club Leadership</h4>
                      <p>AI/ML Lead at CoDE Club; led developer bootcamps, mentored junior peers, and coordinated technical system integrations.</p>
                    </div>
                  </div>

                  <div className="dossier-cert-strip">
                    <span className="cert-badge">Google AI Certification</span>
                    <span className="cert-badge">Data Science &amp; Analytics Masterclass</span>
                    <span className="cert-badge">100 Days of Code: Python Pro</span>
                  </div>
                </div>
              )}
            </div>

            {/* Terminal Window Footer */}
            <div className="dossier-footer">
              <span className="dossier-footer-note">// Press Esc or click outside to dismiss</span>
              <a href="/Atharva_wani_AI.pdf" target="_blank" rel="noopener noreferrer" className="dossier-pdf-btn">
                Download Resume (PDF) ↗
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
