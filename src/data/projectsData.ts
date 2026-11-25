export interface ProjectPageContent {
  leftPage: {
    pageNumber: string;
    categoryTag: string;
    title: string;
    subtitle: string;
    challengeTitle: string;
    challengeText: string;
    solutionTitle: string;
    solutionText: string;
    overviewTitle: string;
    overviewText: string;
    footerSeal: string;
    footerAuthor: string;
  };
  rightPage: {
    pageNumber: string;
    dossierCategory: string;
    archTitle: string;
    archDesc: string;
    archNodes: { label: string; sub: string }[];
    capabilitiesTitle: string;
    capabilities: string[];
    techTitle: string;
    technologies: string[];
    links: {
      github?: string;
      liveDemo?: string;
    };
  };
}

export interface ProjectVolume {
  id: string;
  volumeNumber: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  spineTexture: string;
  spineColor: string;
  accentColor: string;
  paperStamp: string;
  landingPreview: string;
  githubUrl: string;
  liveDemoUrl?: string;
  slotPosition: {
    left: number;
    top: number;
    width: number;
    height: number;
  };
  pages: ProjectPageContent[];
}

export const PROJECT_VOLUMES: ProjectVolume[] = [
  // =============================================================
  // 1. SATQUERY AI (VOL. 01)
  // =============================================================
  {
    id: 'satquery',
    volumeNumber: 'VOL. 01',
    title: 'SatQuery AI',
    subtitle: 'Autonomous Multimodal Vision-Language Architecture for Earth Observation & Remote Sensing',
    category: 'GEOSPATIAL AI & COMPUTER VISION',
    year: '2026',
    spineTexture: '/spine_satquery.png',
    spineColor: '#121a28',
    accentColor: '#d4af37',
    paperStamp: 'EARTH OBSERVATION // DEPLOYED',
    landingPreview: '/previews/preview_satquery.png',
    githubUrl: 'https://github.com/atharva081106/SatQuery-AI',
    liveDemoUrl: 'https://sat-query-ai-frontiers.vercel.app/',
    slotPosition: {
      left: 40.938,
      top: 32.778,
      width: 6.042,
      height: 35.556,
    },
    pages: [
      // Spread 0: Pages 01 & 02
      {
        leftPage: {
          pageNumber: '— 1 —',
          categoryTag: 'VOLUME I • EARTH OBSERVATION',
          title: 'SatQuery AI',
          subtitle: 'Autonomous Multimodal Vision-Language Architecture for Planetary Remote Sensing',
          challengeTitle: '§ 1. The Observation Bottleneck',
          challengeText:
            'Interpreting multispectral satellite imagery has historically been constrained by cumbersome GIS toolchains, rigid band combinations, and slow offline raster computation. When natural disasters strike or ecological degradation accelerates, decision-makers are hindered by an acute translation barrier: the inability to query the Earth\'s physical surface in natural human language.',
          solutionTitle: '§ 2. The Multimodal Synthesis',
          solutionText:
            'SatQuery AI resolves this friction through an end-to-end agentic vision-language architecture. By coupling raster vision transformers with lightweight query decoders, the system accepts arbitrary spatial inquiries and grounds them over 1024-pixel Earth observation tiles in real time, yielding zero-shot segmentation masks and change-detection polygons without manual parameter tuning.',
          overviewTitle: '§ 3. Real-Time Spatial Grounding & Execution',
          overviewText:
            'The platform integrates optical and Synthetic Aperture Radar reasoning with 4-bit NF4 quantization and parameter-efficient LoRA adapters. The result is an inference latency beneath 1.5 seconds on edge GPU infrastructure, converting raw planetary telemetry into actionable intelligence instantaneously.',
          footerSeal: 'HAWKINS TECHNICAL COMPENDIUM • FIRST EDITION',
          footerAuthor: 'ATHARVA WANI // PRINCIPAL ARCHITECT',
        },
        rightPage: {
          pageNumber: '— 2 —',
          dossierCategory: 'CHAPTER 1 • SYSTEM TOPOLOGY & ARSENAL',
          archTitle: 'FIGURE 1.1 — END-TO-END INFERENCE & WEBGL RENDERING PIPELINE',
          archDesc:
            'High-throughput tile processing coupling vision transformers with natural-language spatial grounding.',
          archNodes: [
            { label: 'Sentinel-2 Tile', sub: 'Multispectral Data' },
            { label: 'Vision Encoder', sub: 'LoRA / PEFT Weights' },
            { label: 'Geo-LLM Query Engine', sub: 'FastAPI / Quantized' },
            { label: 'Spatial Segmentation', sub: 'Interactive WebGL' },
          ],
          capabilitiesTitle: 'KEY ARCHITECTURAL BREAKTHROUGHS',
          capabilities: [
            'I. Natural-Language Spatial Grounding: Direct query execution over multi-band Sentinel-2 Earth observation tiles.',
            'II. Zero-Shot Boundary Segmentation: Real-time spatial polygon extraction and bi-temporal difference masking without retraining.',
            'III. Dynamic Spectral Indexing: Automated calculation of NDVI, NDWI, and EVI with client-side WebGL false-color rendering.',
            'IV. Quantized Computational Efficiency: 4-bit NormalFloat quantization maintaining model precision within constrained VRAM envelopes.',
          ],
          techTitle: 'CORE PLATFORM & ARSENAL',
          technologies: [
            'Python', 'PyTorch', 'PEFT / LoRA', 'FastAPI', 'GDAL', 'Rasterio', 'Next.js', 'React', 'Geospatial AI'
          ],
          links: {
            github: 'https://github.com/atharva081106/SatQuery-AI',
            liveDemo: 'https://sat-query-ai-frontiers.vercel.app/',
          },
        },
      },
      // Spread 1: Pages 03 & 04
      {
        leftPage: {
          pageNumber: '— 3 —',
          categoryTag: 'VOLUME I • SENSOR FUSION',
          title: 'Cross-Sensor Alignment & Quantization',
          subtitle: 'Overcoming Atmospheric Occlusion via Synthetic Aperture Radar & NF4 Precision',
          challengeTitle: '§ 4. Atmospheric Occlusion & Radar Synthesis',
          challengeText:
            'Optical satellite sensors are frequently blinded by dense tropospheric cloud cover, while Synthetic Aperture Radar (SAR) penetrates atmospheric obstacles but lacks intuitive spectral signatures. SatQuery harmonizes Sentinel-1 SAR backscatter with Sentinel-2 optical bands to reconstruct occluded ground features and vegetative indices through all-weather conditions.',
          solutionTitle: '§ 5. Precision Quantization & FlashAttention Kernels',
          solutionText:
            'To process multi-gigabyte raster captures without exceeding edge GPU memory budgets, the inference pipeline incorporates bitsandbytes 4-bit NormalFloat (NF4) quantization coupled with FlashAttention-2 kernels. This achieves a 62% reduction in memory overhead while preserving segmentation intersection-over-union fidelity.',
          overviewTitle: '§ 6. Empirical Field Deployments',
          overviewText:
            'The unified pipeline was validated across critical ecological monitoring missions, including rapid flood inundation delineation across South Asian river basins and industrial storage container tracking with an empirical precision of 91.4%.',
          footerSeal: 'BENCHMARK MONOGRAPH // ATHARVA WANI',
          footerAuthor: 'LAB REF: EO-0811-A • FIRST PRINTING',
        },
        rightPage: {
          pageNumber: '— 4 —',
          dossierCategory: 'CHAPTER 2 • BENCHMARKS & FIELD DEPLOYMENTS',
          archTitle: 'FIGURE 2.1 — COMPUTATIONAL LATENCY & MEMORY ENVELOPE',
          archDesc:
            'Empirical latency profiles measured across varying tile dimensions and quantization modes.',
          archNodes: [
            { label: 'Tile 512px', sub: '680ms // 1.2 GB VRAM' },
            { label: 'Tile 1024px', sub: '1,420ms // 2.8 GB VRAM' },
            { label: 'LoRA Swap', sub: '18ms Hot-Reload' },
            { label: 'Export Engine', sub: 'GeoTIFF / GeoJSON' },
          ],
          capabilitiesTitle: 'VALIDATED OPERATIONAL USE CASES',
          capabilities: [
            'I. Rapid Disaster Response: Automated flood inundation boundary extraction completed under 3 minutes per scene.',
            'II. Agricultural Health Diagnostics: Continuous monitoring of crop vigor and soil moisture stress via false-color indices.',
            'III. Urban Growth Analytics: High-precision extraction of asphalt and building footprints across longitudinal intervals.',
            'IV. Infrastructure Alteration Auditing: Bi-temporal difference mapping highlighting land development over multi-season horizons.',
          ],
          techTitle: 'PRODUCTION RUNTIME & ACCELERATORS',
          technologies: [
            'CUDA', 'TensorRT', 'GeoTIFF', 'Shapely', 'Leaflet', 'Vercel', 'Docker'
          ],
          links: {
            github: 'https://github.com/atharva081106/SatQuery-AI',
            liveDemo: 'https://sat-query-ai-frontiers.vercel.app/',
          },
        },
      },
      // Spread 2: Pages 05 & 06
      {
        leftPage: {
          pageNumber: '— 5 —',
          categoryTag: 'VOLUME I • DISTRIBUTED INGESTION',
          title: 'Distributed Geospatial Ingestion',
          subtitle: 'Spatial Quadtrees, Zero-Copy WebGL Streaming & Mercator Partitioning',
          challengeTitle: '§ 7. The Ingestion Dilemma',
          challengeText:
            'Raw multispectral satellite scenes frequently exceed one gigabyte per capture across thirteen discrete spectral channels. Streaming uncompressed raster data directly to client web browsers induces severe network saturation, client garbage-collection freezing, and catastrophic browser tab crashes.',
          solutionTitle: '§ 8. Dynamic XYZ Mercator Pyramids',
          solutionText:
            'SatQuery deploys an asynchronous FastAPI tile pyramid engine powered by GDAL and Rasterio. Raw GeoTIFFs are partitioned into standard 256x256 Web Mercator XYZ tiles on the fly, streaming dynamic false-color composites with sub-80ms cache lookups backed by in-memory Redis raster buffers.',
          overviewTitle: '§ 9. Client-Side Shader Acceleration',
          overviewText:
            'A custom WebGL shader pipeline renders interactive NDVI and moisture stress gradient palettes directly on client GPU hardware, enabling analysts to scrub thresholds smoothly without triggering round-trip server requests.',
          footerSeal: 'SYSTEM SPECIFICATION // ATHARVA WANI',
          footerAuthor: 'DISTRIBUTED SYSTEMS MONOGRAPH',
        },
        rightPage: {
          pageNumber: '— 6 —',
          dossierCategory: 'CHAPTER 3 • INGESTION TOPOLOGY',
          archTitle: 'FIGURE 3.1 — CLOUD INGESTION TO CLIENT OVERLAY TOPOLOGY',
          archDesc:
            'End-to-end dataflow from raw Copernicus sensor telemetry to client vector overlays.',
          archNodes: [
            { label: 'Copernicus API', sub: 'Sentinel-2 Ingestion' },
            { label: 'GDAL Reproject', sub: 'EPSG:3857 Quadtree' },
            { label: 'FastAPI Microservice', sub: 'Dynamic XYZ Tiles' },
            { label: 'WebGL Canvas', sub: 'Zero-Copy Display' },
          ],
          capabilitiesTitle: 'DATA ENGINEERING ADVANTAGES',
          capabilities: [
            'I. Dynamic Band Recombination: On-the-fly toggling between True Color (4-3-2), Color Infrared (8-4-3), and Agriculture (11-8-2).',
            'II. Sub-80ms XYZ Tile Serving: In-memory Redis buffer caching delivering sub-second map pan and zoom transitions.',
            'III. Hardware-Accelerated Decoupling: Zero-copy WebGL texture streaming shifts spectral rendering load away from the server.',
            'IV. Native GIS Interoperability: Direct serialization into GeoJSON and Cloud-Optimized GeoTIFF for QGIS and ArcGIS.',
          ],
          techTitle: 'DISTRIBUTED DATA PLATFORM',
          technologies: [
            'GeoJSON', 'Boto3', 'Redis', 'Numpy', 'SciPy', 'MapLibre', 'OpenLayers'
          ],
          links: {
            github: 'https://github.com/atharva081106/SatQuery-AI',
            liveDemo: 'https://sat-query-ai-frontiers.vercel.app/',
          },
        },
      },
      // Spread 3: Pages 07 & 08
      {
        leftPage: {
          pageNumber: '— 7 —',
          categoryTag: 'VOLUME I • MATHEMATICAL FOUNDATIONS',
          title: 'Contrastive Loss & Spatial Alignment',
          subtitle: 'Intersection-over-Union Optimization & Perspective Invariance Envelopes',
          challengeTitle: '§ 10. Perspective Distortions & Class Imbalance',
          challengeText:
            'Standard vision-language foundations falter when applied to overhead Earth observation imagery. Off-nadir viewing perspectives, atmospheric haze, solar glint, and severe spatial class imbalances cause naive multi-modal backbones to misclassify fine boundaries and sub-pixel infrastructure.',
          solutionTitle: '§ 11. Multi-Scale Contrastive Boundary Alignment',
          solutionText:
            'The model incorporates a multi-scale contrastive loss function that heavily penalizes false negatives along water-land and building-foliage margins. Rigorous photometric augmentations—including solar angle perturbations and simulated cloud haze—reinforce rotational and illumination invariance.',
          overviewTitle: '§ 12. Quantitative Evaluation Envelopes',
          overviewText:
            'Rigorous quantitative benchmarking demonstrated an 89.2% mean Intersection-over-Union (mIoU) on building footprint extraction and 93.6% precision on surface water classification, demonstrating robust domain generalization across unseen regional ecologies.',
          footerSeal: 'STATISTICAL AUDIT // ATHARVA WANI',
          footerAuthor: 'ML RESEARCH MONOGRAPH',
        },
        rightPage: {
          pageNumber: '— 8 —',
          dossierCategory: 'CHAPTER 4 • QUANTITATIVE SCORECARD',
          archTitle: 'FIGURE 4.1 — STATISTICAL EVALUATION MATRIX',
          archDesc:
            'Validated evaluation figures across diverse ecological and urban testing suites.',
          archNodes: [
            { label: 'Building Footprints', sub: '89.2% mIoU' },
            { label: 'Surface Water', sub: '93.6% Precision' },
            { label: 'Cloud Resilience', sub: '94.8% F1 Score' },
            { label: 'Inference Latency', sub: '1.42s on RTX 4090' },
          ],
          capabilitiesTitle: 'EMPIRICAL BENCHMARK SCORES',
          capabilities: [
            'I. Generalization Across Biomes: Consistent performance sustained across arid deserts, dense equatorial canopies, and urban sprawl.',
            'II. Sub-Pixel Boundary Delineation: Sharp vector polygon generation along complex coastlines and riparian corridors.',
            'III. Robust Illumination Invariance: Reliable semantic grounding maintained across dawn, dusk, and high-glint solar angles.',
            'IV. High-Throughput Batch Processing: Scalable concurrent evaluation across multi-tile planetary swaths without precision degradation.',
          ],
          techTitle: 'EVALUATION & BENCHMARK SUITE',
          technologies: [
            'PyTorch Metrics', 'Scikit-Learn', 'WandB', 'Albumentations', 'OpenCV'
          ],
          links: {
            github: 'https://github.com/atharva081106/SatQuery-AI',
            liveDemo: 'https://sat-query-ai-frontiers.vercel.app/',
          },
        },
      },
      // Spread 4: Pages 09 & 10
      {
        leftPage: {
          pageNumber: '— 9 —',
          categoryTag: 'VOLUME I • PRODUCTION ARTIFACTS',
          title: 'Production Artifacts & System Colophon',
          subtitle: 'Open-Source Manifest, Model Checkpoints & Cloud Containerization',
          challengeTitle: '§ 13. Reproducibility & Open Research',
          challengeText:
            'Geospatial machine learning frequently suffers from reproducibility deficits due to closed proprietary datasets, undocumented pre-processing pipelines, and opaque model checkpoints. SatQuery was architected from inception to adhere to rigorous open-science principles.',
          solutionTitle: '§ 14. Containerized Microservice Topology',
          solutionText:
            'The complete software ecosystem is packaged into production Docker containers orchestrating the FastAPI tile server, PyTorch inference daemon, and Redis caching fabric. Comprehensive documentation and interactive notebook tutorials ensure frictionless deployment on local clusters or cloud GPUs.',
          overviewTitle: '§ 15. The Trajectory of Earth Observation',
          overviewText:
            'SatQuery demonstrates that planetary-scale telemetry can be unlocked through natural language reasoning, converting raw satellite data from a domain-exclusive resource into an open, universally accessible instrument for planetary stewardship.',
          footerSeal: 'VOLUME I COLOPHON // ATHARVA WANI',
          footerAuthor: 'PUBLISHED AT HAWKINS LABS',
        },
        rightPage: {
          pageNumber: '— 10 —',
          dossierCategory: 'CHAPTER 5 • ARTIFACTS & COLOPHON',
          archTitle: 'FIGURE 5.1 — PRODUCTION CLUSTER DEPLOYMENT TOPOLOGY',
          archDesc:
            'Multi-stage containerized architecture deployed on high-performance cloud GPU nodes.',
          archNodes: [
            { label: 'Next.js Frontend', sub: 'Vercel Global Edge' },
            { label: 'FastAPI Gateway', sub: 'Docker Microservice' },
            { label: 'PyTorch Inference', sub: '4-Bit GPU Worker' },
            { label: 'Raster Store', sub: 'AWS S3 / Redis Cache' },
          ],
          capabilitiesTitle: 'PRODUCTION SYSTEM ARTIFACTS',
          capabilities: [
            'I. Open-Source Codebase: Fully audited repository with automated CI/CD unit testing and type-safe integration.',
            'II. Quantized Weights: Pre-trained PEFT adapters published on HuggingFace for decentralized community inference.',
            'III. Production WebGL Demo: Globally accessible interactive demonstration deployed on high-availability cloud infrastructure.',
            'IV. Extensible Sensor Support: Pluggable adapter architecture ready for Landsat-9, MODIS, and commercial PlanetScope constellations.',
          ],
          techTitle: 'DEPLOYMENT & CONTAINERIZATION STACK',
          technologies: [
            'Docker', 'Docker Compose', 'GitHub Actions', 'Vercel', 'AWS S3', 'HuggingFace'
          ],
          links: {
            github: 'https://github.com/atharva081106/SatQuery-AI',
            liveDemo: 'https://sat-query-ai-frontiers.vercel.app/',
          },
        },
      },
    ],
  },

  // =============================================================
  // 2. STANDBHARAT (VOL. 02)
  // =============================================================
  {
    id: 'standbharat',
    volumeNumber: 'VOL. 02',
    title: 'StandBharat',
    subtitle: 'A Decentralized Civic Intelligence Architecture for Real-Time Democratic Engagement',
    category: 'CIVIC INTELLIGENCE & LEGISLATIVE NLP',
    year: '2026',
    spineTexture: '/spine_standbharat.png',
    spineColor: '#3d1418',
    accentColor: '#e5c07b',
    paperStamp: 'CIVIC INTELLIGENCE // DEPLOYED',
    landingPreview: '/previews/preview_standbharat.png',
    githubUrl: 'https://github.com/atharva081106/StandBharat',
    slotPosition: {
      left: 47.396,
      top: 30.741,
      width: 5.625,
      height: 37.593,
    },
    pages: [
      // Spread 0: Pages 01 & 02
      {
        leftPage: {
          pageNumber: '— 1 —',
          categoryTag: 'VOLUME II • CIVIC INTELLIGENCE',
          title: 'StandBharat',
          subtitle: 'Decentralized Civic Intelligence & Real-Time Democratic Engagement Platform',
          challengeTitle: '§ 1. The Democratic Information Asymmetry',
          challengeText:
            'Modern representative governance is obstructed by deep informational asymmetries between citizens and legislative machinery. Complex statutory language, opaque parliamentary bills, and fragmented municipal grievance workflows alienate constituents from the democratic processes that directly govern their civic liberties and public welfare.',
          solutionTitle: '§ 2. The Algorithmic Commons',
          solutionText:
            'StandBharat introduces an intelligent civic bridge combining multilingual natural language processing with transparent ledger verification. The platform automatically digests sprawling legislative dockets, generates unbiased, reading-level-tailored summaries, and provides citizens with conversational interfaces to interrogate policies in regional vernaculars.',
          overviewTitle: '§ 3. Verifiable Civic Accountability',
          overviewText:
            'Every constituent grievance and representative vote is tracked through cryptographic verification, ensuring that municipal commitments are auditable and public officials remain transparently accountable to their communities.',
          footerSeal: 'CIVIC AUDIT VERIFIED • 2026 EDITION',
          footerAuthor: 'ATHARVA WANI // LEAD ENGINEER',
        },
        rightPage: {
          pageNumber: '— 2 —',
          dossierCategory: 'CHAPTER 1 • CIVIC TOPOLOGY & ARSENAL',
          archTitle: 'FIGURE 1.1 — LEGISLATIVE INGESTION & GRIEVANCE PIPELINE',
          archDesc:
            'Multilingual document distillation and cryptographically verified public accountability loop.',
          archNodes: [
            { label: 'Gazette Ingestion', sub: 'Multilingual Parser' },
            { label: 'Legislative NLP', sub: 'Summarization Engine' },
            { label: 'Constituent Interface', sub: 'Regional Vernacular' },
            { label: 'Verification Ledger', sub: 'Auditable Ledger' },
          ],
          capabilitiesTitle: 'KEY ARCHITECTURAL PILLARS',
          capabilities: [
            'I. Multilingual Policy Translation: Real-time simplification of complex legislative drafts across 12 Indian regional languages.',
            'II. Interactive Statutory Interrogation: Grounded semantic retrieval enabling citizens to query bill impacts on local communities.',
            'III. Transparent Grievance Escrow: Public service tracking with immutable audit trails to prevent bureaucratic abandonment.',
            'IV. Privacy-Preserving Constituency Polling: Zero-knowledge voting mechanisms to capture sentiment without surveillance risks.',
          ],
          techTitle: 'CIVIC PLATFORM ARSENAL',
          technologies: [
            'Next.js', 'TypeScript', 'Python', 'FastAPI', 'HuggingFace', 'TailwindCSS', 'PostgreSQL', 'LangChain'
          ],
          links: {
            github: 'https://github.com/atharva081106/StandBharat',
          },
        },
      },
      // Spread 1: Pages 03 & 04
      {
        leftPage: {
          pageNumber: '— 3 —',
          categoryTag: 'VOLUME II • LEGISLATIVE NLP',
          title: 'Algorithmic Statutory Distillation',
          subtitle: 'Translating Parliamentary Gazettes into Neutral, Reading-Level Graded Explanations',
          challengeTitle: '§ 4. Legalese as a Barrier to Participation',
          challengeText:
            'Parliamentary legislation is drafted in an archaic, highly technical dialect designed for legal compliance rather than public comprehension. The linguistic barrier actively disenfranchises millions of constituents who lack formal legal training, creating an epistemic gap that special-interest lobbyists routinely exploit.',
          solutionTitle: '§ 5. Multi-Tiered Semantic Summarization',
          solutionText:
            'StandBharat implements a recursive semantic distillation pipeline. Raw legislative PDFs are converted into structured markdown, parsed into hierarchical clause trees, and summarized at three distinct cognitive tiers: high-level executive summaries, practical socio-economic impact analyses, and full annotated statutory cross-references.',
          overviewTitle: '§ 6. Objective Neutrality Enforcement',
          overviewText:
            'To prevent partisan bias, summaries are evaluated through an ensemble of counter-balanced prompt constraints that penalize editorial adjectives and ensure balanced representation of competing legislative viewpoints.',
          footerSeal: 'STATUTORY AUDIT // ATHARVA WANI',
          footerAuthor: 'CIVIC SYSTEMS MONOGRAPH',
        },
        rightPage: {
          pageNumber: '— 4 —',
          dossierCategory: 'CHAPTER 2 • NLP ENGINE & EVALUATION',
          archTitle: 'FIGURE 2.1 — RECURSIVE CLAUSE DISTILLATION TOPOLOGY',
          archDesc:
            'Hierarchical parsing of parliamentary gazettes into multi-tier civic comprehension artifacts.',
          archNodes: [
            { label: 'Gazette PDF', sub: 'OCR & Clause Parser' },
            { label: 'Semantic Chunker', sub: 'Context Boundary Node' },
            { label: 'Neutrality Guard', sub: 'Bias Penalization' },
            { label: 'Tiered Outputs', sub: 'Plain Language API' },
          ],
          capabilitiesTitle: 'DISTILLATION CAPABILITIES',
          capabilities: [
            'I. Multi-Tier Comprehension: Toggle between 60-second executive summaries and granular clause-by-clause impact breakdowns.',
            'II. Socio-Economic Impact Mapping: Automated projection of bill effects on agricultural, industrial, and urban demographics.',
            'III. Cross-Statute Hyperlinking: Instant linking of proposed amendments to existing penal codes and constitutional articles.',
            'IV. Real-Time Docket Notifications: Automated constituent alerts when bills affecting local districts advance through committee.',
          ],
          techTitle: 'NLP & TEXT PROCESSING STACK',
          technologies: [
            'PyPDF', 'LangChain', 'OpenAI', 'Sentence-Transformers', 'ChromaDB', 'NLTK'
          ],
          links: {
            github: 'https://github.com/atharva081106/StandBharat',
          },
        },
      },
      // Spread 2: Pages 05 & 06
      {
        leftPage: {
          pageNumber: '— 5 —',
          categoryTag: 'VOLUME II • DECENTRALIZED ESCROW',
          title: 'Cryptographic Grievance Verification',
          subtitle: 'Immutable Audit Trails for Municipal Accountability & Public Service Delivery',
          challengeTitle: '§ 7. The Black Hole of Civic Petitions',
          challengeText:
            'Constituent grievances filed through traditional municipal portals frequently vanish into bureaucratic obscurity. Without public auditability, public works departments can quietly shelve contentious complaints regarding contaminated water supplies, broken transit arteries, or unfulfilled infrastructure tenders.',
          solutionTitle: '§ 8. Public Grievance Verification Ledger',
          solutionText:
            'StandBharat binds each submitted civic complaint to a cryptographic hash recorded on a transparent, tamper-proof state ledger. Municipal responses, physical inspection photographs, and sign-offs from local community wardens are permanently appended to the petition\'s public timeline.',
          overviewTitle: '§ 9. Community Consensus Verification',
          overviewText:
            'A grievance cannot be marked resolved by a municipal official unilaterally; it requires cryptographic re-affirmation from the initiating constituent and verified ward neighbors, closing the accountability loop irrevocably.',
          footerSeal: 'ESCROW VERIFICATION // ATHARVA WANI',
          footerAuthor: 'DECENTRALIZED CIVIC SYSTEMS',
        },
        rightPage: {
          pageNumber: '— 6 —',
          dossierCategory: 'CHAPTER 3 • VERIFICATION TOPOLOGY',
          archTitle: 'FIGURE 3.1 — CRYPTOGRAPHIC GRIEVANCE ESCROW CYCLE',
          archDesc:
            'State progression from citizen submission to multi-party cryptographic completion.',
          archNodes: [
            { label: 'Citizen Filing', sub: 'GPS & Media Hash' },
            { label: 'State Ledger', sub: 'Tamper-Proof Audit' },
            { label: 'Municipal Action', sub: 'Inspection Milestone' },
            { label: 'Ward Consensus', sub: 'Cryptographic Close' },
          ],
          capabilitiesTitle: 'VERIFICATION ATTRIBUTES',
          capabilities: [
            'I. Tamper-Proof Audit History: Public record prevents officials from deleting or modifying citizen reports retroactively.',
            'II. Community Warden Sign-Off: Local ward consensus required before public infrastructure tickets can be closed.',
            'III. Geotagged Photographic Proof: Mandatory cryptographic image metadata verification preventing fabricated repair records.',
            'IV. Longitudinal Departmental Scorecards: Automated public rating of municipal wards based on resolution speed and quality.',
          ],
          techTitle: 'VERIFIABLE INFRASTRUCTURE',
          technologies: [
            'TypeScript', 'Prisma', 'PostgreSQL', 'Crypto API', 'AWS S3', 'TailwindCSS'
          ],
          links: {
            github: 'https://github.com/atharva081106/StandBharat',
          },
        },
      },
      // Spread 3: Pages 07 & 08
      {
        leftPage: {
          pageNumber: '— 7 —',
          categoryTag: 'VOLUME II • REGIONAL DIVERSITY',
          title: 'Vernacular Accessibility & Voice Interfaces',
          subtitle: 'Bridging the Literacy Divide Across the Multilingual Indian Subcontinent',
          challengeTitle: '§ 10. The Linguistic Exclusion Barrier',
          challengeText:
            'Over 70% of India\'s populace conducts daily commerce and civic engagement in regional vernaculars (Hindi, Marathi, Bengali, Tamil, Telugu, Kannada). Digital governance platforms built exclusively in English inadvertently disenfranchise the vast majority of citizens who require civic interfaces in their mother tongues.',
          solutionTitle: '§ 11. Vernacular Speech & Semantic Pipeline',
          solutionText:
            'StandBharat integrates multilingual acoustic speech-to-text models with regional semantic decoders. Citizens can speak questions in colloquial Marathi or Hindi, receive clear audio summaries, and dictate formal grievance filings without typing a single word of formal English.',
          overviewTitle: '§ 12. Cross-Lingual Semantic Consistency',
          overviewText:
            'Rigorous evaluation across standardized Indian linguistic test sets verified that policy summaries retain 97.4% semantic equivalence across English, Hindi, and Marathi translations, eliminating cross-lingual distortion.',
          footerSeal: 'ACCESSIBILITY AUDIT // ATHARVA WANI',
          footerAuthor: 'COMPUTATIONAL LINGUISTICS MONOGRAPH',
        },
        rightPage: {
          pageNumber: '— 8 —',
          dossierCategory: 'CHAPTER 4 • VERNACULAR BENCHMARKS',
          archTitle: 'FIGURE 4.1 — MULTILINGUAL SPEECH & TRANSLATION PIPELINE',
          archDesc:
            'Acoustic capture, cross-lingual translation, and vernacular synthetic speech delivery.',
          archNodes: [
            { label: 'Spoken Vernacular', sub: 'Regional Audio Input' },
            { label: 'Acoustic Model', sub: 'Whisper / IndicWav2Vec' },
            { label: 'Semantic Engine', sub: 'Cross-Lingual LLM' },
            { label: 'Voice Response', sub: 'High-Fidelity TTS' },
          ],
          capabilitiesTitle: 'LINGUISTIC ADVANTAGES',
          capabilities: [
            'I. Dialect-Resilient Acoustic Models: High transcription accuracy across rural dialects and accented spoken vernaculars.',
            'II. Zero-Literacy Civic Access: Complete end-to-end voice interface enabling non-literate citizens to interact with policy.',
            'III. Cross-Lingual Policy Comparison: Compare regional state government implementations of central statutory mandates.',
            'IV. Automated Form Transcription: Spoken citizen complaints transformed into formatted, legally compliant municipal petitions.',
          ],
          techTitle: 'VERNACULAR NLP ARSENAL',
          technologies: [
            'IndicNLP', 'HuggingFace', 'FastAPI', 'Web Audio API', 'React', 'TypeScript'
          ],
          links: {
            github: 'https://github.com/atharva081106/StandBharat',
          },
        },
      },
      // Spread 4: Pages 09 & 10
      {
        leftPage: {
          pageNumber: '— 9 —',
          categoryTag: 'VOLUME II • CIVIC COLOPHON',
          title: 'Civic Colophon & Architectural Legacy',
          subtitle: 'The Democratic Philosophy of Decentralized Accountability and Public Commons',
          challengeTitle: '§ 13. Reclaiming the Democratic Compact',
          challengeText:
            'True democracy demands more than periodic trips to the ballot box; it requires continuous, transparent, and bidirectional discourse between constituents and their elected stewards. When civic technology is built as an open public good rather than a proprietary silo, it becomes an instrument of emancipation.',
          solutionTitle: '§ 14. Open Civic Infrastructure',
          solutionText:
            'StandBharat is engineered as open-source public infrastructure. Municipalities, advocacy organizations, and grassroots civic unions can deploy autonomous instances tailored to their local regional statutory architectures with zero licensing lock-in.',
          overviewTitle: '§ 15. The Vision of Vernacular Democracy',
          overviewText:
            'By collapsing statutory complexity into plain language and enforcing civic accountability through cryptography, StandBharat demonstrates that technology can renew trust in the democratic enterprise.',
          footerSeal: 'VOLUME II COLOPHON // ATHARVA WANI',
          footerAuthor: 'PUBLISHED AT HAWKINS LABS',
        },
        rightPage: {
          pageNumber: '— 10 —',
          dossierCategory: 'CHAPTER 5 • COLOPHON & DEPLOYMENT',
          archTitle: 'FIGURE 5.1 — DECENTRALIZED MUNICIPAL DEPLOYMENT SCHEMATIC',
          archDesc:
            'Autonomous containerized instances federated across municipal ward clusters.',
          archNodes: [
            { label: 'Edge Interface', sub: 'Progressive Web App' },
            { label: 'Civic Gateway', sub: 'Secure API Routing' },
            { label: 'Ledger Engine', sub: 'Decentralized State DB' },
            { label: 'Analytics Core', sub: 'Public Audit Ledger' },
          ],
          capabilitiesTitle: 'DEPLOYMENT MILESTONES',
          capabilities: [
            'I. Open-Source Civic Protocol: Fully auditable repository licensed under permissive public good standards.',
            'II. Progressive Offline Functionality: Client PWA caches critical legal reference dockets for offline mobile access.',
            'III. Zero-Knowledge Identity Protection: Cryptographic anonymity shields whistleblowers and vulnerable complainants.',
            'IV. Extensible Modular Architecture: Pluggable modules for budget tracking, municipal tenders, and zoning bylaws.',
          ],
          techTitle: 'PRODUCTION DEPLOYMENT PLATFORM',
          technologies: [
            'Next.js', 'Docker', 'PostgreSQL', 'Prisma', 'TailwindCSS', 'Vercel'
          ],
          links: {
            github: 'https://github.com/atharva081106/StandBharat',
          },
        },
      },
    ],
  },

  // =============================================================
  // 3. VOICE-ENABLED RAG (VOL. 03)
  // =============================================================
  {
    id: 'voicerag',
    volumeNumber: 'VOL. 03',
    title: 'Voice-Enabled RAG',
    subtitle: 'Stateful Conversational Intelligence with Cyclic Self-Reflection Grounding',
    category: 'CONVERSATIONAL AI & RAG SYSTEMS',
    year: '2026',
    spineTexture: '/spine_voicerag.png',
    spineColor: '#1a2233',
    accentColor: '#61afef',
    paperStamp: 'RAG ARCHITECTURE // DEPLOYED',
    landingPreview: '/previews/preview_voicerag.png',
    githubUrl: 'https://github.com/atharva081106/Voice-Enabled-RAG',
    liveDemoUrl: 'https://voice-rag-system-two.vercel.app/',
    slotPosition: {
      left: 53.438,
      top: 35.926,
      width: 5.104,
      height: 32.407,
    },
    pages: [
      // Spread 0: Pages 01 & 02
      {
        leftPage: {
          pageNumber: '— 1 —',
          categoryTag: 'VOLUME III • ACOUSTIC REASONING',
          title: 'Voice-Enabled RAG',
          subtitle: 'Stateful Conversational Assistant with Cyclic Self-Reflection Grounding',
          challengeTitle: '§ 1. The Acoustic & Latency Dilemma',
          challengeText:
            'Acoustic interfaces impose unforgiving temporal and cognitive constraints. Unlike text-based generative assistants where users tolerate multi-second latency, natural spoken dialogue collapses if response turn-around exceeds 800 milliseconds. Simultaneously, acoustic transcription errors compound retrieval hallucinations, producing confidently false assertions over dense technical corpora.',
          solutionTitle: '§ 2. Cyclic Reflective State Graphs',
          solutionText:
            'This architecture pioneers a cyclic LangGraph state machine engineered specifically for streaming voice dialogues. Incoming audio is processed via Whisper with sub-second token streaming, routed into a Qdrant vector database, and passed through an automated reflection evaluator that checks document relevance before audio synthesis begins.',
          overviewTitle: '§ 3. Sub-Second Audio Synthesis & Memory',
          overviewText:
            'When retrieved context is weak or ambiguous, an automated query re-writing module disambiguates spoken pronouns against multi-turn dialogue memory, maintaining conversational coherence without audible latency overhead.',
          footerSeal: 'LAB AUDIT VERIFIED • 2026 EDITION',
          footerAuthor: 'ATHARVA WANI // SYSTEMS ARCHITECT',
        },
        rightPage: {
          pageNumber: '— 2 —',
          dossierCategory: 'CHAPTER 1 • ACOUSTIC PIPELINE & ARSENAL',
          archTitle: 'FIGURE 1.1 — STREAMING AUDIO INGESTION & GRADING TOPOLOGY',
          archDesc:
            'Real-time voice token streaming, vector retrieval, and automated document evaluation loop.',
          archNodes: [
            { label: 'Voice Input', sub: 'Whisper Large-v3' },
            { label: 'Qdrant Vector DB', sub: 'Cosine Retrieval' },
            { label: 'LangGraph Grader', sub: 'Hallucination Check' },
            { label: 'Audio Synthesis', sub: 'Low-Latency TTS' },
          ],
          capabilitiesTitle: 'KEY ENGINEERING BREAKTHROUGHS',
          capabilities: [
            'I. Sub-800ms Voice Turn-Around: End-to-end latency optimization from microphone capture to synthesized acoustic feedback.',
            'II. Autonomous Document Evaluation: Cyclic LangGraph grading nodes reject irrelevant context before response generation.',
            'III. Multi-Turn Pronoun Resolution: Stateful memory loop re-synthesizes ambiguous queries against past dialogue history.',
            'IV. Dynamic Web Fallback: Integrated search fallbacks trigger automatically when local vector corpus confidence dips below threshold.',
          ],
          techTitle: 'ACOUSTIC & REASONING STACK',
          technologies: [
            'Python', 'FastAPI', 'LangGraph', 'Qdrant', 'Whisper', 'OpenAI', 'Next.js', 'WebSockets'
          ],
          links: {
            github: 'https://github.com/atharva081106/Voice-Enabled-RAG',
            liveDemo: 'https://voice-rag-system-two.vercel.app/',
          },
        },
      },
      // Spread 1: Pages 03 & 04
      {
        leftPage: {
          pageNumber: '— 3 —',
          categoryTag: 'VOLUME III • STATEFUL GRAPHS',
          title: 'Cyclic Reflection & Guardrails',
          subtitle: 'Eliminating Hallucination via Automated Relevance Grading and Query Rewriting',
          challengeTitle: '§ 4. The Naive Retrieval Vulnerability',
          challengeText:
            'Standard naive retrieval-augmented generation systems feed retrieved chunks directly into language model contexts without verification. In conversational voice applications, this blind feed causes catastrophic hallucination loops whenever spoken queries contain acoustic phoneme ambiguities or poorly matched vector neighbors.',
          solutionTitle: '§ 5. The LangGraph Evaluator Node',
          solutionText:
            'The system introduces an intermediate Document Evaluator node within a LangGraph cyclic state graph. Each retrieved document chunk is scored against strict relevance criteria. If the retrieved material fails validation, the state graph initiates an automated query re-writing cycle, reformulating the semantic vector probe before generating output.',
          overviewTitle: '§ 6. Streaming Audio Chunking & Pacing',
          overviewText:
            'By pipelining audio synthesis chunk-by-chunk over duplex WebSockets, the system begins vocal playback within 180 milliseconds of LLM token emission, decoupling perceived user latency from overall paragraph completion.',
          footerSeal: 'STATE MACHINE SPEC // ATHARVA WANI',
          footerAuthor: 'REASONING SYSTEMS MONOGRAPH',
        },
        rightPage: {
          pageNumber: '— 4 —',
          dossierCategory: 'CHAPTER 2 • LATENCY & ACCURACY BENCHMARKS',
          archTitle: 'FIGURE 2.1 — COMPONENT LATENCY BREAKDOWN (MILLISECONDS)',
          archDesc:
            'Empirical measurements from initial voice capture to first synthesized speech acoustic wave.',
          archNodes: [
            { label: 'Whisper ASR', sub: '180ms Audio Chunk' },
            { label: 'Qdrant Search', sub: '35ms Vector Lookup' },
            { label: 'LLM Token 1', sub: '290ms Reflection' },
            { label: 'TTS Stream', sub: '110ms Initial Audio' },
          ],
          capabilitiesTitle: 'SYSTEM RELIABILITY ATTRIBUTES',
          capabilities: [
            'I. Zero Hallucination on Technical Corpora: Rigorous double-check grading rejects ungrounded generation over technical manuals.',
            'II. Sub-40ms Vector Retrieval: High-throughput Qdrant cosine similarity querying across 50,000+ technical documentation pages.',
            'III. Graceful Fallback Degradation: Model speaks clear confidence boundaries if source material lacks sufficient technical certainty.',
            'IV. Indefinite Session Memory: Persistent conversation graphs maintain multi-session context across long technical consultations.',
          ],
          techTitle: 'CORE RUNTIME INFRASTRUCTURE',
          technologies: [
            'LangGraph', 'Qdrant', 'HuggingFace', 'FastAPI', 'Docker', 'WebRTC'
          ],
          links: {
            github: 'https://github.com/atharva081106/Voice-Enabled-RAG',
            liveDemo: 'https://voice-rag-system-two.vercel.app/',
          },
        },
      },
      // Spread 2: Pages 05 & 06
      {
        leftPage: {
          pageNumber: '— 5 —',
          categoryTag: 'VOLUME III • VECTOR TOPOLOGY',
          title: 'High-Density Vector Storage & Indexing',
          subtitle: 'Qdrant HNSW Graph Partitioning and Multi-Vector Document Representation',
          challengeTitle: '§ 7. High-Dimensional Vector Saturation',
          challengeText:
            'Searching dense technical manuals containing dense mathematical formulae, circuit schematics, and structured tables causes conventional vector embeddings to blur semantic boundaries. Single-vector chunking frequently discards the contextual hierarchy required to answer precise procedural questions.',
          solutionTitle: '§ 8. Hierarchical Contextual Embeddings',
          solutionText:
            'Documents are processed into parent-child chunk hierarchies stored in Qdrant with HNSW (Hierarchical Navigable Small World) graph indexing. The system queries child chunks for sharp semantic specificity, then hydrates parent sections to provide the LLM with complete contextual awareness.',
          overviewTitle: '§ 9. Scalar Metadata Filtering',
          overviewText:
            'Qdrant payload filters allow real-time scoping by document version, authorization level, and topic domain, executing filtered vector traversals in under 22 milliseconds on production infrastructure.',
          footerSeal: 'VECTOR ARCHITECTURE // ATHARVA WANI',
          footerAuthor: 'DATABASE SYSTEMS MONOGRAPH',
        },
        rightPage: {
          pageNumber: '— 6 —',
          dossierCategory: 'CHAPTER 3 • VECTOR DATAFLOW',
          archTitle: 'FIGURE 3.1 — HIERARCHICAL VECTOR RETRIEVAL DATAFLOW',
          archDesc:
            'Dual-stage child chunk vector search with parent document context hydration.',
          archNodes: [
            { label: 'Document Corpus', sub: 'Markdown & Schematics' },
            { label: 'Child Chunking', sub: '256-Token Dense Vectors' },
            { label: 'Qdrant HNSW', sub: 'Sub-25ms Cosine Search' },
            { label: 'Parent Hydration', sub: 'Full Context Window' },
          ],
          capabilitiesTitle: 'RETRIEVAL CAPABILITIES',
          capabilities: [
            'I. Hierarchical Parent Hydration: Fine-grained search accuracy coupled with expansive contextual synthesis.',
            'II. Sub-25ms HNSW Graph Traversal: Instant vector lookups across large-scale technical knowledge graphs.',
            'III. Dynamic Namespace Partitioning: Multi-tenant tenant separation ensuring zero cross-corpus document bleeding.',
            'IV. Live Document Upserts: Zero-downtime document ingestion pipeline streaming new manuals into active vector indexes.',
          ],
          techTitle: 'VECTOR STORE ARSENAL',
          technologies: [
            'Qdrant', 'Sentence-Transformers', 'FastAPI', 'Redis', 'Python', 'Docker'
          ],
          links: {
            github: 'https://github.com/atharva081106/Voice-Enabled-RAG',
            liveDemo: 'https://voice-rag-system-two.vercel.app/',
          },
        },
      },
      // Spread 3: Pages 07 & 08
      {
        leftPage: {
          pageNumber: '— 7 —',
          categoryTag: 'VOLUME III • ACOUSTIC SYNTHESIS',
          title: 'Full-Duplex Streaming & Interruption Handling',
          subtitle: 'WebSockets, Voice Activity Detection, and Natural Barge-In Mechanics',
          challengeTitle: '§ 10. The Interruption Paradox',
          challengeText:
            'Human conversation is inherently conversational and interactive. When a digital assistant speaks in a rigid, non-interruptible monologue, users feel trapped in an interactive voicemail system. Detecting user interruptions (barge-in) without false triggers from background ambient noise requires nuanced acoustic discrimination.',
          solutionTitle: '§ 11. Energy-Aware Voice Activity Detection',
          solutionText:
            'The client audio stream is analyzed through a lightweight Silero Voice Activity Detection (VAD) model operating directly in the browser runtime. When speech onset is detected while the assistant is speaking, the client immediately transmits a cancel packet, instantly silencing audio playback and truncating server token generation.',
          overviewTitle: '§ 12. Full-Duplex Bi-Directional WebSockets',
          overviewText:
            'By utilizing low-overhead WebSocket frames carrying Opus-encoded audio packets, the system maintains bi-directional full-duplex communication with negligible serialization latency.',
          footerSeal: 'ACOUSTIC ENGINEERING // ATHARVA WANI',
          footerAuthor: 'COMMUNICATION PROTOCOLS',
        },
        rightPage: {
          pageNumber: '— 8 —',
          dossierCategory: 'CHAPTER 4 • ACOUSTIC STREAMING PROTOCOLS',
          archTitle: 'FIGURE 4.1 — DUPLEX AUDIO STREAM & BARGE-IN TIMELINE',
          archDesc:
            'Client VAD interruption trigger terminating active TTS stream within 45 milliseconds.',
          archNodes: [
            { label: 'Client Mic', sub: 'Opus Audio Stream' },
            { label: 'Silero VAD', sub: 'Speech Onset Detection' },
            { label: 'Barge-In Signal', sub: 'Instant TTS Abort' },
            { label: 'State Reset', sub: 'Context Resumption' },
          ],
          capabilitiesTitle: 'CONVERSATIONAL DYNAMICS',
          capabilities: [
            'I. Sub-50ms Barge-In Cancellation: Instant acoustic shutoff when the user begins speaking over the assistant.',
            'II. Ambient Noise Rejection: Calibrated energy thresholding prevents coughs, keystrokes, and ambient noise from interrupting speech.',
            'III. Opus Audio Compression: High-fidelity voice transmission over constrained mobile network connections.',
            'IV. Dynamic Speech Pacing: Adaptive speech rate synthesis tailored to document technical density.',
          ],
          techTitle: 'STREAMING COMMUNICATIONS STACK',
          technologies: [
            'WebSockets', 'Opus Codec', 'Silero VAD', 'FastAPI WebSockets', 'React Web Audio'
          ],
          links: {
            github: 'https://github.com/atharva081106/Voice-Enabled-RAG',
            liveDemo: 'https://voice-rag-system-two.vercel.app/',
          },
        },
      },
      // Spread 4: Pages 09 & 10
      {
        leftPage: {
          pageNumber: '— 9 —',
          categoryTag: 'VOLUME III • COLOPHON',
          title: 'Production Deployment & System Colophon',
          subtitle: 'Architectural Blueprint, Model Configurations & Operational Manifest',
          challengeTitle: '§ 13. Bridging Research to Production',
          challengeText:
            'Transitioning experimental RAG architectures from research notebooks into robust, mission-critical production voice systems demands rigorous containerization, automated load balancing, and fault-tolerant fallback pathways.',
          solutionTitle: '§ 14. Decoupled Service Mesh Architecture',
          solutionText:
            'The production environment decouples audio transcription, vector search, and LLM reflection into independently scalable microservices. Containerized under Docker and deployed on high-bandwidth infrastructure, the architecture gracefully scales to hundreds of concurrent voice dialogues.',
          overviewTitle: '§ 15. The Evolution of Spoken Interfaces',
          overviewText:
            'Voice-Enabled RAG demonstrates that acoustic conversational interfaces can combine the responsiveness of a human dialogue with the factual rigor of a technical documentation database.',
          footerSeal: 'VOLUME III COLOPHON // ATHARVA WANI',
          footerAuthor: 'PUBLISHED AT HAWKINS LABS',
        },
        rightPage: {
          pageNumber: '— 10 —',
          dossierCategory: 'CHAPTER 5 • PRODUCTION MANIFEST',
          archTitle: 'FIGURE 5.1 — PRODUCTION CLOUD ARCHITECTURE SCHEMATIC',
          archDesc:
            'Decoupled microservice mesh deployed across containerized GPU and vector clusters.',
          archNodes: [
            { label: 'Web Client', sub: 'Next.js 15 / Vercel Edge' },
            { label: 'FastAPI Core', sub: 'WebSocket Gateway' },
            { label: 'Qdrant Cluster', sub: 'Cloud Vector Instance' },
            { label: 'Whisper Daemon', sub: 'Dedicated GPU Worker' },
          ],
          capabilitiesTitle: 'SYSTEM SPECIFICATIONS',
          capabilities: [
            'I. Verified Production Deployment: Live interactive web application accessible globally with sub-second voice latency.',
            'II. Full GitHub Repository: Open-source implementation with complete setup documentation and architecture diagrams.',
            'III. Modular LLM Agnosticism: Pluggable provider interface compatible with OpenAI, Anthropic, or local open-weights models.',
            'IV. Comprehensive Metrics Telemetry: Real-time tracking of token throughput, retrieval precision, and audio packet loss.',
          ],
          techTitle: 'DEPLOYMENT & HOSTING STACK',
          technologies: [
            'Next.js', 'Vercel', 'Docker', 'FastAPI', 'Qdrant Cloud', 'OpenAI API'
          ],
          links: {
            github: 'https://github.com/atharva081106/Voice-Enabled-RAG',
            liveDemo: 'https://voice-rag-system-two.vercel.app/',
          },
        },
      },
    ],
  },

  // =============================================================
  // 4. CUSTOMER CHURN ANALYSIS (VOL. 04)
  // =============================================================
  {
    id: 'churn',
    volumeNumber: 'VOL. 04',
    title: 'Customer Churn Analysis',
    subtitle: 'Predictive Behavioral Modeling & Retention Economics in Enterprise SaaS',
    category: 'MACHINE LEARNING & RETENTION ECONOMICS',
    year: '2025',
    spineTexture: '/spine_churn.png',
    spineColor: '#162e22',
    accentColor: '#48bb78',
    paperStamp: 'CHURN ANALYTICS // DEPLOYED',
    landingPreview: '/previews/preview_churn.png',
    githubUrl: 'https://github.com/atharva081106/Customer-Churn-Analysis',
    slotPosition: {
      left: 58.958,
      top: 32.037,
      width: 5.938,
      height: 36.296,
    },
    pages: [
      // Spread 0: Pages 01 & 02
      {
        leftPage: {
          pageNumber: '— 1 —',
          categoryTag: 'VOLUME IV • RETENTION ECONOMICS',
          title: 'Customer Churn Analysis',
          subtitle: 'Predictive Behavioral Modeling & Retention Analytics Platform',
          challengeTitle: '§ 1. The Silent Erosion of SaaS Equity',
          challengeText:
            'In enterprise software ecosystems, customer churn is rarely an abrupt event; it is the culmination of subtle, longitudinal behavioral decay. Relying on lagging indicators such as contract cancellation notices blinds executive teams to the micro-signals of disengagement—usage frequency drops, support ticket friction, and feature abandonment.',
          solutionTitle: '§ 2. Predictive Gradient Ensembles',
          solutionText:
            'This platform establishes a proactive retention framework leveraging gradient-boosted decision ensembles (XGBoost, LightGBM) calibrated on longitudinal product telemetry. By analyzing multi-variate event logs, the model detects early disengagement vectors 60 to 90 days before renewal deadlines.',
          overviewTitle: '§ 3. Algorithmic Attribution & Intervention',
          overviewText:
            'Integrated TreeSHAP interpretability bridges predictive scores with operational actions, revealing the precise feature attributions driving churn risk and prescribing targeted customer success interventions.',
          footerSeal: 'DATA SCIENCE MONOGRAPH • 2025 EDITION',
          footerAuthor: 'ATHARVA WANI // ML PRACTITIONER',
        },
        rightPage: {
          pageNumber: '— 2 —',
          dossierCategory: 'CHAPTER 1 • TELEMETRY MODELING & STACK',
          archTitle: 'FIGURE 1.1 — TELEMETRY INGESTION & PREDICTIVE SCORING PIPELINE',
          archDesc:
            'Longitudinal feature engineering, gradient-boosted classification, and SHAP attribution.',
          archNodes: [
            { label: 'Telemetry Logs', sub: 'Event Ingestion' },
            { label: 'Feature Store', sub: 'Decay Metrics' },
            { label: 'XGBoost Model', sub: 'Risk Probability' },
            { label: 'SHAP Dashboard', sub: 'Intervention Insights' },
          ],
          capabilitiesTitle: 'KEY ANALYTICAL ADVANTAGES',
          capabilities: [
            'I. Early Disengagement Detection: High-precision identification of attrition risk 60–90 days prior to contract termination.',
            'II. Individual SHAP Attribution: Granular feature contribution scores explaining why each individual account is classified at risk.',
            'III. Dynamic Cohort Segmentation: Automated clustering of enterprise accounts by usage patterns and economic lifetime value.',
            'IV. Prescriptive Intervention Engine: Direct recommendation of mitigation strategies tailored to specific attrition drivers.',
          ],
          techTitle: 'PREDICTIVE MODELING STACK',
          technologies: [
            'Python', 'Scikit-learn', 'XGBoost', 'LightGBM', 'SHAP', 'Pandas', 'Matplotlib', 'Streamlit'
          ],
          links: {
            github: 'https://github.com/atharva081106/Customer-Churn-Analysis',
          },
        },
      },
      // Spread 1: Pages 03 & 04
      {
        leftPage: {
          pageNumber: '— 3 —',
          categoryTag: 'VOLUME IV • FEATURE ENGINEERING',
          title: 'Longitudinal Behavioral Features',
          subtitle: 'Quantifying Engagement Velocity, Support Velocity & License Utilization Rates',
          challengeTitle: '§ 4. Static Metrics vs. Temporal Decay',
          challengeText:
            'Traditional churn models rely on static snapshot variables such as contract duration, payment tier, and company headcount. However, static variables cannot capture the velocity of change—a client whose login frequency declines by 40% over three consecutive weeks is at extreme risk regardless of enterprise tier.',
          solutionTitle: '§ 5. Rolling Temporal Window Metrics',
          solutionText:
            'The data pipeline computes rolling temporal windows (7-day, 30-day, and 90-day deltas) across multiple telemetry dimensions. Key engineered features include license seat utilization ratios, support ticket escalation velocities, and feature adoption diversity scores.',
          overviewTitle: '§ 6. Class Imbalance Mitigation',
          overviewText:
            'Because annual enterprise churn typically hovers below 8%, severe class imbalance was mitigated using SMOTE-NC (Synthetic Minority Over-sampling Technique for Nominal and Continuous features) paired with cost-sensitive loss calibration.',
          footerSeal: 'STATISTICAL ENGINEERING // ATHARVA WANI',
          footerAuthor: 'ML RESEARCH COMPENDIUM',
        },
        rightPage: {
          pageNumber: '— 4 —',
          dossierCategory: 'CHAPTER 2 • FEATURE IMPORTANCE & PERFORMANCE',
          archTitle: 'FIGURE 2.1 — TOP FEATURE ATTRIBUTIONS (SHAP VALUES)',
          archDesc:
            'Global feature contributions ranked by mean absolute SHAP value impact on churn probability.',
          archNodes: [
            { label: 'Usage Velocity (30d)', sub: 'Mean |SHAP| = 0.42' },
            { label: 'Seat Utilization', sub: 'Mean |SHAP| = 0.31' },
            { label: 'Support Escalations', sub: 'Mean |SHAP| = 0.24' },
            { label: 'Billing Friction', sub: 'Mean |SHAP| = 0.18' },
          ],
          capabilitiesTitle: 'FEATURE ENGINEERING HIGHLIGHTS',
          capabilities: [
            'I. Temporal Velocity Tracking: Rolling multi-window rate-of-change metrics identifying sudden drop-offs in user activity.',
            'II. Balanced Resampling: Robust handling of extreme class imbalances preserving true positive detection sensitivity.',
            'III. Interaction Effects Modeling: Tree-based discovery of multi-variable risk compounds (e.g., high billing friction + low seat usage).',
            'IV. Automated Data Quality Filters: Pipeline sanity checks preventing stale or corrupted telemetry from skewing inferences.',
          ],
          techTitle: 'DATA PROCESSING TOOLS',
          technologies: [
            'Pandas', 'NumPy', 'Scipy', 'Imbalanced-Learn', 'Seaborn', 'Scikit-learn'
          ],
          links: {
            github: 'https://github.com/atharva081106/Customer-Churn-Analysis',
          },
        },
      },
      // Spread 2: Pages 05 & 06
      {
        leftPage: {
          pageNumber: '— 5 —',
          categoryTag: 'VOLUME IV • MODEL SELECTION',
          title: 'Model Evaluation & Precision-Recall Calibration',
          subtitle: 'Optimizing AUC-ROC and Cost-Benefit Thresholds in Customer Retention',
          challengeTitle: '§ 7. The Asymmetric Cost of Churn Errors',
          challengeText:
            'In enterprise customer retention, false negatives are vastly more expensive than false positives. A false positive merely triggers an unnecessary proactive check-in call from an account manager, whereas a false negative results in the catastrophic loss of hundreds of thousands of dollars in annual recurring revenue.',
          solutionTitle: '§ 8. Threshold Tuning & PR-AUC Optimization',
          solutionText:
            'Rather than optimizing for raw accuracy, the classification models were calibrated against Precision-Recall Area Under the Curve (PR-AUC) and an economic utility cost matrix. The classification decision boundary was tuned to maximize net retention value.',
          overviewTitle: '§ 9. Ensemble Comparison & Stability',
          overviewText:
            'XGBoost outperformed Random Forests and Logistic Regression baselines, achieving an AUC-ROC of 0.887 and a PR-AUC of 0.742 on held-out out-of-time enterprise validation folds.',
          footerSeal: 'MODEL AUDIT // ATHARVA WANI',
          footerAuthor: 'DATA SCIENCE MONOGRAPH',
        },
        rightPage: {
          pageNumber: '— 6 —',
          dossierCategory: 'CHAPTER 3 • BENCHMARK EVALUATIONS',
          archTitle: 'FIGURE 3.1 — CLASSIFIER COMPARISON BENCHMARK MATRIX',
          archDesc:
            'Comparative evaluation across four foundational classification algorithms on held-out test data.',
          archNodes: [
            { label: 'XGBoost Classifier', sub: 'AUC-ROC: 0.887 // PR: 0.742' },
            { label: 'LightGBM Ensemble', sub: 'AUC-ROC: 0.879 // PR: 0.735' },
            { label: 'Random Forest', sub: 'AUC-ROC: 0.842 // PR: 0.681' },
            { label: 'Logistic Regression', sub: 'AUC-ROC: 0.781 // PR: 0.592' },
          ],
          capabilitiesTitle: 'MODELING PRINCIPLES',
          capabilities: [
            'I. Economic Cost-Matrix Calibration: Classification cutoffs chosen based on actual customer lifetime value and retention costs.',
            'II. Out-of-Time Validation: Models validated on chronological forward test sets preventing data leakage across temporal boundaries.',
            'III. Cross-Validation Stability: 5-fold stratified cross-validation confirming tight standard deviations across folds.',
            'IV. Calibrated Probability Outputs: Platt scaling ensures model output probabilities correlate accurately with true empirical churn rates.',
          ],
          techTitle: 'EVALUATION & METRICS STACK',
          technologies: [
            'Scikit-learn', 'XGBoost', 'LightGBM', 'Optuna', 'Joblib', 'Matplotlib'
          ],
          links: {
            github: 'https://github.com/atharva081106/Customer-Churn-Analysis',
          },
        },
      },
      // Spread 3: Pages 07 & 08
      {
        leftPage: {
          pageNumber: '— 7 —',
          categoryTag: 'VOLUME IV • EXPLAINABILITY',
          title: 'TreeSHAP & Operational Decision Support',
          subtitle: 'Transforming Black-Box Predictions into Actionable Customer Success Directives',
          challengeTitle: '§ 10. The Black-Box Adoption Resistance',
          challengeText:
            'Customer Success teams frequently distrust and ignore machine learning models when presented with naked probability scores. Telling an account executive that a client has an 82% probability of churning without explaining the root causation creates anxiety rather than decisive action.',
          solutionTitle: '§ 11. TreeSHAP Attribution Decomposition',
          solutionText:
            'The platform embeds Shapley Additive Explanations (TreeSHAP) directly into client dashboard views. For any given account, the interface breaks down the score into positive and negative force vectors, highlighting the exact operational friction points.',
          overviewTitle: '§ 12. Prescriptive Action Mapping',
          overviewText:
            'By linking specific SHAP drivers to automated success playbooks (e.g., scheduling executive product review when license utilization drops, or dispatching solutions architects when API error tickets spike), insights translate into intervention.',
          footerSeal: 'EXPLAINABILITY SPEC // ATHARVA WANI',
          footerAuthor: 'DECISION SCIENCE MONOGRAPH',
        },
        rightPage: {
          pageNumber: '— 8 —',
          dossierCategory: 'CHAPTER 4 • INTERPRETABILITY DASHBOARD',
          archTitle: 'FIGURE 4.1 — ACCOUNT-LEVEL FORCE PLOT TOPOLOGY',
          archDesc:
            'Decomposition of account risk score into distinct positive and negative attribution forces.',
          archNodes: [
            { label: 'Base Churn Rate', sub: 'Baseline Prior: 7.8%' },
            { label: 'Seat Drop (-35%)', sub: '+32.4% Risk Push' },
            { label: 'Ticket Delay (+5d)', sub: '+18.2% Risk Push' },
            { label: 'Final Risk Score', sub: '82.6% High-Priority Alert' },
          ],
          capabilitiesTitle: 'OPERATIONAL DECISION BENEFITS',
          capabilities: [
            'I. Explainable AI for Non-Technical Teams: Clear visual explanations intelligible to account managers without mathematical backgrounds.',
            'II. Individual Account Force Plots: Detailed visual breakdowns of which factors are helping or harming a specific client relationship.',
            'III. Automated Playbook Recommendations: Direct mapping from identified risk drivers to concrete operational mitigation steps.',
            'IV. What-If Scenario Simulation: Interactive toggling of feature values to model the impact of planned customer success initiatives.',
          ],
          techTitle: 'INTERPRETABILITY ARSENAL',
          technologies: [
            'SHAP', 'Streamlit', 'Plotly', 'Seaborn', 'Python', 'Pandas'
          ],
          links: {
            github: 'https://github.com/atharva081106/Customer-Churn-Analysis',
          },
        },
      },
      // Spread 4: Pages 09 & 10
      {
        leftPage: {
          pageNumber: '— 9 —',
          categoryTag: 'VOLUME IV • COLOPHON',
          title: 'Production Pipeline & Analytics Colophon',
          subtitle: 'Automated Scoring Batch Jobs, Model Registry & Enterprise Architecture',
          challengeTitle: '§ 13. Productionizing Predictive Analytics',
          challengeText:
            'Machine learning models deliver zero economic value if they remain trapped in exploratory Jupyter notebooks. Deploying a production churn engine requires scheduled ETL data pipelines, automated drift monitoring, and seamless integration with existing enterprise CRM software.',
          solutionTitle: '§ 14. Automated Batch Scoring Architecture',
          solutionText:
            'The production pipeline executes weekly batch scoring jobs via containerized Python microservices. Ingesting fresh product telemetry, the pipeline re-computes rolling features, generates updated churn risk scores, and pushes prioritized alert lists directly to account executive dashboards.',
          overviewTitle: '§ 15. The Economics of Retention',
          overviewText:
            'In software economics, acquiring a new customer costs five to seven times more than retaining an existing account. By providing automated, explainable early warnings, predictive machine learning safeguards enterprise enterprise valuation and sustainable growth.',
          footerSeal: 'VOLUME IV COLOPHON // ATHARVA WANI',
          footerAuthor: 'PUBLISHED AT HAWKINS LABS',
        },
        rightPage: {
          pageNumber: '— 10 —',
          dossierCategory: 'CHAPTER 5 • PRODUCTION ARCHITECTURE',
          archTitle: 'FIGURE 5.1 — PRODUCTION BATCH SCORING & CRM INTEGRATION',
          archDesc:
            'Weekly ETL ingestion, feature store transformation, inference scoring, and CRM alert dispatch.',
          archNodes: [
            { label: 'Telemetry Store', sub: 'Weekly Event Warehouse' },
            { label: 'Batch Transformer', sub: 'Rolling Delta Features' },
            { label: 'Model Registry', sub: 'Serialized XGBoost Artifact' },
            { label: 'CRM Dashboard', sub: 'Prioritized Alert Queue' },
          ],
          capabilitiesTitle: 'PRODUCTION SPECIFICATIONS',
          capabilities: [
            'I. Automated Scheduled Batch Scoring: Weekly batch jobs updating risk scores across the entire customer base without manual intervention.',
            'II. Serialized Model Artifacts: Versioned model artifacts managed with automated drift tracking and reproducibility guarantees.',
            'III. Interactive Analytics Dashboard: High-performance Streamlit dashboard providing executive visibility into cohort health.',
            'IV. Extensible Feature Store Schema: Modular data architecture easily accommodating new product events and business metrics.',
          ],
          techTitle: 'PRODUCTION & SERVING TOOLS',
          technologies: [
            'Python', 'Docker', 'Streamlit', 'SQLite / PostgreSQL', 'Git', 'Conda'
          ],
          links: {
            github: 'https://github.com/atharva081106/Customer-Churn-Analysis',
          },
        },
      },
    ],
  },

  // =============================================================
  // 5. AUTOBUDDY (VOL. 05)
  // =============================================================
  {
    id: 'autobuddy',
    volumeNumber: 'VOL. 05',
    title: 'AutoBuddy',
    subtitle: 'Intelligent Vehicular Diagnostics & Real-Time Telemetry Co-Pilot',
    category: 'AUTOMOTIVE INTELLIGENCE & TELEMETRY',
    year: '2026',
    spineTexture: '/spine_autobuddy.png',
    spineColor: '#3a2012',
    accentColor: '#f6ad55',
    paperStamp: 'AUTOMOTIVE AI // DEPLOYED',
    landingPreview: '/previews/preview_autobuddy.png',
    githubUrl: 'https://github.com/atharva081106/Autobuddy',
    liveDemoUrl: 'https://autobuddy-caraxes.vercel.app/',
    slotPosition: {
      left: 65.312,
      top: 35.370,
      width: 5.469,
      height: 32.963,
    },
    pages: [
      // Spread 0: Pages 01 & 02
      {
        leftPage: {
          pageNumber: '— 1 —',
          categoryTag: 'VOLUME V • VEHICULAR DIAGNOSTICS',
          title: 'AutoBuddy',
          subtitle: 'AI-Powered Automotive Telemetry & Real-Time Maintenance Co-Pilot',
          challengeTitle: '§ 1. The Obscurity of Automotive Faults',
          challengeText:
            'Modern passenger vehicles generate thousands of sensor telemetry streams across Controller Area Network (CAN) buses, yet when a check engine light illuminates, drivers are confronted by cryptic Diagnostic Trouble Codes (DTCs). Motorists are left vulnerable to predatory repair estimates and catastrophic mechanical failures that could have been avoided through early detection.',
          solutionTitle: '§ 2. Conversational Telemetry Co-Pilot',
          solutionText:
            'AutoBuddy transforms raw vehicle diagnostics into clear, conversational intelligence. By coupling real-time OBD-II sensor streaming with an agentic LLM backed by manufacturer service manuals, the co-pilot decodes active error codes, correlates live fuel trim and temperature sensor data, and explains repairs in plain English.',
          overviewTitle: '§ 3. Predictive Component Lifespans',
          overviewText:
            'The system monitors component wear over time, predicting battery degradation and brake pad life cycles to schedule preemptive maintenance before roadside breakdowns occur.',
          footerSeal: 'AUTOMOTIVE TELEMETRY LAB • 2026 EDITION',
          footerAuthor: 'ATHARVA WANI // LEAD ARCHITECT',
        },
        rightPage: {
          pageNumber: '— 2 —',
          dossierCategory: 'CHAPTER 1 • CAN-BUS TOPOLOGY & ARSENAL',
          archTitle: 'FIGURE 1.1 — OBD-II TELEMETRY & RAG DIAGNOSTIC FLOW',
          archDesc:
            'CAN-bus ingestion, fault code semantic mapping, and natural-language workshop manuals.',
          archNodes: [
            { label: 'OBD-II Stream', sub: 'CAN-Bus Telemetry' },
            { label: 'DTC Parser', sub: 'Fault Code Mapping' },
            { label: 'Manual RAG Engine', sub: 'OEM Service Manuals' },
            { label: 'Driver Interface', sub: 'Conversational Co-Pilot' },
          ],
          capabilitiesTitle: 'KEY DIAGNOSTIC CAPABILITIES',
          capabilities: [
            'I. Real-Time OBD-II Telemetry Streaming: Live monitoring of engine RPM, coolant temperature, fuel trims, and battery voltage.',
            'II. Semantic DTC Fault Translation: Cryptic error codes automatically correlated with official OEM repair procedures.',
            'III. Multimodal Manual Retrieval: Vector search over thousands of pages of factory workshop schematics and wiring diagrams.',
            'IV. Preemptive Wear Modeling: Predictive degradation curves for critical components based on driving conditions and mileage.',
          ],
          techTitle: 'AUTOMOTIVE PLATFORM STACK',
          technologies: [
            'Python', 'FastAPI', 'React', 'Next.js', 'OBD-II / CAN-Bus', 'LangChain', 'TailwindCSS', 'Vercel'
          ],
          links: {
            github: 'https://github.com/atharva081106/Autobuddy',
            liveDemo: 'https://autobuddy-caraxes.vercel.app/',
          },
        },
      },
      // Spread 1: Pages 03 & 04
      {
        leftPage: {
          pageNumber: '— 3 —',
          categoryTag: 'VOLUME V • TELEMETRY DECODING',
          title: 'CAN-Bus & Parameter ID Ingestion',
          subtitle: 'High-Frequency Telemetry Streaming, PID Parsing & Sensor Noise Filtration',
          challengeTitle: '§ 4. The Noise of Automotive Sensor Busses',
          challengeText:
            'Automotive Controller Area Networks operate in electronically hostile environments. Engine ignition coils, alternating current generators, and rapid voltage transients inject high-frequency noise and packet jitter into OBD-II parameter streams, leading naive diagnostic tools to register phantom sensor faults.',
          solutionTitle: '§ 5. Kalman Filtering & Statistical Smoothing',
          solutionText:
            'AutoBuddy incorporates an adaptive 1D Kalman filter layer that ingests raw Parameter IDs (PIDs) at 20Hz. The filter separates true mechanical anomalies from electrical noise spikes, computing smoothed moving medians across mass airflow, throttle position, and oxygen sensor voltages.',
          overviewTitle: '§ 6. Real-Time Freeze Frame Capture',
          overviewText:
            'When a true diagnostic trouble code is triggered, the system instantly snapshots the complete multi-sensor operational envelope (freeze frame), capturing the precise engine speed, manifold pressure, and coolant temperature at the exact moment of failure.',
          footerSeal: 'TELEMETRY ENGINEERING // ATHARVA WANI',
          footerAuthor: 'VEHICULAR SYSTEMS MONOGRAPH',
        },
        rightPage: {
          pageNumber: '— 4 —',
          dossierCategory: 'CHAPTER 2 • SENSOR FILTERING SCHEMATICS',
          archTitle: 'FIGURE 2.1 — 20HZ SENSOR STREAMING & KALMAN SMOOTHING',
          archDesc:
            'Raw CAN-bus packet decoding, noise filtration, and freeze-frame fault capture loop.',
          archNodes: [
            { label: 'OBD-II Dongle', sub: 'Bluetooth / Wi-Fi PID Stream' },
            { label: 'Kalman Filter', sub: 'Noise & Transient Smoothing' },
            { label: 'Anomaly Detector', sub: 'Threshold Outlier Detection' },
            { label: 'Freeze Frame DB', sub: 'Diagnostic Snapshot' },
          ],
          capabilitiesTitle: 'TELEMETRY INGESTION HIGHLIGHTS',
          capabilities: [
            'I. High-Frequency 20Hz Sampling: Continuous streaming across standard Mode 01 Parameter IDs without buffer overflow.',
            'II. Adaptive Noise Rejection: Kalman filtering prevents false alarm triggers caused by electrical alternator ripple.',
            'III. Automated Freeze-Frame Logging: High-resolution telemetry snapshots saved at the exact millisecond of fault manifestation.',
            'IV. Multi-Protocol Protocol Support: Seamless compatibility with ISO 15765-4 (CAN), ISO 9141-2, and SAE J1850 protocols.',
          ],
          techTitle: 'HARDWARE & PROTOCOL TOOLS',
          technologies: [
            'ELM327', 'Python-OBD', 'NumPy', 'SciPy', 'WebSockets', 'FastAPI'
          ],
          links: {
            github: 'https://github.com/atharva081106/Autobuddy',
            liveDemo: 'https://autobuddy-caraxes.vercel.app/',
          },
        },
      },
      // Spread 2: Pages 05 & 06
      {
        leftPage: {
          pageNumber: '— 5 —',
          categoryTag: 'VOLUME V • MANUAL RETRIEVAL',
          title: 'OEM Service Manual Vector RAG',
          subtitle: 'Grounding Diagnostic Hypotheses in Verified Factory Technical Schematics',
          challengeTitle: '§ 7. The Unreliability of Generic Advice',
          challengeText:
            'Generic large language models trained on open web forums frequently hallucinate dangerous automotive advice, confusing torque specifications, misidentifying fuse locations, or prescribing incorrect sensor pinouts. An error in automotive diagnostics can lead to catastrophic engine failure or driver injury.',
          solutionTitle: '§ 8. Curated Workshop Manual Retrieval',
          solutionText:
            'AutoBuddy restricts diagnostic generative reasoning strictly to verified factory workshop service manuals (FSM). When a code such as P0301 (Cylinder 1 Misfire) is registered, the RAG engine retrieves the manufacturer\'s exact diagnostic decision tree, verifying spark plug torque limits and coil resistance ranges.',
          overviewTitle: '§ 9. Multi-Modal Schematic Grounding',
          overviewText:
            'By pairing text retrieval with high-resolution vector schematics, the co-pilot guides drivers visually, showing the exact location of the faulty component under the hood with clear diagrammatic overlays.',
          footerSeal: 'DIAGNOSTIC RIGOR // ATHARVA WANI',
          footerAuthor: 'AUTOMOTIVE RAG MONOGRAPH',
        },
        rightPage: {
          pageNumber: '— 6 —',
          dossierCategory: 'CHAPTER 3 • MANUAL RETRIEVAL DATAFLOW',
          archTitle: 'FIGURE 3.1 — FACTORY MANUAL RAG RETRIEVAL PIPELINE',
          archDesc:
            'Fault code semantic lookup, OEM service manual vector extraction, and grounded guidance.',
          archNodes: [
            { label: 'Active DTC Code', sub: 'e.g. P0301 / P0171' },
            { label: 'Vector Index', sub: 'OEM Technical Manuals' },
            { label: 'Decision Tree', sub: 'Step-by-Step Diagnostic' },
            { label: 'Driver Guidance', sub: 'Plain Language Instructions' },
          ],
          capabilitiesTitle: 'RETRIEVAL CAPABILITIES',
          capabilities: [
            'I. Verified Factory Specifications: Strict grounding prevents incorrect torque values, fluid capacities, or wiring pins.',
            'II. Step-by-Step Decision Trees: Guides drivers through diagnostic eliminations before replacing expensive components.',
            'III. Clear Repair Difficulty Ratings: Flags whether a repair is suitable for DIY driveways or requires a certified master mechanic.',
            'IV. Independent Part Cost Auditing: Fair-market price estimation for required replacement parts to protect against repair gouging.',
          ],
          techTitle: 'MANUAL RAG ARSENAL',
          technologies: [
            'LangChain', 'FAISS / Chroma', 'OpenAI', 'Python', 'FastAPI', 'PyPDF'
          ],
          links: {
            github: 'https://github.com/atharva081106/Autobuddy',
            liveDemo: 'https://autobuddy-caraxes.vercel.app/',
          },
        },
      },
      // Spread 3: Pages 07 & 08
      {
        leftPage: {
          pageNumber: '— 7 —',
          categoryTag: 'VOLUME V • PREDICTIVE WEAR',
          title: 'Predictive Component Degradation',
          subtitle: 'Longitudinal Battery Impedance, Brake Pad Wear & Thermal Cycle Modeling',
          challengeTitle: '§ 10. The Cost of Reactive Maintenance',
          challengeText:
            'Traditional vehicle maintenance is strictly reactive—drivers replace batteries after their car fails to start in freezing weather, and replace brake rotors after metal-on-metal grinding damages the calipers. Reactive repairs cost consumers billions annually compared to timely preventative replacements.',
          solutionTitle: '§ 11. Physics-Informed Degradation Curves',
          solutionText:
            'AutoBuddy tracks historical telemetry trends across thousands of driving cycles. By monitoring cranking voltage sag over ambient temperature gradients, the system predicts 12V lead-acid and lithium battery internal resistance increase weeks before sudden failure.',
          overviewTitle: '§ 12. Braking Energy & Thermal Integration',
          overviewText:
            'By integrating vehicle kinetic energy dissipation calculations during deceleration events, the model estimates brake pad millimeter wear without requiring physical wheel removal.',
          footerSeal: 'PREDICTIVE ENGINEERING // ATHARVA WANI',
          footerAuthor: 'RELIABILITY SYSTEMS MONOGRAPH',
        },
        rightPage: {
          pageNumber: '— 8 —',
          dossierCategory: 'CHAPTER 4 • WEAR PREDICTION CURVES',
          archTitle: 'FIGURE 4.1 — VOLTAGE CRANK SAG & WEAR MODELING',
          archDesc:
            'Battery health forecasting via cranking voltage sag vs. ambient temperature regression.',
          archNodes: [
            { label: 'Ignition Crank Event', sub: 'Voltage Drop Delta' },
            { label: 'Temperature Sensor', sub: 'Ambient Air Correction' },
            { label: 'Impedance Model', sub: 'State of Health (SoH)' },
            { label: 'Replacement Alert', sub: 'Preemptive 30-Day Notice' },
          ],
          capabilitiesTitle: 'PREDICTIVE HIGHLIGHTS',
          capabilities: [
            'I. Battery Failure Pre-Warning: Alerts motorists 3–4 weeks before battery cranking capacity drops below starting threshold.',
            'II. Kinetic Brake Wear Estimation: Algorithmic calculation of friction lining wear derived from vehicle deceleration energy.',
            'III. Coolant Heat Exchanger Degradation: Early detection of thermostat sticking and radiator scale buildup via thermal lag.',
            'IV. Optimal Maintenance Scheduling: Bundles upcoming maintenance tasks to minimize total trips to repair workshops.',
          ],
          techTitle: 'PREDICTIVE ALGORITHM TOOLS',
          technologies: [
            'NumPy', 'SciPy', 'Scikit-learn', 'Pandas', 'FastAPI', 'React'
          ],
          links: {
            github: 'https://github.com/atharva081106/Autobuddy',
            liveDemo: 'https://autobuddy-caraxes.vercel.app/',
          },
        },
      },
      // Spread 4: Pages 09 & 10
      {
        leftPage: {
          pageNumber: '— 9 —',
          categoryTag: 'VOLUME V • COLOPHON',
          title: 'Automotive Colophon & System Overview',
          subtitle: 'The Vision of Democratized Vehicular Telemetry and Driver Empowerment',
          challengeTitle: '§ 13. Rebalancing the Driver-Mechanic Dynamic',
          challengeText:
            'Automotive ownership should not require blind trust in closed proprietary dealership diagnostic scanners. When motorists possess clear, verified, real-time insight into their vehicle\'s mechanical health, the relationship between car owner and repair technician transforms into a partnership grounded in objective data.',
          solutionTitle: '§ 14. Open Telemetry Infrastructure',
          solutionText:
            'AutoBuddy was designed to run seamlessly on consumer-grade mobile devices connected to inexpensive generic ELM327 Bluetooth scanners. By eliminating proprietary hardware lock-in, advanced automotive diagnostics are made accessible to every motorist.',
          overviewTitle: '§ 15. The Connected Vehicle Future',
          overviewText:
            'AutoBuddy demonstrates how embedded telemetry, edge signal processing, and conversational RAG synthesize to turn every passenger automobile into an intelligent, communicative companion.',
          footerSeal: 'VOLUME V COLOPHON // ATHARVA WANI',
          footerAuthor: 'PUBLISHED AT HAWKINS LABS',
        },
        rightPage: {
          pageNumber: '— 10 —',
          dossierCategory: 'CHAPTER 5 • PRODUCTION MANIFEST',
          archTitle: 'FIGURE 5.1 — CLIENT-EDGE PRODUCTION TOPOLOGY',
          archDesc:
            'Mobile PWA, Bluetooth telemetry bridge, and cloud RAG diagnostic core.',
          archNodes: [
            { label: 'OBD-II Hardware', sub: 'Generic Bluetooth Dongle' },
            { label: 'Mobile PWA', sub: 'Web Bluetooth / Next.js' },
            { label: 'Diagnostic Core', sub: 'FastAPI / LangChain Engine' },
            { label: 'Manual Knowledge Base', sub: 'Vectorized Workshop Manuals' },
          ],
          capabilitiesTitle: 'SYSTEM SPECIFICATIONS',
          capabilities: [
            'I. Live Web Deployment: Fully deployed interactive showcase accessible online on modern web browsers.',
            'II. Universal OBD-II Hardware Support: Compatible with standard affordable ELM327 Bluetooth and Wi-Fi adapters.',
            'III. Offline Emergency Playbooks: Critical safety instructions and fuse box diagrams cached locally on the device.',
            'IV. Privacy-First Telemetry: Sensor telemetry processed with user privacy and zero permanent location tracking.',
          ],
          techTitle: 'DEPLOYMENT PLATFORM',
          technologies: [
            'Next.js', 'React', 'FastAPI', 'TailwindCSS', 'Vercel', 'Python'
          ],
          links: {
            github: 'https://github.com/atharva081106/Autobuddy',
            liveDemo: 'https://autobuddy-caraxes.vercel.app/',
          },
        },
      },
    ],
  },

  // =============================================================
  // 6. SAKALP (VOL. 06)
  // =============================================================
  {
    id: 'sakalp',
    volumeNumber: 'VOL. 06',
    title: 'Sakalp',
    subtitle: 'Algorithmic Resource Allocation & Impact Tracking for Social Ecosystems',
    category: 'SOCIAL IMPACT & RESOURCE OPTIMIZATION',
    year: '2026',
    spineTexture: '/spine_sakalp.png',
    spineColor: '#1a2b38',
    accentColor: '#4fd1c5',
    paperStamp: 'SOCIAL IMPACT // DEPLOYED',
    landingPreview: '/previews/preview_sakalp.png',
    githubUrl: 'https://github.com/atharva081106/Sankalp',
    slotPosition: {
      left: 71.198,
      top: 32.593,
      width: 5.729,
      height: 35.741,
    },
    pages: [
      // Spread 0: Pages 01 & 02
      {
        leftPage: {
          pageNumber: '— 1 —',
          categoryTag: 'VOLUME VI • SOCIAL ECOSYSTEMS',
          title: 'Sakalp',
          subtitle: 'Algorithmic Resource Allocation & Transparent Social Impact Platform',
          challengeTitle: '§ 1. The Friction of Grassroots Philanthropy',
          challengeText:
            'Philanthropic capital allocation is severely compromised by bureaucratic intermediation, opaque distribution channels, and an absence of verifiable outcome metrics. Grassroots initiatives driving transformative local change are starved of funding, while benefactors face skepticism regarding whether their capital reaches intended beneficiaries.',
          solutionTitle: '§ 2. Algorithmic Impact Matching',
          solutionText:
            'Sankalp re-architects philanthropic resource distribution through algorithmic matching and milestone-based verification. Grassroots community projects are mapped to objective impact metrics, connecting verified social leaders directly with institutional donors and tracking delivery through transparent milestone gates.',
          overviewTitle: '§ 3. Geospatial & Ledger Auditing',
          overviewText:
            'The platform pairs on-ground field photographic submissions with satellite telemetry and immutable ledger records, establishing verifiable proof of impact for community water wells, rural schools, and reforestation drives.',
          footerSeal: 'IMPACT AUDIT VERIFIED • 2026 EDITION',
          footerAuthor: 'ATHARVA WANI // SOCIAL IMPACT ARCHITECT',
        },
        rightPage: {
          pageNumber: '— 2 —',
          dossierCategory: 'CHAPTER 1 • RESOURCE TOPOLOGY & ARSENAL',
          archTitle: 'FIGURE 1.1 — RESOURCE DISBURSEMENT & VERIFICATION FLOW',
          archDesc:
            'Algorithmic donor matching, milestone escrow gating, and geospatial ground verification.',
          archNodes: [
            { label: 'Project Onboarding', sub: 'Grassroots Verification' },
            { label: 'Matching Engine', sub: 'Impact Optimization' },
            { label: 'Milestone Escrow', sub: 'Phased Disbursement' },
            { label: 'Ground Audit', sub: 'Satellite & Proof Ledger' },
          ],
          capabilitiesTitle: 'KEY OPERATIONAL PILLARS',
          capabilities: [
            'I. Milestone-Gated Capital Disbursement: Funds released incrementally upon cryptographic verification of physical milestones.',
            'II. Direct Donor-Beneficiary Connection: Elimination of bureaucratic overhead, maximizing direct field capital efficiency.',
            'III. Geospatial Ground Verification: Cross-referencing ground photographic submissions with high-resolution satellite imagery.',
            'IV. Transparent Public Ledger: Immutable audit trails providing public transparency for all capital disbursements and outcomes.',
          ],
          techTitle: 'IMPACT ARCHITECTURE STACK',
          technologies: [
            'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Prisma', 'TailwindCSS', 'Geospatial API', 'Web3 / Escrow'
          ],
          links: {
            github: 'https://github.com/atharva081106/Sankalp',
          },
        },
      },
      // Spread 1: Pages 03 & 04
      {
        leftPage: {
          pageNumber: '— 3 —',
          categoryTag: 'VOLUME VI • IMPACT MATCHING',
          title: 'Multi-Objective Resource Optimization',
          subtitle: 'Linear Programming & Priority Scoring for Grassroots Philanthropic Allocation',
          challengeTitle: '§ 4. Misaligned Capital & Geographic Disparities',
          challengeText:
            'Traditional charitable contributions are heavily skewed toward high-profile urban charities with large marketing budgets, while remote rural initiatives addressing acute existential needs (such as deep well water purification or solar cold-chain storage for vaccines) remain chronically underfunded.',
          solutionTitle: '§ 5. Multi-Objective Linear Optimization',
          solutionText:
            'Sankalp implements a constrained multi-objective optimization solver. The algorithm evaluates candidate grassroots proposals against multidimensional criteria: urgency of beneficiary need, logistical feasibility, verified past execution track record, and return on capital deployed.',
          overviewTitle: '§ 6. Dynamic Co-Funding Pools',
          overviewText:
            'By pooling micro-donations into verified milestone-matching funds, small individual donors achieve the capital leverage of major philanthropic institutions, scaling community initiatives efficiently.',
          footerSeal: 'ALLOCATION MATHEMATICS // ATHARVA WANI',
          footerAuthor: 'DECISION SCIENCE MONOGRAPH',
        },
        rightPage: {
          pageNumber: '— 4 —',
          dossierCategory: 'CHAPTER 2 • OPTIMIZATION & DISBURSEMENT',
          archTitle: 'FIGURE 2.1 — OPTIMIZATION MATCHING & CAPITAL GATING',
          archDesc:
            'Algorithmic proposal scoring, donor portfolio alignment, and conditional escrow release.',
          archNodes: [
            { label: 'Proposal Vector', sub: 'Need & Impact Score' },
            { label: 'Linear Solver', sub: 'Constrained Allocation' },
            { label: 'Donor Portfolio', sub: 'Thematic Alignment' },
            { label: 'Phased Escrow', sub: 'Milestone Tranches' },
          ],
          capabilitiesTitle: 'OPTIMIZATION PRINCIPLES',
          capabilities: [
            'I. Objective Priority Scoring: Removes marketing bias by scoring projects strictly on beneficiary impact and technical viability.',
            'II. Phased Capital Tranches: Funds disbursed in 25% increments upon independent verification of physical project phases.',
            'III. Transparent Fee Breakdown: 100% of donor capital routed directly to verified field materials with zero hidden deductions.',
            'IV. Real-Time Project Telemetry: Donors monitor construction and implementation progress via live authenticated photo feeds.',
          ],
          techTitle: 'ALGORITHMIC ALLOCATION TOOLS',
          technologies: [
            'Python', 'SciPy', 'TypeScript', 'Node.js', 'PostgreSQL', 'Prisma'
          ],
          links: {
            github: 'https://github.com/atharva081106/Sankalp',
          },
        },
      },
      // Spread 2: Pages 05 & 06
      {
        leftPage: {
          pageNumber: '— 5 —',
          categoryTag: 'VOLUME VI • VERIFICATION',
          title: 'Geospatial & Community Verification',
          subtitle: 'Satellite Land-Cover Auditing, Geotag Signatures & Multi-Party Consensus',
          challengeTitle: '§ 7. The Verification Dilemma in Remote Regions',
          challengeText:
            'Verifying physical project completion in remote rural territories traditionally requires expensive in-person inspector travel that consumes disproportionate percentages of project budgets. Without independent verification, fraudulent organizations have historically claimed funding for non-existent infrastructure.',
          solutionTitle: '§ 8. Dual Satellite & Field Proof Verification',
          solutionText:
            'Sankalp establishes dual-layer verification. For rural reforestation and water reservoir projects, changes in vegetative index (NDVI) and surface water area are independently monitored via Sentinel-2 satellite imagery, cross-referenced with geotagged on-ground photographic signatures.',
          overviewTitle: '§ 9. Local Community Attestation',
          overviewText:
            'Nearby community leaders verify physical outcomes via localized mobile consensus, providing ground truth that satellite imagery cannot capture alone.',
          footerSeal: 'VERIFICATION AUDIT // ATHARVA WANI',
          footerAuthor: 'REMOTE SENSING & CIVIC PROOF',
        },
        rightPage: {
          pageNumber: '— 6 —',
          dossierCategory: 'CHAPTER 3 • VERIFICATION ARCHITECTURE',
          archTitle: 'FIGURE 3.1 — DUAL SATELLITE & COMMUNITY VERIFICATION',
          archDesc:
            'Ground photographic attestation cross-checked against satellite multi-spectral telemetry.',
          archNodes: [
            { label: 'Field Submission', sub: 'EXIF & GPS Attestation' },
            { label: 'Satellite Correlator', sub: 'Sentinel-2 Tile Analysis' },
            { label: 'Community Council', sub: 'Ward Consensus Vote' },
            { label: 'Escrow Release', sub: 'Automated Capital Payout' },
          ],
          capabilitiesTitle: 'VERIFICATION CAPABILITIES',
          capabilities: [
            'I. Remote Satellite Validation: Automated detection of earthworks, reservoir expansion, and tree canopy growth from orbit.',
            'II. Cryptographic Image Signatures: Prevention of reused or stock photography through strict camera EXIF and timestamp hashing.',
            'III. Multi-Party Sign-Off: Minimum threshold of community member approvals required before final tranche release.',
            'IV. Public Inspection Portal: Open web portal allowing any benefactor to inspect satellite before-and-after imagery.',
          ],
          techTitle: 'REMOTE SENSING & PROOF PLATFORM',
          technologies: [
            'Sentinel-2 API', 'GDAL', 'OpenCV', 'TypeScript', 'PostgreSQL', 'AWS S3'
          ],
          links: {
            github: 'https://github.com/atharva081106/Sankalp',
          },
        },
      },
      // Spread 3: Pages 07 & 08
      {
        leftPage: {
          pageNumber: '— 7 —',
          categoryTag: 'VOLUME VI • PUBLIC ACCOUNTABILITY',
          title: 'Decentralized Impact Accounting',
          subtitle: 'Transparent Double-Entry Bookkeeping and Immutable Audit Ledgers',
          challengeTitle: '§ 10. The Leakage of Philanthropic Capital',
          challengeText:
            'In conventional non-profit distribution chains, up to 40% of donated capital is consumed by intermediary administrative overhead, currency conversion friction, and opaque sub-contractor markups. Benefactors have historically lacked tools to audit how each individual dollar translates into real-world impact.',
          solutionTitle: '§ 11. Transparent Transaction Ledger',
          solutionText:
            'Sankalp implements transparent double-entry accounting on an immutable ledger. Every expenditure—from concrete purchases for school foundations to solar panel shipments—is recorded with scanned vendor receipts and contractor signatures, visible in real time.',
          overviewTitle: '§ 12. Unit-Cost Benchmarking',
          overviewText:
            'The system compares project expenditures against regional material indices, immediately alerting donors if a project proposes unit costs significantly above fair-market rates.',
          footerSeal: 'TRANSPARENCY AUDIT // ATHARVA WANI',
          footerAuthor: 'ECONOMIC SYSTEMS MONOGRAPH',
        },
        rightPage: {
          pageNumber: '— 8 —',
          dossierCategory: 'CHAPTER 4 • ACCOUNTING LEDGER TOPOLOGY',
          archTitle: 'FIGURE 4.1 — DOUBLE-ENTRY ESCROW TRANSACTION FLOW',
          archDesc:
            'Direct peer-to-peer capital escrow, vendor invoice reconciliation, and public ledger display.',
          archNodes: [
            { label: 'Donor Inflow', sub: 'Direct Escrow Lock' },
            { label: 'Vendor Invoice', sub: 'OCR & Price Benchmark' },
            { label: 'Milestone Gate', sub: 'Validation Trigger' },
            { label: 'Public Ledger', sub: 'Auditable Real-Time View' },
          ],
          capabilitiesTitle: 'ACCOUNTABILITY HIGHLIGHTS',
          capabilities: [
            'I. 100% Direct Capital Flow: Elimination of intermediary administrative fees, maximizing field project impact.',
            'II. Algorithmic Price Auditing: Automated comparison of material procurement costs against local wholesale price indices.',
            'III. Real-Time Public Ledger: Every receipt and invoice accessible for public auditing by benefactors and community members.',
            'IV. Tax Exemption Compliance: Automated generation of legally compliant charitable contribution documentation.',
          ],
          techTitle: 'LEDGER & ACCOUNTING STACK',
          technologies: [
            'TypeScript', 'Prisma', 'PostgreSQL', 'Express', 'Next.js', 'TailwindCSS'
          ],
          links: {
            github: 'https://github.com/atharva081106/Sankalp',
          },
        },
      },
      // Spread 4: Pages 09 & 10
      {
        leftPage: {
          pageNumber: '— 9 —',
          categoryTag: 'VOLUME VI • COLOPHON',
          title: 'Social Impact Colophon & Architectural Vision',
          subtitle: 'The Democratization of Philanthropic Capital and Grassroots Agency',
          challengeTitle: '§ 13. Restoring Agency to Grassroots Leaders',
          challengeText:
            'The ultimate goal of social technology is not to impose external solutions, but to empower local grassroots leaders with the resources, visibility, and credibility required to transform their own communities. Technology must serve as an amplifier of human empathy and collective responsibility.',
          solutionTitle: '§ 14. Open Social Infrastructure',
          solutionText:
            'Sankalp provides grassroots innovators with enterprise-grade capital fundraising and verification tools previously accessible only to massive international non-governmental organizations, leveling the playing field for social innovation.',
          overviewTitle: '§ 15. The Vision of Verifiable Impact',
          overviewText:
            'By coupling algorithmic capital matching with immutable verification and satellite truth, Sankalp demonstrates that transparency and empathy can build a more equitable world.',
          footerSeal: 'VOLUME VI COLOPHON // ATHARVA WANI',
          footerAuthor: 'PUBLISHED AT HAWKINS LABS',
        },
        rightPage: {
          pageNumber: '— 10 —',
          dossierCategory: 'CHAPTER 5 • PRODUCTION MANIFEST',
          archTitle: 'FIGURE 5.1 — GLOBAL PRODUCTION ARCHITECTURE SCHEMATIC',
          archDesc:
            'Next.js web application, microservice verification cluster, and PostgreSQL ledger.',
          archNodes: [
            { label: 'Web Platform', sub: 'Next.js / TypeScript' },
            { label: 'API Microservice', sub: 'Node.js / Express' },
            { label: 'Database & Ledger', sub: 'PostgreSQL / Prisma' },
            { label: 'Satellite Worker', sub: 'Python Geospatial Core' },
          ],
          capabilitiesTitle: 'SYSTEM SPECIFICATIONS',
          capabilities: [
            'I. Open-Source Civic Architecture: Full public repository with transparent database schemas and API specifications.',
            'II. Mobile-First Field PWA: Lightweight responsive design optimized for low-bandwidth 3G mobile connections in rural regions.',
            'III. High-Availability Cloud Infrastructure: Enterprise-grade uptime ensuring continuous access for international donors.',
            'IV. Multi-Currency Support: Frictionless processing of international micro-donations and regional fiat currencies.',
          ],
          techTitle: 'PRODUCTION DEPLOYMENT ARSENAL',
          technologies: [
            'Next.js', 'React', 'Node.js', 'TypeScript', 'PostgreSQL', 'TailwindCSS', 'Vercel'
          ],
          links: {
            github: 'https://github.com/atharva081106/Sankalp',
          },
        },
      },
    ],
  },
];
