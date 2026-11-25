'use client';

import React, { useEffect, useState } from 'react';

export default function Navbar() {
  const [activeSection, setActiveSection] = useState<'hero' | 'about' | 'projects' | 'techstack' | 'experience' | 'contact'>('hero');

  useEffect(() => {
    function handleScroll() {
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      const scrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
      const progress = scrollY / maxScroll;

      if (progress >= 0.94) {
        setActiveSection('contact');
      } else if (progress >= 0.79) {
        setActiveSection('experience');
      } else if (progress >= 0.62) {
        setActiveSection('techstack');
      } else if (progress >= 0.40) {
        setActiveSection('projects');
      } else if (progress >= 0.15) {
        setActiveSection('about');
      } else {
        setActiveSection('hero');
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const glideTo = (e: React.MouseEvent, progress: number) => {
    e.preventDefault();
    if (window.innerWidth >= 768) {
      window.dispatchEvent(new CustomEvent('hawkins:scrollTo', { detail: { progress } }));
    } else {
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      window.scrollTo({ top: maxScroll * progress, behavior: 'smooth' });
    }
  };

  const scrollToHero = (e: React.MouseEvent) => glideTo(e, 0);
  const scrollToAbout = (e: React.MouseEvent) => glideTo(e, 0.24);
  const scrollToProjects = (e: React.MouseEvent) => glideTo(e, 0.48);
  const scrollToTechStack = (e: React.MouseEvent) => glideTo(e, 0.68);
  const scrollToExperience = (e: React.MouseEvent) => glideTo(e, 0.835);
  const scrollToContact = (e: React.MouseEvent) => glideTo(e, 0.99);

  return (
    <header className="global-nav-header" id="global-nav">
      <div className="hero-nav">
        <a href="#hero" onClick={scrollToHero} className="brand-logo" aria-label="Atharva Wani">
          <svg className="brand-logo-svg" viewBox="0 0 152 36" width="138" height="32" preserveAspectRatio="xMinYMid meet">
            <defs>
              <filter id="logo-glow-nav" filterUnits="userSpaceOnUse" x="-30" y="-30" width="210" height="96">
                <feGaussianBlur in="SourceGraphic" stdDeviation="0.6" result="blur1" />
                <feGaussianBlur in="SourceGraphic" stdDeviation="1.8" result="blur2" />
                <feMerge>
                  <feMergeNode in="blur2" />
                  <feMergeNode in="blur1" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <line x1="8" y1="18" x2="48" y2="18" stroke="#ff1515" strokeWidth="1.8" strokeLinecap="square" filter="url(#logo-glow-nav)" />
            <text x="76" y="26" textAnchor="middle" className="brand-logo-text" filter="url(#logo-glow-nav)">AW</text>
            <line x1="104" y1="18" x2="144" y2="18" stroke="#ff1515" strokeWidth="1.8" strokeLinecap="square" filter="url(#logo-glow-nav)" />
          </svg>
        </a>

        <nav className="nav-menu" aria-label="Main Navigation">
          <a
            href="#about"
            id="nav-about-link"
            onClick={scrollToAbout}
            className={`nav-link ${activeSection === 'about' ? 'active' : ''}`}
          >
            <span>ABOUT</span>
            {activeSection === 'about' && <span className="nav-active-bar" />}
          </a>
          <a
            href="#projects"
            id="nav-projects-link"
            onClick={scrollToProjects}
            className={`nav-link ${activeSection === 'projects' ? 'active' : ''}`}
          >
            <span>PROJECTS</span>
            {activeSection === 'projects' && <span className="nav-active-bar" />}
          </a>
          <a
            href="#techstack"
            id="nav-techstack-link"
            onClick={scrollToTechStack}
            className={`nav-link ${activeSection === 'techstack' ? 'active' : ''}`}
          >
            <span>TECH STACK</span>
            {activeSection === 'techstack' && <span className="nav-active-bar" />}
          </a>
          <a
            href="#experience"
            id="nav-experience-link"
            onClick={scrollToExperience}
            className={`nav-link ${activeSection === 'experience' ? 'active' : ''}`}
          >
            <span>EXPERIENCE</span>
            {activeSection === 'experience' && <span className="nav-active-bar" />}
          </a>
          <a
            href="#contact"
            id="nav-contact-link"
            onClick={scrollToContact}
            className={`nav-link ${activeSection === 'contact' ? 'active' : ''}`}
          >
            <span>CONTACT</span>
            {activeSection === 'contact' && <span className="nav-active-bar" />}
          </a>
        </nav>
      </div>
    </header>
  );
}

