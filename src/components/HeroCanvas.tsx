'use client';

import React, { useEffect, useRef } from 'react';
import Lenis from 'lenis';

const TOTAL_FRAMES = 277;
const TOTAL_END_FRAMES = 240;
const TOTAL_TRANSITION_FRAMES = 176;
const TOTAL_LAB_FRAMES = 240;
const TOTAL_EXP_FRAMES = 240;
const TOTAL_CONTACT_FRAMES = 240;
const LERP_SPEED = 26;
const ASSET_VERSION = 'v=20';
const ASSET_BASE = (process.env.NEXT_PUBLIC_ASSET_BASE_URL || '').replace(/\/$/, '');
const END_FPS = 24;
const END_FRAME_TIME = 1 / END_FPS;

// Master Scroll Milestones (5 Acts + 4 Balanced Transitions)
const CEMETERY_END_PROGRESS = 0.16;
const ABOUT_START_PROGRESS = 0.15;
const ABOUT_FADE_OUT_START = 0.28;
const ABOUT_FADE_OUT_END = 0.31;
const TRANSITION_START_PROGRESS = 0.31;
const TRANSITION_END_PROGRESS = 0.42;
const PROJECTS_FADE_IN_START = 0.40;
const PROJECTS_FADE_IN_END = 0.44;
const PROJECTS_FADE_OUT_START = 0.52;
const PROJECTS_FADE_OUT_END = 0.56;
const LAB_TRANSITION_START_PROGRESS = 0.55;
const LAB_TRANSITION_END_PROGRESS = 0.64;
const TECHSTACK_FADE_IN_START = 0.62;
const TECHSTACK_FADE_IN_END = 0.65;
const TECHSTACK_FADE_OUT_START = 0.71;
const TECHSTACK_FADE_OUT_END = 0.74;
const EXP_TRANSITION_START_PROGRESS = 0.73;
const EXP_TRANSITION_END_PROGRESS = 0.80;
const EXPERIENCE_FADE_IN_START = 0.79;
const EXPERIENCE_FADE_IN_END = 0.81;
const EXPERIENCE_FADE_OUT_START = 0.86;
const EXPERIENCE_FADE_OUT_END = 0.89;
const CONTACT_TRANSITION_START_PROGRESS = 0.88;
const CONTACT_TRANSITION_END_PROGRESS = 0.95;
const CONTACT_FADE_IN_START = 0.94;
const CONTACT_FADE_IN_END = 0.97;

const TRANSITION_DURATION = 0.28;
const FLASH_PEAK_TIME = 0.12;

export default function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'medium';

    let isMobile = window.innerWidth < 768;
    const imageCache = new Map<number, HTMLImageElement>();
    const loadedSet = new Set<number>();
    const endImageCache = new Map<number, HTMLImageElement>();
    const endLoadedSet = new Set<number>();
    const transitionImageCache = new Map<number, HTMLImageElement>();
    const transitionLoadedSet = new Set<number>();
    const labImageCache = new Map<number, HTMLImageElement>();
    const labLoadedSet = new Set<number>();
    const expImageCache = new Map<number, HTMLImageElement>();
    const expLoadedSet = new Set<number>();
    const contactImageCache = new Map<number, HTMLImageElement>();
    const contactLoadedSet = new Set<number>();
    const bitmapCache = new WeakMap<HTMLImageElement, ImageBitmap>();

    function decodeToBitmap(img: HTMLImageElement) {
      if (typeof createImageBitmap !== 'function' || bitmapCache.has(img)) return;
      if (!img.complete || img.naturalWidth === 0) return;
      createImageBitmap(img)
        .then(bm => {
          bitmapCache.set(img, bm);
        })
        .catch(() => { });
    }

    let targetFrame = 1;
    let currentFrame = 1;
    let targetTransitionFrame = 1;
    let currentTransitionFrame = 1;
    let targetLabFrame = 1;
    let currentLabFrame = 1;
    let targetExpFrame = 1;
    let currentExpFrame = 1;
    let targetContactFrame = 1;
    let currentContactFrame = 1;
    let lastDrawnFrame = 0;
    let hasScrolled = false;
    let lastTimestamp = performance.now();
    let lastInnerWidth = window.innerWidth;
    let lastInnerHeight = window.innerHeight;

    let endPlaybackFrame = 1;
    let endAccumulator = 0;
    let isInEndSequence = false;
    let isInTransition = false;
    let isInLabTransition = false;
    let isInExpTransition = false;
    let isInContactTransition = false;
    let transitionPhase = 0;
    let animationFrameId: number;

    const heroUiLayer = document.getElementById('hero-ui-layer');
    const aboutSection = document.getElementById('about-section');
    const projectsSection = document.getElementById('projects-section');
    const techStackSection = document.getElementById('techstack-section');
    const experienceSection = document.getElementById('experience-section');
    const contactSection = document.getElementById('contact-section');
    const scrollHint = document.getElementById('hero-bottom-bar') || document.getElementById('scroll-hint');

    function getFrameUrl(frameNum: number): string {
      const pad = String(frameNum).padStart(3, '0');
      const folder = isMobile ? '/frames_mobile' : '/frames_4k';
      return `${ASSET_BASE}${folder}/frame_${pad}.webp?${ASSET_VERSION}`;
    }

    function getEndFrameUrl(frameNum: number): string {
      const pad = String(frameNum).padStart(3, '0');
      const folder = isMobile ? '/end_frames_mobile' : '/end_frames';
      return `${ASSET_BASE}${folder}/frame_${pad}.webp?${ASSET_VERSION}`;
    }

    function getTransitionFrameUrl(frameNum: number): string {
      const pad = String(frameNum).padStart(3, '0');
      const folder = isMobile ? '/transition_frames_mobile' : '/transition_frames';
      return `${ASSET_BASE}${folder}/frame_${pad}.webp?${ASSET_VERSION}`;
    }

    function getLabFrameUrl(frameNum: number): string {
      const pad = String(frameNum).padStart(3, '0');
      const folder = isMobile ? '/lab_frames_mobile' : '/lab_frames';
      return `${ASSET_BASE}${folder}/frame_${pad}.webp?${ASSET_VERSION}`;
    }

    function getExpFrameUrl(frameNum: number): string {
      const pad = String(frameNum).padStart(3, '0');
      const folder = isMobile ? '/exp_frames_mobile' : '/exp_frames';
      return `${ASSET_BASE}${folder}/frame_${pad}.webp?${ASSET_VERSION}`;
    }

    function getContactFrameUrl(frameNum: number): string {
      const pad = String(frameNum).padStart(3, '0');
      const folder = isMobile ? '/contact_frames_mobile' : '/contact_frames';
      return `${ASSET_BASE}${folder}/frame_${pad}.webp?${ASSET_VERSION}`;
    }

    function drawCover(img: HTMLImageElement) {
      if (!canvas || !ctx || !img || !img.complete || img.naturalWidth === 0) return;
      const bm = bitmapCache.get(img);
      const source: CanvasImageSource = bm || img;
      const cw = canvas.width;
      const ch = canvas.height;
      const iw = bm ? bm.width : img.naturalWidth;
      const ih = bm ? bm.height : img.naturalHeight;

      const scale = Math.max(cw / iw, ch / ih);
      const nw = Math.round(iw * scale);
      const nh = Math.round(ih * scale);
      const x = Math.round((cw - nw) * 0.5);
      const y = Math.round((ch - nh) * 0.5);

      ctx.drawImage(source, x, y, nw, nh);
    }

    function drawCoverZoom(img: HTMLImageElement, zoom = 1.0) {
      if (!canvas || !ctx || !img || !img.complete || img.naturalWidth === 0) return;
      const bm = bitmapCache.get(img);
      const source: CanvasImageSource = bm || img;
      const cw = canvas.width;
      const ch = canvas.height;
      const iw = bm ? bm.width : img.naturalWidth;
      const ih = bm ? bm.height : img.naturalHeight;

      const scale = Math.max(cw / iw, ch / ih) * zoom;
      const nw = Math.round(iw * scale);
      const nh = Math.round(ih * scale);
      const x = Math.round((cw - nw) * 0.5);
      const y = Math.round((ch - nh) * 0.42);

      ctx.drawImage(source, x, y, nw, nh);
    }

    function drawLightningFlash(intensity: number) {
      if (!canvas || !ctx || intensity <= 0.01) return;
      const cw = canvas.width;
      const ch = canvas.height;
      const cx = Math.round(cw * 0.5);
      const cy = Math.round(ch * 0.42);
      const radius = Math.round(Math.max(cw, ch) * 0.9);

      ctx.save();
      ctx.globalCompositeOperation = 'screen';

      const gradRed = ctx.createRadialGradient(cx, cy, Math.round(radius * 0.05), cx, cy, radius);
      gradRed.addColorStop(0, `rgba(255, 130, 100, ${intensity * 0.95})`);
      gradRed.addColorStop(0.25, `rgba(240, 40, 45, ${intensity * 0.85})`);
      gradRed.addColorStop(0.65, `rgba(160, 10, 30, ${intensity * 0.5})`);
      gradRed.addColorStop(1, `rgba(40, 0, 10, ${intensity * 0.15})`);
      ctx.fillStyle = gradRed;
      ctx.fillRect(0, 0, cw, ch);

      const coreGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.round(radius * 0.35));
      coreGrad.addColorStop(0, `rgba(255, 255, 255, ${intensity * 0.98})`);
      coreGrad.addColorStop(0.4, `rgba(255, 230, 210, ${intensity * 0.7})`);
      coreGrad.addColorStop(1, 'rgba(255, 80, 50, 0)');
      ctx.fillStyle = coreGrad;
      ctx.fillRect(0, 0, cw, ch);

      ctx.restore();
    }

    function getFrameImage(frameIndex: number): HTMLImageElement | null {
      const clamped = Math.min(Math.max(frameIndex, 1), TOTAL_FRAMES);
      const targetImg = imageCache.get(clamped);
      if (targetImg && targetImg.complete && targetImg.naturalWidth > 0) return targetImg;

      if (!imageCache.has(clamped)) {
        loadSingleImage(clamped);
      }

      let nearest: HTMLImageElement | null = null;
      let minDiff = Infinity;
      for (const fNum of loadedSet) {
        const diff = Math.abs(fNum - clamped);
        if (diff < minDiff) {
          minDiff = diff;
          nearest = imageCache.get(fNum) || null;
        }
      }
      return nearest;
    }

    function getEndFrameImage(frameIndex: number): HTMLImageElement | null {
      const clamped = Math.min(Math.max(frameIndex, 1), TOTAL_END_FRAMES);
      const targetImg = endImageCache.get(clamped);
      if (targetImg && targetImg.complete && targetImg.naturalWidth > 0) return targetImg;

      if (!endImageCache.has(clamped)) {
        loadSingleEndImage(clamped);
      }

      let nearest: HTMLImageElement | null = null;
      let minDiff = Infinity;
      for (const fNum of endLoadedSet) {
        const diff = Math.abs(fNum - clamped);
        if (diff < minDiff) {
          minDiff = diff;
          nearest = endImageCache.get(fNum) || null;
        }
      }
      return nearest;
    }

    function getTransitionFrameImage(frameIndex: number): HTMLImageElement | null {
      const clamped = Math.min(Math.max(frameIndex, 1), TOTAL_TRANSITION_FRAMES);
      const targetImg = transitionImageCache.get(clamped);
      if (targetImg && targetImg.complete && targetImg.naturalWidth > 0) return targetImg;

      if (!transitionImageCache.has(clamped)) {
        loadSingleTransitionImage(clamped);
      }

      let nearest: HTMLImageElement | null = null;
      let minDiff = Infinity;
      for (const fNum of transitionLoadedSet) {
        const diff = Math.abs(fNum - clamped);
        if (diff < minDiff) {
          minDiff = diff;
          nearest = transitionImageCache.get(fNum) || null;
        }
      }
      return nearest;
    }

    function getLabFrameImage(frameIndex: number): HTMLImageElement | null {
      const clamped = Math.min(Math.max(frameIndex, 1), TOTAL_LAB_FRAMES);
      const targetImg = labImageCache.get(clamped);
      if (targetImg && targetImg.complete && targetImg.naturalWidth > 0) return targetImg;

      if (!labImageCache.has(clamped)) {
        loadSingleLabImage(clamped);
      }

      let nearest: HTMLImageElement | null = null;
      let minDiff = Infinity;
      for (const fNum of labLoadedSet) {
        const diff = Math.abs(fNum - clamped);
        if (diff < minDiff) {
          minDiff = diff;
          nearest = labImageCache.get(fNum) || null;
        }
      }
      return nearest;
    }

    function getExpFrameImage(frameIndex: number): HTMLImageElement | null {
      const clamped = Math.min(Math.max(frameIndex, 1), TOTAL_EXP_FRAMES);
      const targetImg = expImageCache.get(clamped);
      if (targetImg && targetImg.complete && targetImg.naturalWidth > 0) return targetImg;

      if (!expImageCache.has(clamped)) {
        loadSingleExpImage(clamped);
      }

      let nearest: HTMLImageElement | null = null;
      let minDiff = Infinity;
      for (const fNum of expLoadedSet) {
        const diff = Math.abs(fNum - clamped);
        if (diff < minDiff) {
          minDiff = diff;
          nearest = expImageCache.get(fNum) || null;
        }
      }
      return nearest;
    }

    function getContactFrameImage(frameIndex: number): HTMLImageElement | null {
      const clamped = Math.min(Math.max(frameIndex, 1), TOTAL_CONTACT_FRAMES);
      const targetImg = contactImageCache.get(clamped);
      if (targetImg && targetImg.complete && targetImg.naturalWidth > 0) return targetImg;

      if (!contactImageCache.has(clamped)) {
        loadSingleContactImage(clamped);
      }

      let nearest: HTMLImageElement | null = null;
      let minDiff = Infinity;
      for (const fNum of contactLoadedSet) {
        const diff = Math.abs(fNum - clamped);
        if (diff < minDiff) {
          minDiff = diff;
          nearest = contactImageCache.get(fNum) || null;
        }
      }
      return nearest;
    }

    function drawFrame(frameIndex: number, forceRedraw = false) {
      const clamped = Math.min(Math.max(frameIndex, 1), TOTAL_FRAMES);
      const img = getFrameImage(clamped);
      if (img) {
        if (clamped !== lastDrawnFrame || forceRedraw) {
          drawCover(img);
          lastDrawnFrame = clamped;
        }
      }
    }

    function drawEndFrame(frameIndex: number) {
      if (!ctx) return;
      const clamped = Math.min(Math.max(frameIndex, 1), TOTAL_END_FRAMES);

      // Match-Cut Loop Flash at loop boundary (237..240 -> 1..3)
      let loopFlashIntensity = 0;
      if (clamped >= TOTAL_END_FRAMES - 3) {
        const step = clamped - (TOTAL_END_FRAMES - 3);
        const curve = [0.25, 0.55, 0.85, 1.0];
        loopFlashIntensity = curve[step] || 0.9;
      } else if (clamped <= 3) {
        const curve = [0.85, 0.45, 0.15];
        loopFlashIntensity = curve[clamped - 1] || 0;
      }

      const img = getEndFrameImage(clamped);
      if (img) {
        drawCover(img);
        lastDrawnFrame = -clamped;
      } else {
        drawFrame(TOTAL_FRAMES);
      }

      if (loopFlashIntensity > 0.02) {
        drawLightningFlash(loopFlashIntensity);
      }
    }

    function drawTransitionFrame(frameIndex: number) {
      if (!ctx) return;
      const clamped = Math.min(Math.max(frameIndex, 1), TOTAL_TRANSITION_FRAMES);
      if (2000 + clamped === lastDrawnFrame) return;
      const img = getTransitionFrameImage(clamped);
      if (img) {
        drawCover(img);
        lastDrawnFrame = 2000 + clamped;
      }
    }

    function drawLabFrame(frameIndex: number) {
      if (!ctx) return;
      const clamped = Math.min(Math.max(frameIndex, 1), TOTAL_LAB_FRAMES);
      if (5000 + clamped === lastDrawnFrame) return;
      const img = getLabFrameImage(clamped);
      if (img) {
        drawCover(img);
        lastDrawnFrame = 5000 + clamped;
      }
    }

    function drawExpFrame(frameIndex: number) {
      if (!ctx) return;
      const clamped = Math.min(Math.max(frameIndex, 1), TOTAL_EXP_FRAMES);
      if (8000 + clamped === lastDrawnFrame) return;
      const img = getExpFrameImage(clamped);
      if (img) {
        drawCover(img);
        lastDrawnFrame = 8000 + clamped;
      }
    }

    function drawContactFrame(frameIndex: number) {
      if (!ctx) return;
      const clamped = Math.min(Math.max(frameIndex, 1), TOTAL_CONTACT_FRAMES);
      if (11000 + clamped === lastDrawnFrame) return;
      const img = getContactFrameImage(clamped);
      if (img) {
        drawCover(img);
        lastDrawnFrame = 11000 + clamped;
      }
    }

    function loadSingleImage(frameNum: number): HTMLImageElement {
      if (imageCache.has(frameNum)) return imageCache.get(frameNum)!;

      const img = new Image();
      if (frameNum === 1) {
        (img as HTMLImageElement & { fetchPriority?: string }).fetchPriority = 'high';
      }
      img.src = getFrameUrl(frameNum);
      imageCache.set(frameNum, img);

      const onComplete = () => {
        if (img.naturalWidth > 0) {
          loadedSet.add(frameNum);
          decodeToBitmap(img);
          if (Math.round(currentFrame) === frameNum || lastDrawnFrame === 0) {
            drawFrame(frameNum, true);
          }
        }
      };

      img.onload = onComplete;
      img.onerror = onComplete;
      if (img.complete && img.naturalWidth > 0) {
        onComplete();
      }

      return img;
    }

    function loadSingleEndImage(frameNum: number): HTMLImageElement {
      if (endImageCache.has(frameNum)) return endImageCache.get(frameNum)!;

      const img = new Image();
      img.src = getEndFrameUrl(frameNum);
      endImageCache.set(frameNum, img);

      const onComplete = () => {
        if (img.naturalWidth > 0) {
          endLoadedSet.add(frameNum);
          decodeToBitmap(img);
        }
      };

      img.onload = onComplete;
      img.onerror = onComplete;
      if (img.complete && img.naturalWidth > 0) {
        onComplete();
      }

      return img;
    }

    function loadSingleTransitionImage(frameNum: number): HTMLImageElement {
      if (transitionImageCache.has(frameNum)) return transitionImageCache.get(frameNum)!;

      const img = new Image();
      img.src = getTransitionFrameUrl(frameNum);
      transitionImageCache.set(frameNum, img);

      const onComplete = () => {
        if (img.naturalWidth > 0) {
          transitionLoadedSet.add(frameNum);
          decodeToBitmap(img);
        }
      };

      img.onload = onComplete;
      img.onerror = onComplete;
      if (img.complete && img.naturalWidth > 0) {
        onComplete();
      }

      return img;
    }

    function loadSingleLabImage(frameNum: number): HTMLImageElement {
      if (labImageCache.has(frameNum)) return labImageCache.get(frameNum)!;

      const img = new Image();
      img.src = getLabFrameUrl(frameNum);
      labImageCache.set(frameNum, img);

      const onComplete = () => {
        if (img.naturalWidth > 0) {
          labLoadedSet.add(frameNum);
          decodeToBitmap(img);
        }
      };

      img.onload = onComplete;
      img.onerror = onComplete;
      if (img.complete && img.naturalWidth > 0) {
        onComplete();
      }

      return img;
    }

    function loadSingleExpImage(frameNum: number): HTMLImageElement {
      if (expImageCache.has(frameNum)) return expImageCache.get(frameNum)!;

      const img = new Image();
      img.src = getExpFrameUrl(frameNum);
      expImageCache.set(frameNum, img);

      const onComplete = () => {
        if (img.naturalWidth > 0) {
          expLoadedSet.add(frameNum);
          decodeToBitmap(img);
        }
      };

      img.onload = onComplete;
      img.onerror = onComplete;
      if (img.complete && img.naturalWidth > 0) {
        onComplete();
      }

      return img;
    }

    function loadSingleContactImage(frameNum: number): HTMLImageElement {
      if (contactImageCache.has(frameNum)) return contactImageCache.get(frameNum)!;

      const img = new Image();
      img.src = getContactFrameUrl(frameNum);
      contactImageCache.set(frameNum, img);

      const onComplete = () => {
        if (img.naturalWidth > 0) {
          contactLoadedSet.add(frameNum);
          decodeToBitmap(img);
        }
      };

      img.onload = onComplete;
      img.onerror = onComplete;
      if (img.complete && img.naturalWidth > 0) {
        onComplete();
      }

      return img;
    }

    let isFrame1Ready = false;

    function prefetchRange(start: number, end: number) {
      if (!isFrame1Ready) return;
      const s = Math.max(1, Math.min(start, TOTAL_FRAMES));
      const e = Math.max(1, Math.min(end, TOTAL_FRAMES));
      for (let f = s; f <= e; f++) {
        if (!imageCache.has(f)) {
          loadSingleImage(f);
        }
      }
    }

    function waitImage(img: HTMLImageElement, timeoutMs = 4000): Promise<void> {
      if (img.complete) return Promise.resolve();
      return new Promise<void>(resolve => {
        let done = false;
        const finish = () => {
          if (done) return;
          done = true;
          resolve();
        };
        img.addEventListener('load', finish, { once: true });
        img.addEventListener('error', finish, { once: true });
        setTimeout(finish, timeoutMs);
      });
    }

    async function loadInBatches(
      frameList: number[],
      concurrency: number,
      loaderFn: (f: number) => HTMLImageElement,
      _delayMs = 0
    ) {
      if (frameList.length === 0) return;
      let idx = 0;
      const workerCount = Math.min(concurrency, frameList.length);
      const workers = Array.from({ length: workerCount }, async () => {
        while (idx < frameList.length) {
          const f = frameList[idx++];
          const img = loaderFn(f);
          await waitImage(img, 4000);
        }
      });
      await Promise.all(workers);
    }

    async function startPreloadPipeline() {
      // 1. Instant paint Frame 1 before any other network requests compete
      isFrame1Ready = false;
      if (!isMobile) {
        const thumb1 = new Image();
        (thumb1 as HTMLImageElement & { fetchPriority?: string }).fetchPriority = 'high';
        thumb1.src = `${ASSET_BASE}/hero_poster_desktop.webp?${ASSET_VERSION}`;
        await waitImage(thumb1, 2500);
        if (thumb1.complete && thumb1.naturalWidth > 0 && lastDrawnFrame === 0) {
          drawCover(thumb1);
        }
      }
      const frame1 = loadSingleImage(1);
      await waitImage(frame1, 8000);
      isFrame1Ready = true;
      if (frame1.complete && frame1.naturalWidth > 0) {
        drawCover(frame1);
        lastDrawnFrame = 1;
      }
      window.dispatchEvent(new CustomEvent('hawkins:preload', { detail: { ready: true } }));

      // 2. Immediate local runway (frames 2..24) with 10-worker pool
      const initRunway: number[] = [];
      for (let f = 2; f <= 24; f++) {
        initRunway.push(f);
      }
      await loadInBatches(initRunway, 10, loadSingleImage);

      // 3. Stride-4 keyframes for ALL sections so every scroll transition is smooth early
      const makeStride = (total: number, step = 4, start = 1) => {
        const list: number[] = [];
        for (let k = start; k <= total; k += step) list.push(k);
        if (list[list.length - 1] !== total) list.push(total);
        return list;
      };
      await loadInBatches(makeStride(TOTAL_FRAMES, 4, 28), 16, loadSingleImage);
      await loadInBatches(makeStride(TOTAL_END_FRAMES, 4, 1), 16, loadSingleEndImage);
      await loadInBatches(makeStride(TOTAL_TRANSITION_FRAMES, 4, 1), 16, loadSingleTransitionImage);
      await loadInBatches(makeStride(TOTAL_LAB_FRAMES, 4, 1), 16, loadSingleLabImage);
      await loadInBatches(makeStride(TOTAL_EXP_FRAMES, 4, 1), 16, loadSingleExpImage);
      await loadInBatches(makeStride(TOTAL_CONTACT_FRAMES, 4, 1), 16, loadSingleContactImage);

      // 4. Dense fill for all remaining frames across all 6 sequences
      const oddSet1: number[] = [];
      for (let f = 1; f <= TOTAL_FRAMES; f++) {
        if (!imageCache.has(f)) oddSet1.push(f);
      }
      await loadInBatches(oddSet1, 10, loadSingleImage);

      // 4. Initial frames of End Part (Vortex)
      const endInitList: number[] = [];
      for (let ef = 1; ef <= 16; ef++) {
        endInitList.push(ef);
      }
      await loadInBatches(endInitList, 8, loadSingleEndImage, 8);

      // 5. Stride keyframes of remaining End Part
      const endStrideList: number[] = [];
      for (let ef = 18; ef <= TOTAL_END_FRAMES; ef += 6) {
        endStrideList.push(ef);
      }
      await loadInBatches(endStrideList, 8, loadSingleEndImage, 10);

      // 6. Initial keyframes of Transition Part (MP4 sequence)
      const transInitList: number[] = [];
      for (let tf = 1; tf <= 16; tf++) {
        transInitList.push(tf);
      }
      await loadInBatches(transInitList, 8, loadSingleTransitionImage, 8);

      // 7. Stride keyframes of Transition Part (every 4th frame)
      const transStrideList: number[] = [];
      for (let tf = 18; tf <= TOTAL_TRANSITION_FRAMES; tf += 4) {
        transStrideList.push(tf);
      }
      transStrideList.push(TOTAL_TRANSITION_FRAMES - 1, TOTAL_TRANSITION_FRAMES);
      await loadInBatches(transStrideList, 8, loadSingleTransitionImage, 8);

      // 8. Initial keyframes of Lab Transition Part
      const labInitList: number[] = [];
      for (let lf = 1; lf <= 16; lf++) {
        labInitList.push(lf);
      }
      await loadInBatches(labInitList, 8, loadSingleLabImage, 8);

      // 9. Stride keyframes of Lab Transition Part (every 4th frame)
      const labStrideList: number[] = [];
      for (let lf = 18; lf <= TOTAL_LAB_FRAMES; lf += 4) {
        labStrideList.push(lf);
      }
      labStrideList.push(TOTAL_LAB_FRAMES - 1, TOTAL_LAB_FRAMES);
      await loadInBatches(labStrideList, 8, loadSingleLabImage, 8);

      // 10. Initial keyframes of Experience Transition Part
      const expInitList: number[] = [];
      for (let ef = 1; ef <= 16; ef++) {
        expInitList.push(ef);
      }
      await loadInBatches(expInitList, 8, loadSingleExpImage, 8);

      // 11. Stride keyframes of Experience Transition Part (every 4th frame)
      const expStrideList: number[] = [];
      for (let ef = 18; ef <= TOTAL_EXP_FRAMES; ef += 4) {
        expStrideList.push(ef);
      }
      expStrideList.push(TOTAL_EXP_FRAMES - 1, TOTAL_EXP_FRAMES);
      await loadInBatches(expStrideList, 8, loadSingleExpImage, 8);

      // 12. Progressive background fill for remaining frames (sequentially throttled)
      const remainingSet1: number[] = [];
      for (let f = 1; f <= TOTAL_FRAMES; f++) {
        if (!imageCache.has(f)) remainingSet1.push(f);
      }
      await loadInBatches(remainingSet1, 6, loadSingleImage, 20);

      const remainingEnd: number[] = [];
      for (let ef = 1; ef <= TOTAL_END_FRAMES; ef++) {
        if (!endImageCache.has(ef)) remainingEnd.push(ef);
      }
      await loadInBatches(remainingEnd, 6, loadSingleEndImage, 20);

      const remainingTrans: number[] = [];
      for (let tf = 1; tf <= TOTAL_TRANSITION_FRAMES; tf++) {
        if (!transitionImageCache.has(tf)) remainingTrans.push(tf);
      }
      await loadInBatches(remainingTrans, 6, loadSingleTransitionImage, 20);

      const remainingLab: number[] = [];
      for (let lf = 1; lf <= TOTAL_LAB_FRAMES; lf++) {
        if (!labImageCache.has(lf)) remainingLab.push(lf);
      }
      await loadInBatches(remainingLab, 6, loadSingleLabImage, 20);

      const remainingExp: number[] = [];
      for (let ef = 1; ef <= TOTAL_EXP_FRAMES; ef++) {
        if (!expImageCache.has(ef)) remainingExp.push(ef);
      }
      await loadInBatches(remainingExp, 6, loadSingleExpImage, 20);

      const contactStrideList: number[] = [1];
      for (let cf = 4; cf <= TOTAL_CONTACT_FRAMES; cf += 4) {
        contactStrideList.push(cf);
      }
      contactStrideList.push(TOTAL_CONTACT_FRAMES - 1, TOTAL_CONTACT_FRAMES);
      await loadInBatches(contactStrideList, 6, loadSingleContactImage, 10);

      const remainingContact: number[] = [];
      for (let cf = 1; cf <= TOTAL_CONTACT_FRAMES; cf++) {
        if (!contactImageCache.has(cf)) remainingContact.push(cf);
      }
      await loadInBatches(remainingContact, 6, loadSingleContactImage, 20);
    }

    function resizeCanvas() {
      if (!canvas || !ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      const nw = window.innerWidth;
      const nh = window.innerHeight;

      if (Math.abs(nw - lastInnerWidth) === 0 && Math.abs(nh - lastInnerHeight) < 70 && lastDrawnFrame !== 0) {
        return;
      }
      lastInnerWidth = nw;
      lastInnerHeight = nh;

      canvas.width = Math.round(nw * dpr);
      canvas.height = Math.round(nh * dpr);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'medium';

      const nowMobile = nw < 768;
      if (nowMobile !== isMobile) {
        isMobile = nowMobile;
        imageCache.clear();
        loadedSet.clear();
        endImageCache.clear();
        endLoadedSet.clear();
        transitionImageCache.clear();
        transitionLoadedSet.clear();
        labImageCache.clear();
        labLoadedSet.clear();
        expImageCache.clear();
        expLoadedSet.clear();
        contactImageCache.clear();
        contactLoadedSet.clear();
        lastDrawnFrame = 0;
        startPreloadPipeline();
        return;
      }

      if (isInContactTransition) {
        drawContactFrame(Math.round(currentContactFrame));
      } else if (isInExpTransition) {
        drawExpFrame(Math.round(currentExpFrame));
      } else if (isInLabTransition) {
        drawLabFrame(Math.round(currentLabFrame));
      } else if (isInTransition) {
        drawTransitionFrame(Math.round(currentTransitionFrame));
      } else if (isInEndSequence && transitionPhase >= TRANSITION_DURATION) {
        drawEndFrame(endPlaybackFrame);
      } else {
        drawFrame(Math.round(currentFrame), true);
      }
    }

    function updateScroll() {
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      const scrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
      const progress = Math.min(Math.max(scrollY / maxScroll, 0), 1);

      if (progress <= CEMETERY_END_PROGRESS) {
        targetFrame = Math.round((progress / CEMETERY_END_PROGRESS) * (TOTAL_FRAMES - 1)) + 1;
      } else {
        targetFrame = TOTAL_FRAMES;
      }

      prefetchRange(targetFrame - 2, targetFrame + 10);

      // Preload transition frames proactively around current scroll position
      if (progress >= 0.28 && progress <= 0.55) {
        const ratio = Math.min(1, Math.max(0, (progress - TRANSITION_START_PROGRESS) / (TRANSITION_END_PROGRESS - TRANSITION_START_PROGRESS)));
        const center = Math.round(ratio * (TOTAL_TRANSITION_FRAMES - 1)) + 1;
        for (let tf = Math.max(1, center - 4); tf <= Math.min(TOTAL_TRANSITION_FRAMES, center + 16); tf++) {
          if (!transitionImageCache.has(tf)) loadSingleTransitionImage(tf);
        }
      }

      // Preload lab transition frames proactively around current scroll position
      if (progress >= 0.52 && progress <= 0.82) {
        const ratio = Math.min(1, Math.max(0, (progress - LAB_TRANSITION_START_PROGRESS) / (LAB_TRANSITION_END_PROGRESS - LAB_TRANSITION_START_PROGRESS)));
        const center = Math.round(ratio * (TOTAL_LAB_FRAMES - 1)) + 1;
        for (let lf = Math.max(1, center - 4); lf <= Math.min(TOTAL_LAB_FRAMES, center + 16); lf++) {
          if (!labImageCache.has(lf)) loadSingleLabImage(lf);
        }
      }

      // Preload experience transition frames proactively around current scroll position
      if (progress >= 0.74) {
        const expRatio = Math.min(1, Math.max(0, (progress - EXP_TRANSITION_START_PROGRESS) / (EXP_TRANSITION_END_PROGRESS - EXP_TRANSITION_START_PROGRESS)));
        const centerFrame = Math.round(expRatio * (TOTAL_EXP_FRAMES - 1)) + 1;
        for (let ef = Math.max(1, centerFrame - 4); ef <= Math.min(TOTAL_EXP_FRAMES, centerFrame + 16); ef++) {
          if (!expImageCache.has(ef)) loadSingleExpImage(ef);
        }
      }

      // Preload contact transition frames proactively around current scroll position
      if (progress >= 0.88) {
        const contactRatio = Math.min(1, Math.max(0, (progress - CONTACT_TRANSITION_START_PROGRESS) / (CONTACT_TRANSITION_END_PROGRESS - CONTACT_TRANSITION_START_PROGRESS)));
        const centerFrame = Math.round(contactRatio * (TOTAL_CONTACT_FRAMES - 1)) + 1;
        for (let cf = Math.max(1, centerFrame - 4); cf <= Math.min(TOTAL_CONTACT_FRAMES, centerFrame + 16); cf++) {
          if (!contactImageCache.has(cf)) loadSingleContactImage(cf);
        }
      }

      // 1. Hero UI Fade
      if (heroUiLayer) {
        const fade = Math.min(1, progress / 0.05);
        const opacity = 1 - fade;
        heroUiLayer.style.opacity = opacity.toFixed(3);
        heroUiLayer.style.transform = `translateY(${-fade * 24}px)`;
        heroUiLayer.style.pointerEvents = opacity > 0.05 ? 'auto' : 'none';
        heroUiLayer.style.visibility = opacity > 0.02 ? 'visible' : 'hidden';
      }

      // 2. About Me Section Fade In/Out
      if (aboutSection) {
        let aboutOpacity = 0;
        if (progress >= ABOUT_START_PROGRESS && progress < ABOUT_FADE_OUT_START) {
          aboutOpacity = Math.min(1, (progress - ABOUT_START_PROGRESS) / (ABOUT_FADE_OUT_START - ABOUT_START_PROGRESS));
        } else if (progress >= ABOUT_FADE_OUT_START && progress <= ABOUT_FADE_OUT_END) {
          aboutOpacity = Math.max(0, 1 - (progress - ABOUT_FADE_OUT_START) / (ABOUT_FADE_OUT_END - ABOUT_FADE_OUT_START));
        }
        aboutSection.style.opacity = aboutOpacity.toFixed(3);
        aboutSection.style.transform = `translateY(${(1 - aboutOpacity) * 20}px)`;
        aboutSection.style.pointerEvents = aboutOpacity > 0.1 ? 'auto' : 'none';
        aboutSection.style.visibility = aboutOpacity > 0.02 ? 'visible' : 'hidden';
      }

      // 3. Projects Section (Bookshelf) Seamless Cross-Fade In & Out
      if (projectsSection) {
        let projFade = 0;
        if (progress >= PROJECTS_FADE_IN_START && progress < PROJECTS_FADE_OUT_START) {
          projFade = Math.min(1, (progress - PROJECTS_FADE_IN_START) / (PROJECTS_FADE_IN_END - PROJECTS_FADE_IN_START));
        } else if (progress >= PROJECTS_FADE_OUT_START && progress <= PROJECTS_FADE_OUT_END) {
          projFade = Math.max(0, 1 - (progress - PROJECTS_FADE_OUT_START) / (PROJECTS_FADE_OUT_END - PROJECTS_FADE_OUT_START));
        }
        projectsSection.style.opacity = projFade.toFixed(3);
        projectsSection.style.transform = `translateY(${(1 - projFade) * 16}px)`;
        projectsSection.style.pointerEvents = projFade > 0.1 ? 'auto' : 'none';
        projectsSection.style.visibility = projFade > 0.02 ? 'visible' : 'hidden';
      }

      // 4. Hawkins Lab Tech Stack Cross-Fade In & Out
      if (techStackSection) {
        let techFade = 0;
        if (progress >= TECHSTACK_FADE_IN_START && progress < TECHSTACK_FADE_OUT_START) {
          techFade = Math.min(1, (progress - TECHSTACK_FADE_IN_START) / (TECHSTACK_FADE_IN_END - TECHSTACK_FADE_IN_START));
        } else if (progress >= TECHSTACK_FADE_OUT_START && progress <= TECHSTACK_FADE_OUT_END) {
          techFade = Math.max(0, 1 - (progress - TECHSTACK_FADE_OUT_START) / (TECHSTACK_FADE_OUT_END - TECHSTACK_FADE_OUT_START));
        }
        techStackSection.style.opacity = techFade.toFixed(3);
        techStackSection.style.transform = `translateY(${(1 - techFade) * 16}px)`;
        techStackSection.style.pointerEvents = techFade > 0.1 ? 'auto' : 'none';
        techStackSection.style.visibility = techFade > 0.02 ? 'visible' : 'hidden';
      }

      // 5. Experience Section Cross-Fade In & Out
      if (experienceSection) {
        let expFade = 0;
        if (progress >= EXPERIENCE_FADE_IN_START && progress < EXPERIENCE_FADE_OUT_START) {
          expFade = Math.min(1, (progress - EXPERIENCE_FADE_IN_START) / (EXPERIENCE_FADE_IN_END - EXPERIENCE_FADE_IN_START));
        } else if (progress >= EXPERIENCE_FADE_OUT_START && progress <= EXPERIENCE_FADE_OUT_END) {
          expFade = Math.max(0, 1 - (progress - EXPERIENCE_FADE_OUT_START) / (EXPERIENCE_FADE_OUT_END - EXPERIENCE_FADE_OUT_START));
        }
        experienceSection.style.opacity = expFade.toFixed(3);
        experienceSection.style.transform = `translateY(${(1 - expFade) * 16}px)`;
        experienceSection.style.pointerEvents = expFade > 0.1 ? 'auto' : 'none';
        experienceSection.style.visibility = expFade > 0.02 ? 'visible' : 'hidden';
      }

      // 6. Contact Section Cross-Fade In
      if (contactSection) {
        const contactFade = Math.min(1, Math.max(0, (progress - CONTACT_FADE_IN_START) / (CONTACT_FADE_IN_END - CONTACT_FADE_IN_START)));
        contactSection.style.opacity = contactFade.toFixed(3);
        contactSection.style.transform = `translateY(${(1 - contactFade) * 16}px)`;
        contactSection.style.pointerEvents = contactFade > 0.1 ? 'auto' : 'none';
        contactSection.style.visibility = contactFade > 0.02 ? 'visible' : 'hidden';
      }

      // 6. Edge-to-Edge Canvas Visibility
      if (canvas) {
        canvas.style.opacity = '1';
      }

      if (!hasScrolled && scrollY > 20) {
        hasScrolled = true;
        if (scrollHint) scrollHint.classList.add('hidden');
      }

      window.dispatchEvent(new CustomEvent('hawkins:progress', { detail: { progress } }));
    }

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.68,
      touchMultiplier: 1.35,
      prevent: (node: Element) =>
        Boolean(
          node.closest?.(
            '.corkboard-modal-backdrop, .terminal-modal-overlay, .about-ui-layer, .book-modal-backdrop, .dossier-modal-backdrop'
          )
        ),
    });

    lenis.on('scroll', () => {
      updateScroll();
    });

    function handleScrollToEvent(e: Event) {
      const detail = (e as CustomEvent<{ progress?: number }>).detail;
      if (!detail || typeof detail.progress !== 'number') return;
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      const target = Math.max(0, Math.min(maxScroll, detail.progress * maxScroll));
      lenis.scrollTo(target, { duration: 1.3 });
    }

    function tick(timestamp: number) {
      lenis.raf(timestamp);
      const dt = Math.min((timestamp - lastTimestamp) / 1000, 0.1);
      lastTimestamp = timestamp;

      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      updateScroll();

      const scrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
      const progress = Math.min(Math.max(scrollY / maxScroll, 0), 1);

      if (progress >= CONTACT_TRANSITION_START_PROGRESS) {
        // --- PHASE 6: TRANSITION 4 (Experience Hallway -> Contact Alphabet Wall) ---
        isInEndSequence = false;
        isInTransition = false;
        isInLabTransition = false;
        isInExpTransition = false;
        isInContactTransition = true;

        const contactRatio = Math.min(1, Math.max(0, (progress - CONTACT_TRANSITION_START_PROGRESS) / (CONTACT_TRANSITION_END_PROGRESS - CONTACT_TRANSITION_START_PROGRESS)));
        targetContactFrame = Math.round(contactRatio * (TOTAL_CONTACT_FRAMES - 1)) + 1;

        const factor = 1 - Math.exp(-dt * LERP_SPEED);
        currentContactFrame += (targetContactFrame - currentContactFrame) * factor;
        if (Math.abs(targetContactFrame - currentContactFrame) < 0.02) {
          currentContactFrame = targetContactFrame;
        }

        drawContactFrame(Math.round(currentContactFrame));
      } else if (progress >= EXP_TRANSITION_START_PROGRESS) {
        // --- PHASE 5: TRANSITION 3 (Hawkins Lab Tech Stack -> Experience Bureau) ---
        isInEndSequence = false;
        isInTransition = false;
        isInLabTransition = false;
        isInExpTransition = true;
        isInContactTransition = false;

        const expRatio = Math.min(1, Math.max(0, (progress - EXP_TRANSITION_START_PROGRESS) / (EXP_TRANSITION_END_PROGRESS - EXP_TRANSITION_START_PROGRESS)));
        targetExpFrame = Math.round(expRatio * (TOTAL_EXP_FRAMES - 1)) + 1;

        const factor = 1 - Math.exp(-dt * LERP_SPEED);
        currentExpFrame += (targetExpFrame - currentExpFrame) * factor;
        if (Math.abs(targetExpFrame - currentExpFrame) < 0.02) {
          currentExpFrame = targetExpFrame;
        }

        drawExpFrame(Math.round(currentExpFrame));
      } else if (progress >= LAB_TRANSITION_START_PROGRESS) {
        // --- PHASE 4: TRANSITION 2 (Bookshelf -> Hawkins Lab) ---
        isInEndSequence = false;
        isInTransition = false;
        isInLabTransition = true;
        isInExpTransition = false;

        const labRatio = Math.min(1, Math.max(0, (progress - LAB_TRANSITION_START_PROGRESS) / (LAB_TRANSITION_END_PROGRESS - LAB_TRANSITION_START_PROGRESS)));
        targetLabFrame = Math.round(labRatio * (TOTAL_LAB_FRAMES - 1)) + 1;

        const factor = 1 - Math.exp(-dt * LERP_SPEED);
        currentLabFrame += (targetLabFrame - currentLabFrame) * factor;
        if (Math.abs(targetLabFrame - currentLabFrame) < 0.02) {
          currentLabFrame = targetLabFrame;
        }

        drawLabFrame(Math.round(currentLabFrame));
      } else if (progress >= TRANSITION_START_PROGRESS) {
        // --- PHASE 3: TRANSITION 1 (Vortex -> Bookshelf) ---
        isInEndSequence = false;
        isInTransition = true;
        isInLabTransition = false;
        isInExpTransition = false;

        const transRatio = Math.min(1, Math.max(0, (progress - TRANSITION_START_PROGRESS) / (TRANSITION_END_PROGRESS - TRANSITION_START_PROGRESS)));
        targetTransitionFrame = Math.round(transRatio * (TOTAL_TRANSITION_FRAMES - 1)) + 1;

        const factor = 1 - Math.exp(-dt * LERP_SPEED);
        currentTransitionFrame += (targetTransitionFrame - currentTransitionFrame) * factor;
        if (Math.abs(targetTransitionFrame - currentTransitionFrame) < 0.02) {
          currentTransitionFrame = targetTransitionFrame;
        }

        drawTransitionFrame(Math.round(currentTransitionFrame));
      } else if (progress >= CEMETERY_END_PROGRESS) {
        // --- PHASE 2: ABOUT ME SECTION + VORTEX MATCH-CUT LOOP ---
        isInTransition = false;
        isInLabTransition = false;
        isInExpTransition = false;

        if (!isInEndSequence) {
          isInEndSequence = true;
          transitionPhase = 0;
          endPlaybackFrame = 1;
          endAccumulator = 0;
        }

        transitionPhase += dt;

        if (transitionPhase < TRANSITION_DURATION) {
          if (transitionPhase < FLASH_PEAK_TIME) {
            const t = transitionPhase / FLASH_PEAK_TIME;
            const zoom = 1.0 + (0.13 * t);
            const flashIntensity = Math.sin(t * Math.PI * 0.5) * 0.95;

            const f277 = getFrameImage(TOTAL_FRAMES);
            if (f277) {
              drawCoverZoom(f277, zoom);
            } else {
              drawFrame(TOTAL_FRAMES);
            }
            drawLightningFlash(flashIntensity);
          } else {
            const t = (transitionPhase - FLASH_PEAK_TIME) / (TRANSITION_DURATION - FLASH_PEAK_TIME);
            const flashIntensity = (1 - t) * 0.95;

            drawEndFrame(1);
            drawLightningFlash(flashIntensity);
          }
        } else {
          endAccumulator += dt;
          while (endAccumulator >= END_FRAME_TIME) {
            endAccumulator -= END_FRAME_TIME;
            endPlaybackFrame = (endPlaybackFrame % TOTAL_END_FRAMES) + 1;
          }
          drawEndFrame(endPlaybackFrame);
        }
      } else {
        // --- PHASE 1: CEMETERY FLYOVER ---
        isInEndSequence = false;
        isInTransition = false;
        isInLabTransition = false;
        transitionPhase = 0;

        const factor = 1 - Math.exp(-dt * LERP_SPEED);
        currentFrame += (targetFrame - currentFrame) * factor;
        if (Math.abs(targetFrame - currentFrame) < 0.01) {
          currentFrame = targetFrame;
        }
        drawFrame(Math.round(currentFrame));
      }

      animationFrameId = requestAnimationFrame(tick);
    }

    window.addEventListener('resize', resizeCanvas, { passive: true });
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('hawkins:scrollTo', handleScrollToEvent);

    resizeCanvas();
    startPreloadPipeline();
    updateScroll();
    animationFrameId = requestAnimationFrame(tick);

    return () => {
      lenis.destroy();
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('hawkins:scrollTo', handleScrollToEvent);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="hero-viewport" id="hero-viewport">
      <canvas id="hero-canvas" ref={canvasRef} className="hero-canvas" />
    </div>
  );
}
