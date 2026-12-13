export type ChiselCategory = 'all' | 'sketch' | 'modeling' | 'print' | 'privacy';

export type ExportFormatCode = '3MF' | 'STL' | 'STEP' | 'OBJ' | 'GLB' | 'PLY' | 'DXF';

export type LeadershipRegion = 'all' | 'australia' | 'europe' | 'india';

export interface ExpertiseArea {
  id: string;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
}

export interface ChiselCapability {
  id: string;
  title: string;
  category: Exclude<ChiselCategory, 'all'>;
  description: string;
  badge: string;
}

export interface ExportFormatSpec {
  code: ExportFormatCode;
  name: string;
  bestFor: string;
  detail: string;
}

export interface ChiselPlan {
  id: 'free' | 'pro';
  name: string;
  priceLabel: string;
  subtitle: string;
  features: string[];
  highlighted?: boolean;
}

export interface LeadershipMilestone {
  id: string;
  era: string;
  role: string;
  orgTag: string;
  location: string;
  region: Exclude<LeadershipRegion, 'all'>;
  summary: string;
  impact: string[];
}

export interface PrivacySection {
  id: string;
  title: string;
  summary: string;
  paragraphs: string[];
  bullets?: string[];
}

export const EXPERTISE_AREAS: ExpertiseArea[] = [
  {
    id: 'ai-models',
    title: 'AI Apps & Custom SLMs / LLMs',
    tagline: 'Right-sized intelligence for real problems',
    description:
      'We build focused AI applications and tailor Small Language Models (SLMs) and Large Language Models (LLMs) around specific domain workflows, latency budgets, and privacy boundaries.',
    highlights: [
      'Domain-adapted SLMs & fine-tuned LLMs',
      'Agentic developer & engineering workflows',
      'On-device and low-latency inference pipelines',
    ],
  },
  {
    id: 'mobile-tech',
    title: 'Mobile & Graphics Engineering',
    tagline: 'Native precision on tablets and phones',
    description:
      'Deep experience building resilient mobile platforms—from high-frame-rate native graphics and stylus-first ergonomics to offline-first storage and encrypted local state.',
    highlights: [
      'Offline-first architecture & local encryption',
      'S Pen, touch & multi-modal interaction craft',
      'Automated performance profiling & CI/CD gating',
    ],
  },
  {
    id: 'frontend-tech',
    title: 'Frontend & Product Systems',
    tagline: 'Clear interfaces built to last',
    description:
      'We pair disciplined system design with modern frontend architecture—accessible component libraries, cross-platform delivery, and responsive tooling that stays out of the user’s way.',
    highlights: [
      'Accessible, componentized design systems',
      'Cross-platform web & desktop architectures',
      'Design-to-code automation & strict test coverage',
    ],
  },
];

export const CHISEL_CAPABILITIES: ChiselCapability[] = [
  {
    id: 'sketch-constraints',
    title: 'Constraint-Driven 2D Sketching',
    category: 'sketch',
    badge: 'S Pen & Touch',
    description:
      'Sketch directly on Android tablets and phones with geometric constraints and live dimensions tuned for both S Pen precision and comfortable touch input.',
  },
  {
    id: 'solid-modeling',
    title: 'Precise Solid B-Rep Modeling',
    category: 'modeling',
    badge: 'Precise Engine',
    description:
      'Turn constrained sketches into solid, manufacturable parts with extrude, revolve, fillet, shell, holes, modelled ISO/UNC/UNF threads, and fasteners.',
  },
  {
    id: 'measure-inspect',
    title: 'Direct Measurement & Inspection',
    category: 'modeling',
    badge: 'Real-Time CAD',
    description:
      'Measure distances, radii, and clearances directly on your geometry before committing a single gram of filament to the printer.',
  },
  {
    id: 'print-preview',
    title: 'Layer-by-Layer Print Preview',
    category: 'print',
    badge: '3D Print Ready',
    description:
      'Inspect your 3D-printable parts layer by layer right inside Chisel 3D to catch overhangs, thin walls, and tolerances early.',
  },
  {
    id: 'multi-export',
    title: '7 Industry Export Formats',
    category: 'print',
    badge: '3MF · STL · STEP',
    description:
      'Export cleanly to 3MF, STL, STEP, OBJ, GLB, PLY, or DXF for slicers, desktop CAD suites, CNC workflows, and 3D viewers.',
  },
  {
    id: 'offline-encrypted',
    title: '100% Offline & On-Device Encrypted',
    category: 'privacy',
    badge: 'Zero Cloud Lock-In',
    description:
      'Works completely offline with no account and no ads. Your designs stay encrypted on your device, with optional password-protected backups in Pro.',
  },
];

export const EXPORT_FORMATS: ExportFormatSpec[] = [
  {
    code: '3MF',
    name: '3D Manufacturing Format',
    bestFor: 'Modern 3D Printing & Slicers',
    detail: 'Compact, watertight mesh container preserving units and metadata for modern slicers.',
  },
  {
    code: 'STL',
    name: 'Stereolithography Mesh',
    bestFor: 'Universal FDM & SLA Slicers',
    detail: 'Ubiquitous triangulated surface mesh supported by virtually every 3D printer workflow.',
  },
  {
    code: 'STEP',
    name: 'ISO 10303 B-Rep CAD',
    bestFor: 'Interchange with Desktop CAD & CNC',
    detail: 'Exact parametric solid geometry interchange without mesh approximation loss.',
  },
  {
    code: 'OBJ',
    name: 'Wavefront 3D Object',
    bestFor: '3D Rendering & Asset Pipelines',
    detail: 'Widely supported polygon mesh format for visualization, sculpting, and game tools.',
  },
  {
    code: 'GLB',
    name: 'Binary glTF 2.0',
    bestFor: 'Web, AR & Real-Time Viewers',
    detail: 'Self-contained binary format built for fast web previews and interactive 3D sharing.',
  },
  {
    code: 'PLY',
    name: 'Polygon File Format',
    bestFor: '3D Scanning & Mesh Analysis',
    detail: 'Flexible vertex-and-face format suited for geometry inspection and research tools.',
  },
  {
    code: 'DXF',
    name: 'Drawing Exchange Format',
    bestFor: '2D Laser Cutting & Profiles',
    detail: 'Precision 2D vector drawing export for laser cutters, plotters, and CNC routers.',
  },
];

export const CHISEL_PLANS: ChiselPlan[] = [
  {
    id: 'free',
    name: 'Chisel 3D Free',
    priceLabel: 'Free to Start',
    subtitle: 'Full CAD power out of the box—no trials, no feature gates, no ads.',
    features: [
      'Up to 5 local designs',
      'Every modeling, constraint, thread & preview feature included',
      'All 7 export formats (3MF, STL, STEP, OBJ, GLB, PLY, DXF)',
      '100% offline, no account required, encrypted on device',
    ],
  },
  {
    id: 'pro',
    name: 'Chisel 3D Pro',
    priceLabel: 'Pro Upgrade',
    subtitle: 'Built for prolific makers, engineers, and studio workflows.',
    highlighted: true,
    features: [
      'Unlimited local designs on your device',
      'Password-protected encrypted backup files you control',
      'Every modeling, constraint, thread & export feature included',
      '100% offline, zero ads, zero cloud lock-in',
    ],
  },
];

export const LEADERSHIP_STATS = [
  { label: 'Years Engineering Craft', value: '13+' },
  { label: 'Countries Worked Across', value: '4' },
  { label: 'Academic Research', value: 'MSc · Germany' },
  { label: 'Core Focus', value: 'AI · Mobile · CAD' },
];

export const LEADERSHIP_MILESTONES: LeadershipMilestone[] = [
  {
    id: 'ai-infra-lead',
    era: 'Recent · Bengaluru',
    role: 'Principal / Staff AI & Mobile Infrastructure Leadership',
    orgTag: 'Agentic AI & Mobile Platforms',
    location: 'Bengaluru, India',
    region: 'india',
    summary:
      'Leading autonomous AI systems, developer tooling, and mobile engineering excellence at scale across high-growth consumer platforms.',
    impact: [
      'Architected autonomous crash-monitoring pipelines that diagnose production issues and draft verified fix PRs.',
      'Built automated design-to-code generators and AI-driven CI/CD performance gating.',
      'Architected cross-platform B2B frontends and mentored senior engineering teams.',
    ],
  },
  {
    id: 'ex-bill',
    era: '2020 – 2023 · Sydney',
    role: 'Staff Mobile Engineer',
    orgTag: 'Ex-BILL (Invoice2go)',
    location: 'Sydney, Australia',
    region: 'australia',
    summary:
      'Led Android engineering, security hardening, and accessible componentized design systems through a major international acquisition.',
    impact: [
      'Recognized for key technical leadership supporting the Invoice2go acquisition by BILL.',
      'Delivered accessible, reusable UI design systems and shift-left release automation.',
    ],
  },
  {
    id: 'ex-canva',
    era: '2018 – 2020 · Sydney',
    role: 'Mobile Platform Engineer',
    orgTag: 'Ex-Canva',
    location: 'Sydney, Australia',
    region: 'australia',
    summary:
      'Architected developer ecosystems and cross-platform creative integrations used by teams and builders worldwide.',
    impact: [
      'Architected and launched the Canva Android SDK from the ground up for global external developers.',
      'Drove Share-to-Canva creative workflow activation up to 84% with native-to-web RPC integrations.',
    ],
  },
  {
    id: 'ex-loop-zeiss',
    era: '2013 – 2018 · Europe',
    role: 'Mobile, Smart Optics UX & Research',
    orgTag: 'Ex-LOOP New Media · Ex-Carl Zeiss Smart Optics',
    location: 'Salzburg, Austria & Aalen / Aachen, Germany',
    region: 'europe',
    summary:
      'Five years building offline-first European media apps, RTOS smart-glasses interfaces, and graduate research at RWTH Aachen University.',
    impact: [
      'MSc Media Informatics, RWTH Aachen University (Germany) — thesis on multi-modal HMD & smart-glasses interaction.',
      'Published research on gaze-contingent rendering with Carl Zeiss Smart Optics.',
      'Engineered offline-first sync architectures and bespoke animations for European media clients.',
    ],
  },
];

export const CHISEL_PRIVACY_SECTIONS: PrivacySection[] = [
  {
    id: 'overview',
    title: '1. Offline-First & Zero Data Collection',
    summary: 'Chisel 3D works completely offline. We do not collect, transmit, or sell your personal data or 3D models.',
    paragraphs: [
      'Chisel 3D is a precise 3D CAD application built by ShubriAI for Android tablets and phones, designed for the S Pen and touch. It works fully offline with no user account, no sign-in, and no advertising.',
      'ShubriAI does not operate a cloud backend that receives your sketches, solid models, measurements, or project metadata. Because the app runs locally on your device, your intellectual property and creative work remain exclusively under your control.',
    ],
  },
  {
    id: 'encryption',
    title: '2. On-Device Storage & Encryption',
    summary: 'Your designs stay encrypted directly on your device.',
    paragraphs: [
      'All Chisel 3D project files are stored locally on your device and encrypted on-device. You can start free with up to 5 designs and every CAD feature included.',
      'If you upgrade to Chisel 3D Pro, you unlock unlimited local designs and password-protected backup files. Backup encryption passwords are chosen by you and are never sent to ShubriAI—meaning only you can decrypt and restore your backups.',
    ],
    bullets: [
      'No account creation or email registration required',
      'No cloud sync or remote server storage of your CAD files',
      'Local encryption on-device plus optional password-protected backups in Pro',
    ],
  },
  {
    id: 'exports',
    title: '3. Exported CAD & 3D Print Files',
    summary: 'Exports are saved only where you choose.',
    paragraphs: [
      'When you export parts to 3MF, STL, STEP, OBJ, GLB, PLY, or DXF, Chisel 3D writes the exported file directly to the local storage or share target you explicitly select through your operating system.',
      'ShubriAI never inspects, uploads, or retains copies of exported geometry.',
    ],
  },
  {
    id: 'ads-analytics',
    title: '4. No Ads & No Third-Party Trackers',
    summary: 'Zero advertising SDKs and zero behavioral tracking.',
    paragraphs: [
      'Chisel 3D contains no advertisements, no third-party ad networks, and no cross-app behavioral tracking SDKs. We do not profile users or monetize user activity.',
    ],
  },
  {
    id: 'purchases',
    title: '5. Store Purchases & Platform Services',
    summary: 'Billing is handled strictly by Google Play or the Apple App Store.',
    paragraphs: [
      'When you purchase Chisel 3D Pro, payment processing and receipts are handled solely by Google Play or the Apple App Store under their respective privacy policies. ShubriAI never receives or stores your credit card or payment instrument details.',
    ],
  },
  {
    id: 'contact',
    title: '6. Policy Updates & Contact',
    summary: 'Clear communication if anything ever changes.',
    paragraphs: [
      'If we ever update this Privacy Policy to reflect new optional features, the updated version will be published at https://shubri.com/chisel3d/privacy with a revised effective date.',
      'For privacy questions regarding Chisel 3D or ShubriAI, please reach out via the contact section on shubri.com.',
    ],
  },
];
