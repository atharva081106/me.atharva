'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { foley } from '@/utils/foleyAudio';

export interface TechCategory {
  id: string;
  name: string;
  code: string;
  icon: string;
  title: string;
  overview: string;
  technologies: {
    name: string;
    level: string;
    details: string;
  }[];
  productionMetrics: string[];
  associatedProjects: {
    name: string;
    tech: string;
    desc: string;
  }[];
}

export const TECH_CATEGORIES: TechCategory[] = [
  {
    id: 'languages',
    name: 'LANGUAGES',
    code: 'SYS.01 // LANG',
    icon: '</>',
    title: 'Core Programming Languages & Paradigms',
    overview: 'High-performance polyglot engineering spanning systems programming (C++), dynamic scripting (Python), and type-safe distributed frontend/backend (TypeScript).',
    technologies: [
      { name: 'Python', level: 'Production Core', details: 'Asynchronous concurrency, PyTorch internals, FastAPI microservices, CPython profiling' },
      { name: 'TypeScript / JavaScript', level: 'Production Core', details: 'Strict typing, React 19 / Next.js 15, Node.js runtimes, AST manipulation' },
      { name: 'C++', level: 'Advanced Systems', details: 'Object-oriented systems, memory models, algorithms, low-level spatial geometry' },
      { name: 'C', level: 'Fundamental', details: 'Memory pointers, low-level hardware abstractions, operating systems foundations' },
      { name: 'SQL', level: 'Production', details: 'PostgreSQL, MySQL, relational indexing, window functions, schema migrations' },
      { name: 'Bash / Shell', level: 'Production', details: 'Linux automated tooling, cron jobs, container orchestration scripts, CI/CD pipes' }
    ],
    productionMetrics: [
      '150+ DSA algorithmic problems solved on LeetCode',
      'Zero-leak asynchronous pipelines with Python asyncio & event loops',
      'End-to-end type safety between database schemas and client interfaces'
    ],
    associatedProjects: [
      { name: 'SatQuery AI', tech: 'Python, FastAPI, PyTorch', desc: 'Satellite VLM query pipeline with sub-1.5s latency' },
      { name: 'gstack Open-Source', tech: 'TypeScript, Node.js', desc: 'Multimodal AI improvements & secret-detection heuristics (PR #4309-#4316)' }
    ]
  },
  {
    id: 'aiml',
    name: 'AI / ML',
    code: 'SYS.02 // ML',
    icon: '🧠',
    title: 'Machine Learning & Parameter-Efficient Fine-Tuning',
    overview: 'Deep learning model training, parameter-efficient fine-tuning (PEFT/LoRA), quantization, and statistical machine learning classifiers.',
    technologies: [
      { name: 'PyTorch', level: 'Production Core', details: 'Custom neural architectures, tensor autograd, distributed training loops, CUDA kernels' },
      { name: 'TensorFlow / Keras', level: 'Proficient', details: 'Model building, SavedModel exports, inference graph conversions' },
      { name: 'PEFT / LoRA', level: 'Specialist', details: 'Low-rank adaptation, QLoRA 4-bit quantization, rank/alpha hyperparameter tuning' },
      { name: 'Scikit-Learn', level: 'Production', details: 'Random Forest, XGBoost, ensemble trees, PCA, cross-validation pipelines' },
      { name: 'HuggingFace', level: 'Production', details: 'Transformers, Accelerate, Datasets, TRL (Transformer Reinforcement Learning)' },
      { name: 'BitsAndBytes', level: 'Production', details: '4-bit / 8-bit NF4 quantized tensor weights for low-VRAM inference' }
    ],
    productionMetrics: [
      '80.2% classification accuracy on 7,000+ customer records (ChurnLens)',
      'Sub-100ms inference on schema-validated tabular endpoints',
      'Parameter footprint reduction by 94% with low-rank adapters'
    ],
    associatedProjects: [
      { name: 'ChurnLens', tech: 'Scikit-Learn, Random Forest, FastAPI', desc: 'Production churn classifier with risk driver attribution' },
      { name: 'SatQuery AI', tech: 'PyTorch, PEFT/LoRA, NF4', desc: 'Fine-tuned vision-language model for optical/SAR remote sensing' }
    ]
  },
  {
    id: 'agentic',
    name: 'AGENTIC AI',
    code: 'SYS.03 // AGENT',
    icon: '📚',
    title: 'Agentic Workflows, Swarms & Stateful Graphs',
    overview: 'Autonomous multi-agent orchestration, recursive tool execution, self-reflection validation, stateful graph architectures, and low-latency semantic caching.',
    technologies: [
      { name: 'LangGraph', level: 'Specialist', details: 'Cyclical state graphs, human-in-the-loop breakpoints, conditional routing nodes' },
      { name: 'LangChain', level: 'Production Core', details: 'LCEL composition, tool bind, structured output parsers, multi-provider routers' },
      { name: 'Multi-Agent Swarms', level: 'Specialist', details: 'Supervisor & peer coordination, sharded execution, consensus resolution' },
      { name: 'Qdrant / Vector DBs', level: 'Production', details: 'HNSW indexing, payload filtering, hybrid sparse-dense reciprocal rank fusion' },
      { name: 'RAG Architectures', level: 'Specialist', details: 'Semantic chunking, recursive retrieval, grounding hallucination checks' },
      { name: 'Semantic Caching', level: 'Production', details: 'Embedding distance thresholding to bypass repeated LLM compute' }
    ],
    productionMetrics: [
      'Sub-200ms reported travel recommendation latency via structured prompt workflows & caching at Boatigo',
      'P50, P70, P100 latency monitoring across voice pipeline speech recognition & retrieval',
      'Zero hallucinations via automated self-reflection grounding checks'
    ],
    associatedProjects: [
      { name: 'StandBharat', tech: 'Multi-Agent Swarms, FastAPI, LLMs', desc: 'AI platform automating marketing strategy, copywriting & campaign analytics' },
      { name: 'Voice-Enabled RAG', tech: 'LangGraph, Qdrant, Gemini, Mistral', desc: 'Real-time vocal intelligence with multi-LLM fallback & vector search' }
    ]
  },
  {
    id: 'vision',
    name: 'COMPUTER VISION',
    code: 'SYS.04 // CV',
    icon: '🎯',
    title: 'Vision-Language Models & Geospatial Analytics',
    overview: 'Multimodal vision systems, bi-temporal satellite change detection, remote sensing raster operations, and real-time image processing.',
    technologies: [
      { name: 'OpenCV', level: 'Production Core', details: 'Morphological transforms, edge detection, feature matching, video stream decoding' },
      { name: 'Vision-Language (VLM)', level: 'Specialist', details: 'Cross-attention multimodal reasoning, visual question answering (VQA)' },
      { name: 'GDAL & Rasterio', level: 'Production Specialist', details: 'Multispectral band extraction, affine coordinate transforms, GeoTIFF tiling' },
      { name: 'MediaPipe', level: 'Proficient', details: 'Real-time hand, face, and pose landmark estimation on edge hardware' },
      { name: 'Satellite / SAR', level: 'Specialist', details: 'Optical-SAR fusion, bi-temporal NDVI/NDWI differencing, flood/urban change' },
      { name: 'Segment Anything (SAM)', level: 'Advanced', details: 'Zero-shot promptable segmentation masks for aerial satellite footprints' }
    ],
    productionMetrics: [
      'Sub-1.5s inference time on 1024-pixel multispectral satellite tiles',
      'Optical-SAR multimodal reasoning verified across geospatial benchmarks',
      '60fps hardware-accelerated procedural canvas scrubbing in production web apps'
    ],
    associatedProjects: [
      { name: 'SatQuery AI', tech: 'GDAL, Rasterio, PyTorch, VLMs', desc: 'Geospatial visual question-answering with optical-SAR change analysis' },
      { name: 'Hawkins Canvas Engine', tech: 'HTML5 2D Canvas, WebP', desc: '60fps zero-stutter cinematic frame scrubbing system' }
    ]
  },
  {
    id: 'fullstack',
    name: 'FULL-STACK',
    code: 'SYS.05 // WEB',
    icon: '💻',
    title: 'Modern Reactive Frontends & Microservice APIs',
    overview: 'Edge-rendered Next.js applications, low-latency microservice architectures, WebSocket streaming, and interactive spatial interfaces.',
    technologies: [
      { name: 'Next.js 15 (App Router)', level: 'Production Core', details: 'React Server Components, server actions, dynamic routing, streaming SSR' },
      { name: 'React 19', level: 'Production Core', details: 'Hooks, concurrent transitions, memoized rendering, custom procedural hooks' },
      { name: 'FastAPI', level: 'Production Core', details: 'Pydantic v2 schemas, async worker pools, ASGI middleware, OpenAPI specs' },
      { name: 'Tailwind CSS', level: 'Production Core', details: 'Custom tokens, responsive utility design, hardware CSS transforms' },
      { name: 'Node.js & Express', level: 'Production', details: 'RESTful architectures, JWT security, middleware chains, event emitters' },
      { name: 'WebGL & Canvas', level: 'Advanced', details: 'Procedural graphics, rain simulations, 3D CSS perspective transforms' }
    ],
    productionMetrics: [
      'Sub-100ms API endpoint response time via FastAPI and async connection pooling',
      '100/100 Lighthouse performance through precomputed WebP assets and memory caching',
      '60fps fluid 3D interactive book journals with dynamic directional lighting'
    ],
    associatedProjects: [
      { name: 'Atharva Portfolio', tech: 'Next.js 15, React 19, Canvas, Tailwind', desc: 'Cinematic Stranger Things-themed portfolio with 4-phase transitions' },
      { name: 'API Dash Open-Source', tech: 'Flutter, Dart, Riverpod', desc: 'Widget test harness for CellField and SearchField components (PR #1936, #1939)' }
    ]
  },
  {
    id: 'devops',
    name: 'DEVOPS',
    code: 'SYS.06 // INFRA',
    icon: '♾️',
    title: 'Cloud Infrastructure, Containers & Continuous Delivery',
    overview: 'Containerized microservices, automated GitHub Actions pipelines, cloud deployments, and resilient database infrastructure.',
    technologies: [
      { name: 'Docker', level: 'Production Core', details: 'Multi-stage builds, minimal alpine containers, docker-compose orchestration' },
      { name: 'GitHub Actions', level: 'Production Core', details: 'Automated CI/CD workflows, linting, test matrices, automated build validation' },
      { name: 'AWS & Cloud', level: 'Proficient', details: 'EC2 instances, S3 object storage buckets, CloudFront CDN, IAM least privilege' },
      { name: 'Vercel & Render', level: 'Production Core', details: 'Edge deployments, preview environments, custom domains, SSL certs' },
      { name: 'PostgreSQL & MySQL', level: 'Production', details: 'Relational database schema modeling, foreign key constraints, connection pooling' },
      { name: 'Redis', level: 'Production', details: 'In-memory caching layer, pub/sub queues, rate limiting, session storage' }
    ],
    productionMetrics: [
      'Automated testing pipeline coverage verifying code cleanliness on pull requests',
      'Zero-downtime rolling deployments on Vercel and containerized nodes',
      'Secrets-detection heuristics contribution to open-source developer tooling'
    ],
    associatedProjects: [
      { name: 'StandBharat Cloud Infra', tech: 'Docker, FastAPI, Redis, AWS', desc: 'Scalable containerized deployment for agentic marketing platform' },
      { name: 'gstack CI/CD', tech: 'GitHub Actions, Node.js', desc: 'Test-audit branch resolution & security contributions' }
    ]
  }
];

export default function TechStackSection() {
  const [selectedCategory, setSelectedCategory] = useState<TechCategory | null>(null);
  const [isDossierOpen, setIsDossierOpen] = useState<boolean>(false);
  const [isZoomed, setIsZoomed] = useState<boolean>(false);

  const handleOpenCategory = (cat: TechCategory) => {
    foley.playCrtRelay();
    setIsZoomed(true);
    // Allow the camera zoom push to start before settling into terminal view
    setTimeout(() => {
      setSelectedCategory(cat);
    }, 150);
  };

  const handleCloseCategory = () => {
    foley.playKeyClack();
    setSelectedCategory(null);
    setIsZoomed(false);
  };

  const handleOpenDossier = (e: React.MouseEvent) => {
    e.stopPropagation();
    foley.playPolaroidShuffle();
    setIsDossierOpen(true);
  };

  const handleCloseDossier = () => {
    foley.playKeyClack();
    setIsDossierOpen(false);
  };

  // Keyboard shortcut listener: ESC to close, 1-6 to switch channels
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (selectedCategory) {
          foley.playKeyClack();
          setSelectedCategory(null);
          setIsZoomed(false);
        } else if (isDossierOpen) {
          foley.playKeyClack();
          setIsDossierOpen(false);
        }
      } else if (selectedCategory) {
        const num = parseInt(e.key, 10);
        if (!isNaN(num) && num >= 1 && num <= TECH_CATEGORIES.length) {
          foley.playKeyClack();
          setSelectedCategory(TECH_CATEGORIES[num - 1]);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCategory, isDossierOpen]);

  return (
    <>
      <section
        id="techstack-section"
        className="techstack-lab-section"
        aria-label="Tech Stack - Hawkins National Laboratory Control Room"
      >
        {/* Full-bleed 16:9 Hawkins Lab Environment Stage with Zoom Animation */}
        <div className={`techstack-scene-stage ${isZoomed ? 'is-zoomed-in' : ''}`}>
          <div className="techstack-canvas-frame">
            {/* 1. Pristine Hawkins Lab Background (Inpainted clean, no watermarks) */}
            <Image
              src="/hawkins_lab_environment.jpg"
              alt="Hawkins National Laboratory Tech Stack Control Room"
              fill
              priority
              sizes="100vw"
              unoptimized
              className="hawkins-lab-bg"
            />

            {/* 2. CRT Scanline Mesh & Subtle Atmospheric Grain */}
            <div className="crt-scanline-mesh" />
            <div className="hawkins-lab-vignette" />

            {/* 3. Main Central Terminal Hitbox (Clean, zero hover box / no tooltip) */}
            <div
              className="main-crt-terminal-trigger"
              onClick={() => handleOpenCategory(TECH_CATEGORIES[0])}
              role="button"
              tabIndex={0}
              aria-label="Main CRT Screen: Access Hawkins Lab Tech Stack architecture terminal"
            />

            {/* Handwritten pointer cue letting visitors know the screens are clickable */}
            <div
              className="techstack-pointer-callout"
              onClick={() => handleOpenCategory(TECH_CATEGORIES[0])}
              role="button"
              tabIndex={0}
              aria-label="Click any screen to view Tech Stack"
            >
              <span className="techstack-callout-text">Click any screen</span>
              <svg
                className="techstack-curved-arrow-svg"
                viewBox="0 0 130 70"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <marker
                    id="tech-arrow-head"
                    viewBox="0 0 12 12"
                    refX="9"
                    refY="6"
                    markerWidth="8"
                    markerHeight="8"
                    orient="auto"
                  >
                    <path d="M 1 1 L 10 6 L 1 11 Z" fill="#5ce68a" />
                  </marker>
                </defs>
                <path
                  d="M 14 52 C 45 54, 82 36, 118 18"
                  stroke="#5ce68a"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeDasharray="5 4"
                  markerEnd="url(#tech-arrow-head)"
                />
              </svg>
            </div>

            {/* 4. The 6 Interactive CRT Monitors Row Hitboxes (Zero hover boxes / no tooltip) */}
            <div className="crt-monitors-row" role="region" aria-label="Interactive Tech Stack CRT Monitors">
              {TECH_CATEGORIES.map((cat, idx) => (
                <div
                  key={cat.id}
                  className={`crt-monitor-cell monitor-slot-${idx + 1}`}
                  onClick={() => handleOpenCategory(cat)}
                  role="button"
                  tabIndex={0}
                  aria-label={`Inspect ${cat.name} Tech Stack`}
                >
                  <div className="crt-screen-hitbox" />
                </div>
              ))}
            </div>

            {/* 5. Interactive Confidential Dossier Folder on Desk (Bottom Left) */}
            <div
              className="desk-confidential-dossier-trigger"
              onClick={handleOpenDossier}
              role="button"
              tabIndex={0}
              aria-label="Confidential Experience Dossier & Resume"
            >
              <div className="dossier-pointer-callout">
                <span className="dossier-callout-text">Resume</span>
                <svg
                  className="dossier-curved-arrow-svg"
                  viewBox="0 0 90 60"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <marker
                      id="dossier-arrow-head"
                      viewBox="0 0 12 12"
                      refX="9"
                      refY="6"
                      markerWidth="8"
                      markerHeight="8"
                      orient="auto"
                    >
                      <path d="M 1 1 L 10 6 L 1 11 Z" fill="#ff3b3b" />
                    </marker>
                  </defs>
                  <path
                    d="M 78 10 C 60 36, 36 44, 12 38"
                    stroke="#ff3b3b"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeDasharray="5 4"
                    markerEnd="url(#dossier-arrow-head)"
                  />
                </svg>
              </div>
            </div>

            {/* 6. Hawkins Lab Lamp Ambient Glow */}
            <div className="hawkins-lamp-ambient-glow" />
          </div>

          {/* Mobile Quick Bar (visible only on <= 768px where side monitors crop) */}
          <div className="mobile-tech-bar" role="navigation" aria-label="Mobile Tech Stack Categories">
            {TECH_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className="mobile-scene-pill"
                onClick={() => handleOpenCategory(cat)}
              >
                {cat.name}
              </button>
            ))}
            <button
              type="button"
              className="mobile-scene-pill mobile-pill-accent"
              onClick={handleOpenDossier}
            >
              RESUME
            </button>
          </div>
        </div>
      </section>

      {/* --- SIMPLIFIED COMPUTER SCREEN VIEW --- */}
      {selectedCategory && (
        <div
          className="terminal-modal-overlay"
          onClick={handleCloseCategory}
          role="dialog"
          aria-modal="true"
          aria-label={`Tech Stack: ${selectedCategory.name}`}
        >
          <div
            className="terminal-screen-monitor"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="terminal-crt-bezel">
              <div className="terminal-crt-glass">
                <div className="terminal-scanlines" />
                <div className="terminal-crt-curvature" />

                {/* Minimal Top Bar */}
                <div className="terminal-top-status">
                  <span className="terminal-host">TECH STACK</span>
                  <button
                    type="button"
                    className="terminal-exit-btn"
                    onClick={handleCloseCategory}
                    aria-label="Close screen"
                  >
                    Close (Esc)
                  </button>
                </div>

                {/* Clean Text Tabs */}
                <div className="terminal-nav-bar">
                  {TECH_CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      className={`terminal-nav-btn ${selectedCategory.id === cat.id ? 'is-active' : ''}`}
                      onClick={() => {
                        foley.playKeyClack();
                        setSelectedCategory(cat);
                      }}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>

                {/* Clean, Airy Content Area */}
                <div className="terminal-screen-content">
                  <div className="terminal-category-header">
                    <h2 className="terminal-cat-title">{selectedCategory.title}</h2>
                    <p className="terminal-cat-desc">{selectedCategory.overview}</p>
                  </div>

                  {/* Clean 2-Column List (No Boxes) */}
                  <div className="terminal-tech-grid">
                    {selectedCategory.technologies.map((t) => (
                      <div key={t.name} className="terminal-tech-item">
                        <div className="terminal-tech-name">{t.name}</div>
                        <div className="terminal-tech-details">{t.details}</div>
                      </div>
                    ))}
                  </div>

                  {/* Simple Bottom Section: Projects */}
                  <div className="terminal-projects-footer">
                    <div className="terminal-section-label">Applied in</div>
                    <div className="terminal-projects-inline">
                      {selectedCategory.associatedProjects.map((p) => (
                        <div key={p.name} className="terminal-project-line">
                          <span className="proj-title">{p.name}</span>
                          <span className="proj-sep"> — </span>
                          <span className="proj-desc">{p.desc}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --- CONFIDENTIAL DOSSIER (SIMPLIFIED) --- */}
      {isDossierOpen && (
        <div
          className="terminal-modal-overlay"
          onClick={handleCloseDossier}
          role="dialog"
          aria-modal="true"
          aria-label="Resume & Experience"
        >
          <div className="terminal-screen-monitor terminal-monitor-compact" onClick={(e) => e.stopPropagation()}>
            <div className="terminal-crt-bezel">
              <div className="terminal-crt-glass">
                <div className="terminal-scanlines" />
                <div className="terminal-top-status">
                  <span className="terminal-host">DOSSIER</span>
                  <button
                    type="button"
                    className="terminal-exit-btn"
                    onClick={handleCloseDossier}
                  >
                    Close (Esc)
                  </button>
                </div>
                <div className="terminal-screen-content">
                  <h2 className="terminal-cat-title">Atharva Wani — Resume</h2>
                  <p className="terminal-cat-desc" style={{ marginBottom: '24px' }}>
                    View full experience on the Experience bulletin board in the next section, or open the PDF resume below.
                  </p>
                  <a
                    href="/Atharva_wani_AI.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="terminal-resume-link"
                  >
                    Open Resume (PDF) ↗
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

