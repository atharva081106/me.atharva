'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { ProjectVolume } from '@/data/projectsData';
import { foley } from '@/utils/foleyAudio';

interface ProjectBookProps {
  project: ProjectVolume;
  index: number;
  isHovered: boolean;
  isOpen: boolean;
  onHover: (id: string | null) => void;
  onSelect: (project: ProjectVolume) => void;
}

// Organic resting tilt angles for each volume (subtle natural shelf imperfections)
const SHELF_RESTING_TILTS = [
  -0.4,  // Vol 1: SatQuery AI (resting snug against left paperbacks)
   0.2,  // Vol 2: StandBharat
  -0.2,  // Vol 3: Voice-Enabled RAG
   0.1,  // Vol 4: Customer Churn Analysis
   0.35, // Vol 5: AutoBuddy
   1.4,  // Vol 6: Sakalp (leaning gently against the red book stack)
];

export default function ProjectBook({
  project,
  index,
  isHovered,
  isOpen,
  onHover,
  onSelect,
}: ProjectBookProps) {
  const { slotPosition, spineTexture, title, category } = project;
  const [imgSrc, setImgSrc] = useState<string>(spineTexture);
  const [hasError, setHasError] = useState<boolean>(false);

  useEffect(() => {
    setImgSrc(spineTexture);
    setHasError(false);
  }, [spineTexture]);

  // Inverse-Square Directional Light Falloff from the Desk Lamp on the left (x: 7.8%)
  // Vol 1 is closest to the incandescent filament; Vol 6 is farthest.
  const lampFalloff = Math.max(0.12, 1.0 - index * 0.16);
  const restingTilt = SHELF_RESTING_TILTS[index] ?? 0;

  const handleMouseEnter = () => {
    foley.playLeatherSlide(1.3);
    onHover(project.id);
  };

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    foley.playLeatherSlide(0.95);
    onSelect(project);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      foley.playLeatherSlide(0.95);
      onSelect(project);
    }
  };

  return (
    <div
      data-book-id={project.id}
      className={`shelf-book-anchor ${isHovered ? 'is-hovered' : ''} ${
        isOpen ? 'is-active-open' : ''
      }`}
      style={{
        left: `${slotPosition.left}%`,
        top: `${slotPosition.top}%`,
        width: `${slotPosition.width}%`,
        height: `${slotPosition.height}%`,
        ['--book-spine-color' as any]: project.spineColor,
        ['--book-accent-color' as any]: project.accentColor,
        ['--lamp-falloff' as any]: lampFalloff.toFixed(2),
        ['--resting-tilt' as any]: `${restingTilt}deg`,
      }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={() => onHover(null)}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-label={`Select book: ${title} (${category})`}
    >
      {/* 1. Empty Shelf Recess / Pocket (Visible behind the book when extracted) */}
      <div className="shelf-slot-empty-cavity" aria-hidden="true">
        <div className="cavity-depth-shadow" />
      </div>

      {/* 2. 3D Physical Book Object on Shelf */}
      <div className="book-3d-object">
        {/* Book Spine (Facing User on Shelf) with Authentic High-Res Texture */}
        <div className="book-spine-face">
          <div className="book-spine-texture-wrap">
            {!hasError ? (
              <Image
                src={imgSrc}
                alt={`${title} spine`}
                fill
                sizes="(max-width: 768px) 50px, 80px"
                priority
                unoptimized
                className="book-spine-img"
                onError={() => {
                  if (imgSrc.includes('sakalp')) {
                    setImgSrc('/spine_sankalp.png');
                  } else {
                    setHasError(true);
                  }
                }}
              />
            ) : (
              <div
                className="book-spine-fallback"
                style={{
                  background: project.spineColor,
                  color: project.accentColor,
                }}
              >
                <span className="fallback-spine-title">{title}</span>
              </div>
            )}
          </div>

          {/* Dynamic Lamp Directional Rim Lighting (Warm golden edge from the left lamp) */}
          <div className="spine-lamp-directional-glow" />

          {/* Dynamic Specular Gold Foil Light Sheen across embossed title */}
          <div className="foil-specular-glint" />

          {/* Natural Cylindrical Spine Shading Curve */}
          <div className="spine-3d-shading" />
        </div>

        {/* 3D Book Thickness: Right Cover Plane (Extending into Shelf) */}
        <div className="book-side-cover-plane">
          <div className="cover-face-art">
            <div className="cover-border-box">
              <span className="cover-vol-chip">{project.volumeNumber}</span>
              <h4 className="cover-embossed-title">{project.title}</h4>
              <p className="cover-embossed-category">{project.category}</p>
            </div>
          </div>
          {/* Visible Paper Pages Core */}
          <div className="cover-pages-core" />
        </div>

        {/* 3D Book Thickness: Top Paper Edges */}
        <div className="book-top-pages-plane" />

        {/* Natural Shelf Contact Cast Shadow onto wooden shelf board */}
        <div className="book-shelf-shadow" />

        {/* Inter-Book Physical Contact Shadows cast onto neighboring volumes */}
        <div className="inter-book-shadow-left" />
        <div className="inter-book-shadow-right" />
      </div>
    </div>
  );
}
