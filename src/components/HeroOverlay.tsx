import React from 'react';
import BatsSwarm from './BatsSwarm';

export default function HeroOverlay() {
  return (
    <div className="hero-ui-layer" id="hero-ui-layer">
      {/* Left Hero Identity Header: Perfectly aligned vertical grid */}
      <div className="hero-left-content">
        <div className="hero-intro-label">HELLO, I&apos;M</div>

        <div className="stranger-title-wrapper" aria-label="ATHARVA WANI">
          <BatsSwarm />

          <svg className="stranger-title-svg" viewBox="0 0 298 120" width="100%" height="auto" preserveAspectRatio="xMinYMid meet">
            <defs>
              <filter id="st-glow" filterUnits="userSpaceOnUse" x="-40" y="-40" width="380" height="200">
                <feGaussianBlur in="SourceGraphic" stdDeviation="0.6" result="blur1" />
                <feGaussianBlur in="SourceGraphic" stdDeviation="1.8" result="blur2" />
                <feMerge>
                  <feMergeNode in="blur2" />
                  <feMergeNode in="blur1" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            
            {/* Top Horizontal Line: spans from x=10 to x=286, elevated cleanly above ATHARVA */}
            <line x1="10" y1="6" x2="286" y2="6" stroke="#ff1515" strokeWidth="1.8" strokeLinecap="square" filter="url(#st-glow)" />

            {/* ATHARVA */}
            <text className="stranger-svg-text" filter="url(#st-glow)">
              <tspan x="14" y="60" className="st-cap-big">A</tspan>
              <tspan x="60" y="52" className="st-cap-mid">THARV</tspan>
              <tspan x="228" y="60" className="st-cap-big">A</tspan>
            </text>

            {/* Left Bottom Line */}
            <line x1="10" y1="83" x2="68" y2="83" stroke="#ff1515" strokeWidth="1.7" strokeLinecap="square" filter="url(#st-glow)" />

            {/* WANI in the middle */}
            <text x="148" y="98" textAnchor="middle" className="stranger-svg-text st-cap-wani" filter="url(#st-glow)">WANI</text>

            {/* Right Bottom Line */}
            <line x1="228" y1="83" x2="286" y2="83" stroke="#ff1515" strokeWidth="1.7" strokeLinecap="square" filter="url(#st-glow)" />
          </svg>
        </div>

        {/* Tagline Subtitle: Aligned with the title boundary */}
        <div className="hero-tagline">
          <span className="tagline-word">AI ENGINEER</span>
          <span className="tagline-dot">•</span>
          <span className="tagline-word">ML PRACTITIONER</span>
          <span className="tagline-dot">•</span>
          <span className="tagline-word">FULL-STACK BUILDER</span>
        </div>

        {/* Social Links: Verified URLs from Atharva_wani_AI.pdf */}
        <div className="hero-social-strip">
          <a href="https://github.com/atharva081106" target="_blank" rel="noopener noreferrer" className="social-btn" title="GitHub Profile" aria-label="GitHub">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
              <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
          </a>
          <a href="https://www.linkedin.com/in/atharva-wani-400594316" target="_blank" rel="noopener noreferrer" className="social-btn" title="LinkedIn Profile" aria-label="LinkedIn">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9h2.79v8.37H6.46v-8.37M7.86 6.81a1.63 1.63 0 0 0-1.63 1.63c0 .9.73 1.63 1.63 1.63.9 0 1.63-.73 1.63-1.63 0-.9-.73-1.63-1.63-1.63Z" />
            </svg>
          </a>
          <a href="/Atharva_wani_AI.pdf" target="_blank" rel="noopener noreferrer" className="social-btn" title="AI Engineer Resume (PDF)" aria-label="Resume PDF">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
          </a>
        </div>
      </div>

      {/* Right Philosophy Quote */}
      <div className="hero-right-quote">
        <div className="quote-accent-line" />
        <div className="quote-text-body">
          <p className="quote-line">Building intelligent systems</p>
          <p className="quote-line">that solve real problems.<span className="terminal-cursor">_</span></p>
        </div>
      </div>

      {/* Bottom Exploration Anchor */}
      <div className="hero-bottom-bar" id="hero-bottom-bar">
        <div className="explore-label-row">
          <span className="explore-label">SCROLL TO EXPLORE</span>
        </div>
        <div className="explore-divider-row">
          <div className="explore-line explore-line-left" />
          <div className="explore-chevron-wrap">
            <svg className="explore-chevron" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ff1515" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="7 7 12 12 17 7" />
              <polyline points="7 12 12 17 17 12" />
            </svg>
          </div>
          <div className="explore-line explore-line-right" />
        </div>
      </div>
    </div>
  );
}
