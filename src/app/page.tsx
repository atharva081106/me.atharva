import React from 'react';
import Navbar from '@/components/Navbar';
import HeroCanvas from '@/components/HeroCanvas';
import HeroOverlay from '@/components/HeroOverlay';
import AboutSection from '@/components/AboutSection';
import ProjectsSection from '@/components/ProjectsSection';
import TechStackSection from '@/components/TechStackSection';
import ExperienceSection from '@/components/ExperienceSection';
import ContactSection from '@/components/ContactSection';
import CDPlayer from '@/components/CDPlayer';
import SignalPreloader from '@/components/SignalPreloader';
import ChapterRail from '@/components/ChapterRail';

export default function Home() {
  return (
    <main className="portfolio-app">
      {/* Cinematic Signal-Lock Preloader */}
      <SignalPreloader />

      {/* Persistent Global Nav Header */}
      <Navbar />

      {/* Minimal Right-Edge Chapter Progress Rail */}
      <ChapterRail />

      {/* Edge-to-Edge Canvas Background */}
      <HeroCanvas />

      {/* Frame 1 Cinematic Stranger Things UI Overlays */}
      <HeroOverlay />

      {/* Frame 2 / End Vortex Cinematic About Me Section */}
      <AboutSection />

      {/* Frame 3 / The Archive - Cinematic Interactive Project Bookshelf */}
      <ProjectsSection />

      {/* Frame 4 / Hawkins National Laboratory Tech Stack CRT Control Room */}
      <TechStackSection />

      {/* Frame 5 / Hawkins Research Operations Bureau Experience Section */}
      <ExperienceSection />

      {/* Frame 6 / Joyce Byers Wall Contact Section */}
      <ContactSection />

      {/* 2000vh Scroll Physics Track */}
      <div id="scroll-track" className="scroll-track" />

      {/* Persistent Framer CD Player Component */}
      <CDPlayer />
    </main>
  );
}

