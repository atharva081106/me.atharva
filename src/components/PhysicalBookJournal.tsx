'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { ProjectVolume } from '@/data/projectsData';
import { foley } from '@/utils/foleyAudio';

interface PhysicalBookJournalProps {
  project: ProjectVolume | null;
  onClose: () => void;
}

export default function PhysicalBookJournal({ project, onClose }: PhysicalBookJournalProps) {
  // Page chapter spread state: 0 = Pages 1 & 2, 1 = Pages 3 & 4, etc.
  const [chapterIndex, setChapterIndex] = useState<number>(0);
  const [isFlipping, setIsFlipping] = useState<boolean>(false);
  const [flipDirection, setFlipDirection] = useState<'forward' | 'backward' | null>(null);
  const [animationPhase, setAnimationPhase] = useState<'closed' | 'opening' | 'open' | 'closing'>('closed');
  const [isLightboxOpen, setIsLightboxOpen] = useState<boolean>(false);

  const startClosing = useCallback(() => {
    if (animationPhase === 'closing') return;
    foley.playLeatherSlide(1.1);
    setAnimationPhase('closing');
    setTimeout(() => {
      onClose();
    }, 450);
  }, [animationPhase, onClose]);

  const handleTurnNext = useCallback(() => {
    if (!project || isFlipping || chapterIndex >= project.pages.length - 1) return;
    foley.playPageTurn();
    setIsFlipping(true);
    setFlipDirection('forward');
    setTimeout(() => {
      setChapterIndex((prev) => Math.min(prev + 1, project.pages.length - 1));
      setIsFlipping(false);
      setFlipDirection(null);
    }, 550);
  }, [project, isFlipping, chapterIndex]);

  const handleTurnPrev = useCallback(() => {
    if (!project || isFlipping || chapterIndex <= 0) return;
    foley.playPageTurn();
    setIsFlipping(true);
    setFlipDirection('backward');
    setTimeout(() => {
      setChapterIndex((prev) => Math.max(prev - 1, 0));
      setIsFlipping(false);
      setFlipDirection(null);
    }, 550);
  }, [project, isFlipping, chapterIndex]);

  // Open / Initialize modal effect: ONLY runs when project changes
  useEffect(() => {
    if (project) {
      document.body.style.overflow = 'hidden';
      setChapterIndex(0);
      setIsFlipping(false);
      setFlipDirection(null);
      setIsLightboxOpen(false);
      foley.playBindingCreak();
      setAnimationPhase('opening');
      const timer = setTimeout(() => {
        setAnimationPhase('open');
      }, 550);
      return () => {
        clearTimeout(timer);
        document.body.style.overflow = '';
      };
    } else {
      setAnimationPhase('closed');
      setIsLightboxOpen(false);
    }
  }, [project]);

  // Keyboard navigation listener (separate from modal open init)
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isLightboxOpen) {
          setIsLightboxOpen(false);
        } else {
          startClosing();
        }
      } else if (e.key === 'ArrowRight' || e.key === ' ') {
        if (!isLightboxOpen) {
          e.preventDefault();
          handleTurnNext();
        }
      } else if (e.key === 'ArrowLeft') {
        if (!isLightboxOpen) {
          e.preventDefault();
          handleTurnPrev();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, isLightboxOpen, startClosing, handleTurnNext, handleTurnPrev]);

  if (!project) return null;

  const currentChapter = project.pages[chapterIndex] || project.pages[0];
  const totalChapters = project.pages.length;

  return (
    <div
      className={`physical-book-stage-overlay ${animationPhase}`}
      onClick={startClosing}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} - Physical Project Book`}
    >
      {/* Cinematic Ambient Room Dimmer */}
      <div className="book-stage-ambient-backdrop" />

      {/* Floating Minimal Control Bar (Above Book) */}
      <div
        className="book-top-bar-controls"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="book-volume-identity">
          <span className="book-vol-bullet">●</span>
          <span className="book-vol-title">
            {project.volumeNumber} // {project.title.toUpperCase()}
          </span>
        </div>

        <button
          type="button"
          className="book-close-trigger"
          onClick={startClosing}
          aria-label="Close Book"
          title="Press Escape or click outside to close"
        >
          [ × Close Book ]
        </button>
      </div>

      {/* Physical 3D Hardcover Book Object */}
      <div
        className={`physical-hardcover-book ${animationPhase} ${isFlipping ? `flipping-${flipDirection}` : ''
          }`}
        onClick={(e) => e.stopPropagation()}
        style={{
          ['--book-spine-color' as any]: project.spineColor,
          ['--book-accent-color' as any]: project.accentColor,
        }}
      >
        {/* =========================================================
            1. BACK HARDCOVER SHELL (Lies flat beneath left & right pages)
           ========================================================= */}
        <div className="book-back-hardcover">
          <div className="hardcover-leather-rim" />
        </div>

        {/* =========================================================
            2. FRONT HARDCOVER (Opens 180° around the spine pivot)
           ========================================================= */}
        <div className="book-front-hardcover">
          <div className="front-cover-outside">
            <div className="cover-spine-binding-wrap">
              <Image
                src={project.spineTexture}
                alt={`${project.title} spine`}
                fill
                sizes="80px"
                unoptimized
                className="cover-spine-binding-img"
              />
            </div>
            <div className="cover-board-face">
              <div className="cover-foil-border">
                <span className="cover-vol-roman">{project.volumeNumber}</span>
                <h3 className="cover-gilt-title">{project.title}</h3>
                <p className="cover-gilt-category">{project.category}</p>
                <div className="cover-gilt-rule" />
                <span className="cover-gilt-year">PUBLISHED // {project.year}</span>
              </div>
            </div>
          </div>
          <div className="front-cover-inside">
            <div className="endpaper-pattern" />
          </div>
        </div>

        {/* =========================================================
            3. PHYSICAL SPINE BINDING & CREASE (Central Pivot)
           ========================================================= */}
        <div className="book-spine-core-pivot">
          <div className="spine-crease-shadow" />
          <div className="spine-bookbinding-thread" />
        </div>

        {/* =========================================================
            4. HANGING SILK RIBBON BOOKMARK
           ========================================================= */}
        <div className="book-silk-ribbon" />

        {/* =========================================================
            5. DYNAMIC PAGE BLOCK THICKNESS EDGES
               Left block grows thicker as pages turn forward;
               Right block grows thinner towards the back of the book.
           ========================================================= */}
        <div
          className="book-left-page-thickness"
          style={{ width: `${5 + chapterIndex * 3.5}px` }}
        />
        <div
          className="book-right-page-thickness"
          style={{ width: `${5 + (totalChapters - 1 - chapterIndex) * 3.5}px` }}
        />

        {/* =========================================================
            6. THE OPEN TWO-PAGE SPREAD (Physical Paper Pages)
           ========================================================= */}
        <div className="book-pages-spread">
          {/* ---------------- LEFT PAGE ---------------- */}
          <div
            className={`physical-page page-left ${chapterIndex > 0 ? 'can-turn-back' : ''}`}
            onClick={chapterIndex > 0 ? handleTurnPrev : undefined}
            title={chapterIndex > 0 ? 'Click to turn to previous page' : undefined}
          >
            <div className="page-paper-grain" />
            <div className="page-margin-content">
              {/* Header Row */}
              <div className="page-meta-header">
                <span className="page-header-tag">
                  {currentChapter.leftPage.categoryTag}
                </span>
                <span className="page-header-num">
                  {currentChapter.leftPage.pageNumber}
                </span>
              </div>

              {/* Title & Subtitle */}
              <div className="page-title-block">
                <h2 className="page-ink-title">
                  {currentChapter.leftPage.title}
                </h2>
                <p className="page-ink-subtitle">
                  {currentChapter.leftPage.subtitle}
                </p>
                <div className="page-ink-rule" />
              </div>

              {/* Verified Live Landing Page Complete Preview (Spread 0 Feature) */}
              {chapterIndex === 0 && project.landingPreview && (
                <div className="page-preview-photograph">
                  <div className="preview-polaroid-frame">
                    <div className="preview-top-bar">
                      <div className="preview-indicator">
                        <span className="preview-live-dot" />
                        <span className="preview-live-text">
                          {project.liveDemoUrl ? 'PLATE I.1 // VERIFIED PRODUCTION' : 'PLATE I.1 // ARCHIVAL SPECIMEN'}
                        </span>
                      </div>
                      <div className="preview-top-actions">
                        <button
                          type="button"
                          className="preview-expand-btn"
                          onClick={(e) => {
                            e.stopPropagation();
                            setIsLightboxOpen(true);
                          }}
                          title="Open complete high-resolution plate"
                        >
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                          </svg>
                          <span>EXPAND PLATE ⤢</span>
                        </button>
                        {(currentChapter.rightPage.links.liveDemo || project.liveDemoUrl) && (
                          <a
                            href={currentChapter.rightPage.links.liveDemo || project.liveDemoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="preview-direct-link"
                            onClick={(e) => e.stopPropagation()}
                          >
                            VISIT DEMO ↗
                          </a>
                        )}
                      </div>
                    </div>
                    <div
                      className="preview-img-anchor clickable"
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsLightboxOpen(true);
                      }}
                      title="Click to view complete uncropped landing page"
                    >
                      <div className="preview-img-wrapper complete-aspect">
                        <Image
                          src={project.landingPreview}
                          alt={`${project.title} live interface preview`}
                          width={640}
                          height={400}
                          className="preview-screenshot-img complete-fit"
                          priority
                        />
                        <div className="preview-photo-glare" />
                        <div className="preview-hover-zoom-hint">
                          <span>⤢ Click to inspect complete preview</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Challenge / Section 1 */}
              <div className="page-prose-section">
                <h3 className="page-prose-heading">
                  {currentChapter.leftPage.challengeTitle}
                </h3>
                <p className="page-prose-body">
                  {currentChapter.leftPage.challengeText}
                </p>
              </div>

              {/* Solution / Section 2 */}
              <div className="page-prose-section">
                <h3 className="page-prose-heading">
                  {currentChapter.leftPage.solutionTitle}
                </h3>
                <p className="page-prose-body">
                  {currentChapter.leftPage.solutionText}
                </p>
              </div>

              {/* Overview / Section 3 (Rendered on Left page for chapters > 0) */}
              {chapterIndex > 0 && (
                <div className="page-prose-section">
                  <h3 className="page-prose-heading">
                    {currentChapter.leftPage.overviewTitle}
                  </h3>
                  <p className="page-prose-body">
                    {currentChapter.leftPage.overviewText}
                  </p>
                </div>
              )}

              {/* Footer Stamp & Page Navigation Hint */}
              <div className="page-meta-footer">
                <div className="page-footer-left">
                  <span className="page-seal-text">
                    {currentChapter.leftPage.footerSeal}
                  </span>
                  <span className="page-author-text">
                    {currentChapter.leftPage.footerAuthor}
                  </span>
                </div>

                {chapterIndex > 0 && (
                  <button
                    type="button"
                    className="page-turn-btn btn-turn-prev"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleTurnPrev();
                    }}
                    aria-label="Turn back to previous pages"
                  >
                    <span>← Previous Page</span>
                  </button>
                )}
              </div>
            </div>
            <div className="page-inner-gutter-shadow left-gutter" />
          </div>

          {/* ---------------- RIGHT PAGE ---------------- */}
          <div
            className={`physical-page page-right ${chapterIndex < totalChapters - 1 ? 'can-turn-next' : ''}`}
            onClick={chapterIndex < totalChapters - 1 ? handleTurnNext : undefined}
            title={chapterIndex < totalChapters - 1 ? 'Click to turn to next page' : undefined}
          >
            <div className="page-paper-grain" />
            <div className="page-margin-content">
              {/* Header Row */}
              <div className="page-meta-header">
                <span className="page-header-tag">
                  {currentChapter.rightPage.dossierCategory}
                </span>
                <span className="page-header-num">
                  {currentChapter.rightPage.pageNumber}
                </span>
              </div>

              {/* System Overview (On Spread 0, placed at top of Right Page for balanced reading) */}
              {chapterIndex === 0 && currentChapter.leftPage.overviewText && (
                <div className="page-prose-section spread0-right-overview">
                  <h3 className="page-prose-heading">
                    {currentChapter.leftPage.overviewTitle}
                  </h3>
                  <p className="page-prose-body">
                    {currentChapter.leftPage.overviewText}
                  </p>
                </div>
              )}

              {/* Architecture Diagram */}
              <div className="page-diagram-block">
                <h3 className="page-prose-heading">
                  {currentChapter.rightPage.archTitle}
                </h3>
                <p className="page-diagram-caption">
                  {currentChapter.rightPage.archDesc}
                </p>
                <div className="paper-arch-flow">
                  {currentChapter.rightPage.archNodes.map((node, i) => (
                    <React.Fragment key={node.label}>
                      <div className="paper-arch-box">
                        <span className="paper-box-title">{node.label}</span>
                        <span className="paper-box-sub">{node.sub}</span>
                      </div>
                      {i < currentChapter.rightPage.archNodes.length - 1 && (
                        <span className="paper-arch-arrow">→</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              {/* Core Capabilities */}
              <div className="page-capabilities-block">
                <h3 className="page-prose-heading">
                  {currentChapter.rightPage.capabilitiesTitle}
                </h3>
                <ul className="paper-capabilities-list">
                  {currentChapter.rightPage.capabilities.map((cap) => {
                    const colonIndex = cap.indexOf(': ');
                    if (colonIndex > 0) {
                      const lead = cap.slice(0, colonIndex);
                      const rest = cap.slice(colonIndex + 2);
                      return (
                        <li key={cap} className="paper-cap-item">
                          <span className="paper-bullet-diamond">§</span>
                          <span className="paper-cap-text">
                            <strong>{lead}:</strong> {rest}
                          </span>
                        </li>
                      );
                    }
                    return (
                      <li key={cap} className="paper-cap-item">
                        <span className="paper-bullet-diamond">§</span>
                        <span className="paper-cap-text">{cap}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Technologies */}
              <div className="page-tech-block">
                <h3 className="page-prose-heading">
                  {currentChapter.rightPage.techTitle}
                </h3>
                <div className="paper-tech-tags">
                  {currentChapter.rightPage.technologies.map((tech) => (
                    <span key={tech} className="paper-tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Footer Actions & Page Turn Trigger */}
              <div className="page-meta-footer right-footer">
                <div className="paper-action-links">
                  {currentChapter.rightPage.links.github && (
                    <a
                      href={currentChapter.rightPage.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="paper-link-btn btn-paper-github"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                      </svg>
                      <span>GitHub</span>
                    </a>
                  )}

                  {currentChapter.rightPage.links.liveDemo && (
                    <a
                      href={currentChapter.rightPage.links.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="paper-link-btn btn-paper-demo"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <span className="paper-live-dot" />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>

                {chapterIndex < totalChapters - 1 && (
                  <button
                    type="button"
                    className="page-turn-btn btn-turn-next"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleTurnNext();
                    }}
                    aria-label="Turn page to next chapter"
                  >
                    <span>Turn Page →</span>
                  </button>
                )}
              </div>
            </div>
            <div className="page-inner-gutter-shadow right-gutter" />
          </div>
        </div>

        {/* =========================================================
            7. 3D PHYSICAL TURNING PAPER SHEET (Animated Curl)
           ========================================================= */}
        {isFlipping && (
          <div className={`turning-paper-sheet ${flipDirection}`}>
            <div className="turning-sheet-front">
              <div className="page-paper-grain" />
              <div className="page-turning-shadow" />
            </div>
            <div className="turning-sheet-back">
              <div className="page-paper-grain" />
              <div className="page-turning-shadow" />
            </div>
          </div>
        )}
      </div>

      {/* =========================================================
          8. COMPLETE ARCHIVAL LANDING PAGE PREVIEW LIGHTBOX MODAL
         ========================================================= */}
      {isLightboxOpen && project.landingPreview && (
        <div
          className="archival-preview-lightbox-backdrop"
          onClick={() => setIsLightboxOpen(false)}
        >
          <div
            className="archival-preview-lightbox-dialog"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Retro Archival Browser Header */}
            <div className="lightbox-chrome-header">
              <div className="lightbox-window-dots">
                <span className="dot dot-red" />
                <span className="dot dot-yellow" />
                <span className="dot dot-green" />
              </div>
              <div className="lightbox-identity-badge">
                <span className="lightbox-vol-tag">{project.volumeNumber}</span>
                <span className="lightbox-title-text">{project.title.toUpperCase()}</span>
                <span className="lightbox-verified-pill">
                  <span className="lightbox-pulse-dot" />
                  {project.liveDemoUrl ? 'LIVE PRODUCTION' : 'VERIFIED REPOSITORY'}
                </span>
              </div>
              <div className="lightbox-actions-group">
                {(project.liveDemoUrl || project.githubUrl) && (
                  <a
                    href={project.liveDemoUrl || project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="lightbox-action-btn btn-visit-live"
                  >
                    <span>{project.liveDemoUrl ? 'Visit Live Deployment' : 'View on GitHub'} ↗</span>
                  </a>
                )}
                <button
                  type="button"
                  className="lightbox-close-btn"
                  onClick={() => setIsLightboxOpen(false)}
                  aria-label="Close Preview"
                >
                  [ × Close (Esc) ]
                </button>
              </div>
            </div>

            {/* Complete Landing Page Preview Viewport (Full 1280x800) */}
            <div className="lightbox-image-stage">
              <div className="lightbox-image-viewport">
                <Image
                  src={project.landingPreview}
                  alt={`${project.title} complete uncropped landing page preview`}
                  width={1280}
                  height={800}
                  className="lightbox-full-img"
                  priority
                />
              </div>
            </div>

            {/* Lightbox Footer Bar */}
            <div className="lightbox-chrome-footer">
              <div className="lightbox-footer-info">
                <span className="lightbox-caption-label">EXHIBIT ARCHIVE:</span>
                <span className="lightbox-caption-text">{project.subtitle}</span>
              </div>
              <div className="lightbox-footer-meta">
                <span>{project.category}</span>
                <span>•</span>
                <span>PUBLISHED {project.year}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
