import type { Project } from '../types';

export const getProjectFallbackImage = (
  project: Pick<Project, 'id' | 'slug'>,
): string | undefined => {
  if (project.id === 'proj-1' || project.slug === 'ai-driver-awareness-system') {
    return '/ai-driver-awareness.webp';
  }
  if (project.id === 'proj-2' || project.slug === 'sacha-sauda') {
    return '/sacha-sauda.webp';
  }
  if (
    project.id === 'proj-3' ||
    project.slug === 'sanskar-katha' ||
    project.slug === 'student-performance-prediction'
  ) {
    return '/sanskar-katha.webp';
  }
  if (project.id === 'proj-4' || project.slug === 'swagatam-vijay-bakers') {
    return '/bakery-project.webp';
  }
  return undefined;
};

export const initialProjects: Project[] = [
  {
    id: 'proj-1',
    title: 'AI Driver Awareness System',
    slug: 'ai-driver-awareness-system',
    category: 'AI & Computer Vision',
    filterCategory: 'AI/ML',
    description: 'An AI-powered driver safety monitoring system that detects fatigue, drowsiness, and distraction in real time using OpenCV and facial landmark analysis.',
    problem: 'Driver fatigue and micro-sleep distractions contribute to severe vehicular accidents worldwide. Standard warning mechanisms lack real-time facial metric detection.',
    solution: 'Engineered an edge-ready computer vision pipeline utilizing facial landmark estimation to calculate Eye Aspect Ratio (EAR) and head-pose orientation, delivering instant safety notifications.',
    features: [
      'Real-time Eye Aspect Ratio (EAR) calculation for micro-sleep & drowsiness detection',
      'Head pose and gaze estimation to identify road distraction',
      'Yawn frequency and facial fatigue pattern recognition',
      'Optimized lightweight inference for standard webcams and embedded systems'
    ],
    technologies: ['Python', 'OpenCV', 'Computer Vision', 'Machine Learning', 'NumPy'],
    architecture: 'Webcam Stream → Frame Preprocessing → 68-Point Facial Landmark Detection → EAR Metric Calculation → Immediate Safety Trigger',
    process: [
      'Built video stream ingestion and frame equalization using OpenCV.',
      'Extracted facial coordinates using 68-point facial landmark predictors.',
      'Derived mathematical thresholding for EAR to distinguish natural blinks from micro-sleep closures.',
      'Tested continuous real-time execution at 30+ FPS.'
    ],
    results: 'Delivered reliable real-time detection with minimal false alarms under varying cabin lighting conditions.',
    githubUrl: 'https://github.com/ansh-sahu-tech/AI-Driver-Safety-Awareness-System',
    liveUrl: 'https://github.com/ansh-sahu-tech/AI-Driver-Safety-Awareness-System',
    imageUrl: '/ai-driver-awareness.webp',
    featured: true,
    published: true,
    createdAt: '2025-01-15T10:00:00.000Z',
    updatedAt: '2025-02-10T14:30:00.000Z',
    systemCode: 'SYS-01 // EDGE-CV-INFERENCE',
    status: 'PRODUCTION READY',
    year: '2025',
    version: 'v1.2.4',
    pipeline: 'Webcam Stream → 68-pt Mesh → EAR Metric → Real-time Alert',
    metrics: [
      { label: 'INFERENCE', value: '< 45ms' },
      { label: 'FRAME RATE', value: '30+ FPS' },
      { label: 'ALGORITHM', value: 'EAR / MAR' },
    ],
    highlights: [
      'Real-time EAR & MAR facial landmark tracking (68 points)',
      'Distraction & micro-sleep audio threshold warnings'
    ],
    telemetry: ['30+ FPS', 'EAR 0.32', '<45ms Latency']
  },
  {
    id: 'proj-2',
    title: 'Geo Build Mart',
    slug: 'sacha-sauda',
    category: 'Home & Construction Marketplace',
    filterCategory: 'Frontend',
    description: 'A modern marketplace for home and construction needs to explore properties, building materials, home products, and services. Features a clean and responsive interface designed for fast product discovery and enquiries with a practical, professional user experience.',
    problem: 'Property seekers, homeowners, and builders traditionally struggle with fragmented sources to compare properties, source building materials, purchase home products, and contract verified services under one roof.',
    solution: 'Engineered a modern, unified marketplace for home and construction needs. Designed with a clean, responsive interface for effortless browsing, fast product discovery, direct enquiries, and an intuitive user experience.',
    features: [
      'Modern marketplace covering properties, building materials, home products, and services',
      'Clean and responsive interface engineered for easy browsing across all device types',
      'Fast product discovery with real-time filtering, categorization, and search',
      'Streamlined customer enquiry system for instant quotes and supplier communication',
      'Simple, practical, and professional user experience optimized for high conversion'
    ],
    technologies: ['React', 'JavaScript', 'Tailwind CSS', 'Responsive Design', 'REST APIs'],
    architecture: 'React SPA → State Management → Tailwind CSS Layout → RESTful Service Integration',
    process: [
      'Structured catalog schemas spanning properties, construction materials, home decor, and services.',
      'Designed a clean, responsive interface tailored for fast browsing and product discovery.',
      'Implemented intuitive enquiry and contact flows for quick user engagements.',
      'Tested responsive layouts across mobile, tablet, and desktop for a practical and polished user experience.'
    ],
    results: 'Delivered a modern, high-performance marketplace enabling seamless product discovery and instant enquiries for home and construction requirements.',
    githubUrl: 'https://github.com/ansh-sahu-tech',
    liveUrl: 'https://sacha-sauda-five.vercel.app/',
    imageUrl: '/sacha-sauda.webp',
    featured: true,
    published: true,
    createdAt: '2024-12-10T09:00:00.000Z',
    updatedAt: '2025-01-20T11:00:00.000Z',
    systemCode: 'SYS-02 // E-COMM-PLATFORM',
    status: 'PRODUCTION LIVE',
    year: '2026',
    version: 'v2.1.0',
    pipeline: 'Client UI → Filter Queries → REST Services → Instant Inquiry Dispatch',
    metrics: [
      { label: 'PERFORMANCE', value: '98 / 100' },
      { label: 'ARCHITECTURE', value: 'React 18 SPA' },
      { label: 'INTEGRATION', value: 'REST APIs' },
    ],
    highlights: [
      'Unified catalog for properties & construction supplies',
      'Streamlined multi-channel client inquiry routing'
    ],
    telemetry: ['98/100 Vitals', 'REST Endpoints', 'Dynamic Catalog']
  },
  {
    id: 'proj-3',
    title: 'Sanskar Katha',
    slug: 'sanskar-katha',
    category: 'Cultural & Storytelling Platform',
    filterCategory: 'Frontend',
    description: 'A modern cultural heritage and storytelling web platform preserving traditional Indian moral stories, filial devotion narratives (Mata-Pita Bhakti), sacred Vedic shlokas, and family values with bilingual reading and integrated audio narration.',
    problem: 'Generational stories and traditional moral teachings often lack engaging, accessible, and high-performance digital spaces designed for modern multilingual readers.',
    solution: 'Architected an elegant, responsive digital storytelling platform built with Next.js, featuring continuous Vedic shloka ticker, temple bell acoustics, bilingual localization (Hindi/English), and rich illustrated stories.',
    features: [
      'Curated collection of Indian moral and mythological stories focusing on filial devotion and familial respect',
      'Sacred Vedic shlokas marquee with Sanskrit text, pronunciation, and contextual translations',
      'Interactive temple bell audio effects and ambient audio narration support',
      'Bilingual Hindi & English toggling with responsive typography optimized for Devanagari script',
      'Real-time story search, categorized themes, and personal bookmarking reading list'
    ],
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Web Audio API', 'Devanagari Typography'],
    architecture: 'Next.js App Router → Server/Client Hybrid Components → Tailwind CSS Theming → Web Audio Engine → Bilingual i18n State',
    process: [
      'Designed a heritage-inspired aesthetic featuring traditional color palettes and warm parchment backdrops.',
      'Structured comprehensive story schemas covering classical narratives such as Shravan Kumar, Lord Rama, and Bhakt Pundalik.',
      'Implemented Web Audio interactive elements including temple bell chimes and continuous Vedic shloka marquee.',
      'Optimized Core Web Vitals, Devanagari font rendering, and seamless mobile responsiveness on Vercel edge network.'
    ],
    results: 'Delivered an immersive, high-performance web experience serving readers with timeless cultural stories and filial reverence.',
    githubUrl: 'https://github.com/ansh-sahu-tech',
    liveUrl: 'https://sanskar-katha.vercel.app/',
    imageUrl: '/sanskar-katha.webp',
    featured: true,
    published: true,
    createdAt: '2025-02-01T10:00:00.000Z',
    updatedAt: '2025-03-10T12:00:00.000Z',
    systemCode: 'SYS-03 // AUDIO-STACK-SSR',
    status: 'VERCEL EDGE',
    year: '2025',
    version: 'v2.0.2',
    pipeline: 'Next.js App Router → Shloka Marquee → Web Audio Engine → Bilingual State',
    metrics: [
      { label: 'AUDIO ENGINE', value: 'Web Audio' },
      { label: 'ROUTING', value: 'App Router' },
      { label: 'LOCALIZATION', value: 'Hindi / EN' },
    ],
    highlights: [
      'Interactive temple bells & sacred Vedic shloka ticker',
      'Bilingual Devanagari typography & reading bookmarks'
    ],
    telemetry: ['Web Audio API', 'Next.js 14 SSR', 'Devanagari i18n']
  },
  {
    id: 'proj-4',
    title: 'Swagatam Vijay Bakers',
    slug: 'swagatam-vijay-bakers',
    category: 'Web Development',
    filterCategory: 'Frontend',
    description: 'A modern, responsive e-commerce web platform engineered for a premier bakery business, featuring catalog navigation, dynamic product showcase, and streamlined inquiry workflows.',
    problem: 'The artisanal bakery needed a digital storefront to showcase fresh daily menus, display custom cake catalogs, and handle customer order inquiries across mobile devices.',
    solution: 'Constructed a modern React application with TypeScript and Tailwind CSS, deployed live on Vercel with responsive layouts and interactive product filtering.',
    features: [
      'Fast, responsive product catalog with categorized bakery views',
      'Interactive customer inquiry flow for custom cake orders',
      'Clean component design system optimized for mobile touchscreens',
      'Live deployment with continuous integration on Vercel'
    ],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Responsive Design', 'Vercel'],
    architecture: 'React SPA → Tailwind CSS Styling → Component Hierarchy → Vercel Edge CDN Deployment',
    process: [
      'Developed responsive UI components tailored for fast food catalog browsing.',
      'Implemented instant category filtering and search.',
      'Optimized image loading and typography for fast mobile performance.',
      'Deployed production build to Vercel with automated branch previews.'
    ],
    results: 'Delivered a production web application with fast load times and positive client feedback.',
    githubUrl: 'https://github.com/ansh-sahu-tech',
    liveUrl: 'https://bakery-taupe-six.vercel.app/',
    imageUrl: '/bakery-project.webp',
    featured: true,
    published: true,
    createdAt: '2024-08-01T12:00:00.000Z',
    updatedAt: '2024-08-25T14:00:00.000Z',
    systemCode: 'SYS-04 // STOREFRONT-EDGE',
    status: 'PRODUCTION LIVE',
    year: '2024',
    version: 'v1.4.0',
    pipeline: 'React TS → Categorized Catalog → Inquiry Modal → Vercel Edge CDN',
    metrics: [
      { label: 'TYPE SAFETY', value: 'Strict TS' },
      { label: 'DEPLOYMENT', value: 'Edge CDN' },
      { label: 'RESPONSIVE', value: 'Mobile-First' },
    ],
    highlights: [
      'Dynamic artisanal catalog with interactive filters',
      'Direct inquiry funnel with sub-second page delivery'
    ],
    telemetry: ['Vercel Edge CDN', 'Strict TypeScript', 'Mobile First']
  }
];
