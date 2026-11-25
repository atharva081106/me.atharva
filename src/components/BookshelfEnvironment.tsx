'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import ProjectBook from './ProjectBook';
import WindowRainEffect from './WindowRainEffect';
import InteractiveDeskLamp from './InteractiveDeskLamp';
import { PROJECT_VOLUMES, ProjectVolume } from '@/data/projectsData';
import { foley } from '@/utils/foleyAudio';

interface BookshelfEnvironmentProps {
  hoveredBookId: string | null;
  selectedProject: ProjectVolume | null;
  onHoverBook: (id: string | null) => void;
  onSelectBook: (project: ProjectVolume) => void;
}

export default function BookshelfEnvironment({
  hoveredBookId,
  selectedProject,
  onHoverBook,
  onSelectBook,
}: BookshelfEnvironmentProps) {
  // 1. Lamp illumination state: default closed/dark upon arrival
  const [isLampOn, setIsLampOn] = useState<boolean>(false);

  // 2. High-performance direct DOM parallax (Zero React re-renders, 60fps buttery smooth)
  const frameRef = useRef<HTMLDivElement>(null);

  // 3. Interactive Camcorder state (tally LED + vintage recording trigger)
  const [isRecording, setIsRecording] = useState<boolean>(false);

  // 4. Interactive Polaroid Photos modal inspection state
  const [isPolaroidOpen, setIsPolaroidOpen] = useState<boolean>(false);

  useEffect(() => {
    let reqId: number;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let isRunning = false;

    const loop = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      if (frameRef.current) {
        frameRef.current.style.transform = `translate(-50%, -50%) rotateY(${currentX * 1.6}deg) rotateX(${-currentY * 1.2}deg)`;
      }
      if (Math.abs(targetX - currentX) > 0.0005 || Math.abs(targetY - currentY) > 0.0005) {
        reqId = requestAnimationFrame(loop);
      } else {
        isRunning = false;
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 2; // -1 to 1
      targetY = (e.clientY / window.innerHeight - 0.5) * 2; // -1 to 1
      if (!isRunning) {
        isRunning = true;
        reqId = requestAnimationFrame(loop);
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(reqId);
    };
  }, []);

  const handleToggleLamp = () => {
    setIsLampOn((prev) => !prev);
  };

  const handleSelectBook = (project: ProjectVolume) => {
    if (!isLampOn) setIsLampOn(true);
    onSelectBook(project);
  };

  const handleCamcorderClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    foley.playCamcorderClick();
    setIsRecording(true);
    setTimeout(() => setIsRecording(false), 4500);
  };

  const handlePolaroidClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    foley.playPolaroidShuffle();
    setIsPolaroidOpen(true);
  };

  return (
    <div className={`bookshelf-scene-stage ${isLampOn ? 'lamp-active' : 'lamp-darkened'}`}>
      {/* 3D Parallax Canvas Frame */}
      <div
        ref={frameRef}
        className="bookshelf-canvas-frame"
        style={{
          transform: 'translate(-50%, -50%) rotateY(0deg) rotateX(0deg)',
        }}
      >
        {/* 1. Authentic Bookshelf Environment with Wooden Shelf Cavity */}
        <Image
          src="/bookshelf_archive.jpg"
          alt="Hawkins Workshop Archive Bookshelf"
          fill
          priority
          sizes="100vw"
          unoptimized
          className="bookshelf-bg-image"
        />

        {/* 2. Atmospheric Rain Falling Outside the Window (Clips strictly to glass panes) */}
        <WindowRainEffect />

        {/* 3. Interactive Working Desk Lamp (Default: Closed/Off until user turns it on) */}
        <InteractiveDeskLamp isOn={isLampOn} onToggle={handleToggleLamp} />

        {/* 4. Interactive 3D Physical Books Overlay (Calibrated to Shelf with Directional Lighting) */}
        <div className="shelf-books-layer">
          {PROJECT_VOLUMES.map((volume, index) => (
            <ProjectBook
              key={volume.id}
              index={index}
              project={volume}
              isHovered={hoveredBookId === volume.id}
              isOpen={selectedProject?.id === volume.id}
              onHover={onHoverBook}
              onSelect={handleSelectBook}
            />
          ))}
        </div>

        {/* 5. Ambient Room Glow (Warm Right Lamp) */}
        <div className="lamp-light-cone lamp-cone-right" />

        {/* 6. Atmospheric Room Darkness Gradient when Desk Lamp is Closed/Off (Clickable to illuminate) */}
        <div
          className={`room-shadow-atmosphere ${!isLampOn ? 'dark-clickable' : ''}`}
          onClick={() => {
            if (!isLampOn) setIsLampOn(true);
          }}
          role="button"
          tabIndex={0}
          title={!isLampOn ? "Click anywhere to illuminate room" : undefined}
          aria-label={!isLampOn ? "Click to turn on lights" : undefined}
        />

        {/* 7. Interactive Vintage Desk Camcorder (Bottom-Left) */}
        <div
          className={`desk-camcorder-trigger ${isRecording ? 'is-recording' : ''}`}
          onClick={handleCamcorderClick}
          role="button"
          tabIndex={0}
          aria-label="Vintage RCA Camcorder: Click to trigger tape recording"
          title="RCA VHS Camcorder (Click to Record)"
        >
          <div className="camcorder-rec-tally" />
          <div className="camcorder-tooltip">
            <span className="cam-dot" />
            <span className="cam-text">{isRecording ? '● REC // 1985' : 'CAMCORDER [CLICK]'}</span>
          </div>
        </div>

        {/* 8. Interactive Desk Polaroids (Bottom-Left Desk) */}
        <div
          className="desk-polaroids-trigger"
          onClick={handlePolaroidClick}
          role="button"
          tabIndex={0}
          aria-label="Inspect vintage Hawkins polaroids"
          title="Polaroid Snapshots (Click to Inspect)"
        >
          <div className="polaroid-hover-lift" />
        </div>

        {/* 9. Film Grain & Cinematic Vignette */}
        <div className="archive-film-grain" />
        <div className="archive-cinematic-vignette" />
      </div>

      {/* 10. Polaroid Inspection Lightbox Modal */}
      {isPolaroidOpen && (
        <div
          className="polaroid-modal-backdrop"
          onClick={() => setIsPolaroidOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div className="polaroid-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="polaroid-image-wrap">
              <Image
                src="/bookshelf_archive.jpg"
                alt="Hawkins Workshop Snapshot"
                width={380}
                height={260}
                className="polaroid-img"
              />
            </div>
            <p className="polaroid-caption">Hawkins National Laboratory // Archive Records · 1985</p>
            <button
              className="polaroid-close-btn"
              onClick={() => setIsPolaroidOpen(false)}
              aria-label="Close photo"
            >
              [ × Put Down ]
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
