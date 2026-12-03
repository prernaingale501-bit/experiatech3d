import React, { lazy, Suspense, useState, useEffect, useRef, useMemo, createContext, useContext } from 'react';
import { BrowserRouter, HashRouter, Link, matchPath, useLocation, useNavigate } from 'react-router-dom';
import { LazyMotion, domAnimation, m } from 'framer-motion';
import { CityExplorer, CursorAccent, Hero, InteractiveNetwork, ProjectGallery, SceneView, serviceKinds } from './world/World';
import {
  Code2, Globe, Smartphone, BrainCircuit, Palette, Cloud, ShieldCheck,
  RefreshCw, Cpu, ArrowRight, ChevronDown, ChevronRight, ChevronLeft,
  Menu, X, Search, Sparkles, CheckCircle2, Layers, Rocket, Terminal,
  Database, Lock, Zap, Building2, HeartPulse, GraduationCap, Landmark,
  ShoppingBag, Home as HomeIcon, Factory, Truck, Plane, Film, Car,
  Briefcase, Users, Award, Clock, Star, HelpCircle, Mail, Phone, MapPin,
  Send, Filter, Calendar, BookOpen, ArrowUp, AlertTriangle, Check,
  Eye, EyeOff, Sliders, ExternalLink, Compass, GitBranch, Server,
  Activity, Box, Hexagon, Radio, Shield, TrendingUp, UserCheck, Copy, Share2
} from 'lucide-react';

// ============================================================================
// 1. GLOBAL STATE & CLIENT-SIDE ROUTER CONTEXT (Sandbox-Safe)
// ============================================================================

const AppContext = createContext(null);

const Exhibition = lazy(() => import('./demos/Exhibition'));

const ROUTE_PATHS = {
  home: '/', about: '/about', services: '/services', 'service-detail': '/services/:id', 'service-demo': '/services/:id/demo',
  industries: '/industries', portfolio: '/portfolio', 'case-study': '/portfolio/:id',
  technologies: '/technologies', process: '/process', careers: '/careers',
  blog: '/blog', 'blog-detail': '/blog/:id', contact: '/contact', privacy: '/privacy', terms: '/terms',
};

function resolveRoute(pathname) {
  for (const [page, pattern] of Object.entries(ROUTE_PATHS)) {
    const match = matchPath(pattern, pathname);
    if (match) return { page, param: match.params.id ?? null };
  }
  return { page: '404', param: null };
}

export function useApp() {
  return useContext(AppContext);
}

// ============================================================================
// 2. COMPREHENSIVE ENTERPRISE DATA STORE
// ============================================================================

const SERVICES_DATA = [
  {
    id: 'software-development',
    slug: 'software-development',
    code: 'A',
    title: 'Software Development',
    shortTitle: 'Software Engineering',
    tagline: 'Mission-critical custom software architectures engineered for global scale.',
    description:
      'We architect, engineer, and modernize resilient enterprise software platforms tailored to complex operational workflows, high concurrency, and strict regulatory standards.',
    icon: Code2,
    accent: '#635BFF',
    subServices: [
      'Custom Software Development',
      'Enterprise Software Solutions',
      'SaaS Product Development',
      'CRM Development',
      'ERP Development',
      'Business Automation Software',
      'Legacy Software Modernization',
      'Software Integration',
    ],
    features: [
      { title: 'Modular Microservices Architecture', desc: 'Decoupled services designed for independent scaling, fault isolation, and rapid feature velocity.' },
      { title: 'Multi-Tenant SaaS Foundations', desc: 'Role-based access control, tenant data isolation, metering, and subscription billing readiness.' },
      { title: 'Zero-Downtime Legacy Migration', desc: 'Strangler-fig modernization patterns that transform monolithic systems without operational disruption.' },
      { title: 'Enterprise API Orchestration', desc: 'High-throughput REST, GraphQL, and event-driven messaging pipelines connecting ERP, CRM, and third-party tools.' },
    ],
    benefits: [
      'Up to 45% reduction in manual operational bottlenecks through automated workflows',
      '99.99% target availability via redundant distributed system topologies',
      'Full intellectual property ownership with clean, documented codebases',
      'Seamless interoperability across legacy mainframes and modern cloud stacks',
    ],
    technologies: ['React', 'Node.js', 'Python', 'Java', '.NET', 'PostgreSQL', 'Docker', 'Kubernetes', 'AWS'],
    relatedProjectIds: ['nexus-erp-core', 'finpulse-treasury'],
  },
  {
    id: 'web-development',
    slug: 'web-development',
    code: 'B',
    title: 'Web Development',
    shortTitle: 'Web Platforms',
    tagline: 'Ultra-fast, interactive web applications and composable digital flagships.',
    description:
      'From interactive WebGL brand flagships to high-volume B2B portals and headless commerce platforms, we craft responsive web experiences engineered for sub-second performance.',
    icon: Globe,
    accent: '#00D4FF',
    subServices: [
      'Custom Website Development',
      'Web Application Development',
      'E-commerce Development',
      'Corporate Website Development',
      'Progressive Web Applications',
      'Enterprise Web Platforms',
      'CMS Development',
      'Web Portal Development',
    ],
    features: [
      { title: 'Edge-Rendered Performance', desc: 'Hybrid SSR/SSG architectures delivering instant First Contentful Paint and superior Core Web Vitals.' },
      { title: 'Headless Commerce & Portals', desc: 'Composable storefronts and self-service customer portals integrated with real-time inventory and billing.' },
      { title: 'Offline-First Progressive Web Apps', desc: 'Service-worker caching, background sync, and push notifications for native-grade browser experiences.' },
      { title: 'WCAG 2.2 AA Accessibility & SEO', desc: 'Semantic markup, keyboard navigation, and structured schema baked into every component.' },
    ],
    benefits: [
      'Higher conversion rates driven by sub-second page transitions and intuitive UX',
      'Unified multi-region content governance via headless CMS workflows',
      'Cross-device consistency from 4K desktop displays to mobile viewports',
      'Enterprise-grade CSP headers, WAF readiness, and automated DDoS mitigation',
    ],
    technologies: ['React', 'Next.js', 'Vue.js', 'Angular', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL'],
    relatedProjectIds: ['veloce-commerce', 'aether-cloud-portal'],
  },
  {
    id: 'mobile-app-development',
    slug: 'mobile-app-development',
    code: 'C',
    title: 'Mobile App Development',
    shortTitle: 'Mobile Apps',
    tagline: 'Native and cross-platform iOS & Android applications built for fluid engagement.',
    description:
      'We design and engineer flagship mobile experiences featuring 60fps animations, biometric security, offline persistence, and deep hardware integration.',
    icon: Smartphone,
    accent: '#9B8CFF',
    subServices: [
      'Android App Development',
      'iOS App Development',
      'Cross-Platform App Development',
      'Flutter Development',
      'React Native Development',
      'Enterprise Mobile Applications',
      'Mobile App UI/UX Design',
      'App Maintenance and Support',
    ],
    features: [
      { title: 'Native & Cross-Platform Excellence', desc: 'Swift/Kotlin native performance or unified Flutter/React Native codebases with native bridges.' },
      { title: 'Biometric & Hardware Security', desc: 'Secure Enclave key storage, FaceID/TouchID authentication, and encrypted local SQLite vaults.' },
      { title: 'Offline Synchronization Engine', desc: 'Conflict-free replicated data types (CRDTs) ensuring field teams work seamlessly without connectivity.' },
      { title: 'Automated App Store Release Pipelines', desc: 'CI/CD signing, TestFlight/Play Console distribution, and real-time crash telemetry.' },
    ],
    benefits: [
      'Up to 40% faster time-to-market across iOS and Android via shared architecture',
      '4.8+ target store ratings driven by haptic feedback and responsive gestures',
      'Seamless IoT, BLE, NFC, and ARKit/ARCore device capabilities',
      'Proactive OS upgrade readiness and continuous performance monitoring',
    ],
    technologies: ['Flutter', 'React Native', 'Swift', 'Kotlin', 'Firebase', 'Node.js', 'GraphQL'],
    relatedProjectIds: ['medisync-mobile', 'swiftfleet-logistics'],
  },
  {
    id: 'ai-machine-learning',
    slug: 'ai-machine-learning',
    code: 'D',
    title: 'AI & Machine Learning',
    shortTitle: 'AI & ML Systems',
    tagline: 'Applied intelligence, generative AI agents, and predictive enterprise models.',
    description:
      'Transform proprietary data into autonomous decision systems. We build production-grade RAG pipelines, domain-tuned LLMs, computer vision systems, and forecasting engines.',
    icon: BrainCircuit,
    accent: '#00D4FF',
    subServices: [
      'Artificial Intelligence Solutions',
      'Machine Learning',
      'Generative AI Applications',
      'AI Chatbots',
      'AI Automation',
      'Predictive Analytics',
      'Natural Language Processing',
      'Computer Vision',
    ],
    features: [
      { title: 'Enterprise RAG & Knowledge Agents', desc: 'Citation-backed conversational assistants grounded securely in internal documents and databases.' },
      { title: 'Predictive Demand & Risk Modeling', desc: 'Time-series forecasting and anomaly detection pipelines trained on multi-modal telemetry.' },
      { title: 'Real-Time Computer Vision', desc: 'Automated visual quality inspection, OCR document extraction, and spatial analytics.' },
      { title: 'AI Guardrails & Governance', desc: 'Hallucination detection, PII redaction, token cost optimization, and audit logging.' },
    ],
    benefits: [
      'Automated resolution of up to 70% of tier-1 customer and employee inquiries',
      'Data-driven forecasting accuracy improvements across supply chain and finance',
      'Private VPC deployment options ensuring proprietary data never leaves your perimeter',
      'Measurable ROI through human-in-the-loop workflow acceleration',
    ],
    technologies: ['Python', 'TensorFlow', 'PyTorch', 'OpenAI', 'PostgreSQL', 'AWS', 'Docker'],
    relatedProjectIds: ['cognisense-ai', 'finpulse-treasury'],
  },
  {
    id: 'ui-ux-design',
    slug: 'ui-ux-design',
    code: 'E',
    title: 'UI/UX & Product Design',
    shortTitle: 'UI/UX Design',
    tagline: 'Human-centric digital product design, interactive prototypes, and scalable design systems.',
    description:
      'We bridge cognitive psychology and precision visual craft to design intuitive interfaces, multi-brand token systems, and validated interactive prototypes.',
    icon: Palette,
    accent: '#635BFF',
    subServices: [
      'UI/UX Design',
      'Product Design',
      'Wireframing',
      'Prototyping',
      'Design Systems',
      'Website Redesign',
      'Mobile App Design',
    ],
    features: [
      { title: 'User Research & Journey Mapping', desc: 'Contextual inquiry, usability testing, and friction audits to validate product-market fit early.' },
      { title: 'Atomic Tokenized Design Systems', desc: 'Figma component libraries synced directly with React/Tailwind design tokens for engineering parity.' },
      { title: 'High-Fidelity Interactive Prototypes', desc: 'Clickable micro-interaction prototypes enabling stakeholder alignment prior to engineering.' },
      { title: 'Data Visualization & Command Centers', desc: 'Clutter-free analytical dashboards built for rapid situational awareness.' },
    ],
    benefits: [
      'Up to 50% reduction in engineering rework via crystal-clear specifications',
      'Consistent brand expression across web, mobile, and embedded displays',
      'Higher user onboarding completion and long-term retention metrics',
      'Inclusive accessibility compliance baked into color contrast and typography',
    ],
    technologies: ['React', 'Tailwind CSS', 'Next.js', 'HTML', 'CSS', 'JavaScript'],
    relatedProjectIds: ['aether-cloud-portal', 'veloce-commerce'],
  },
  {
    id: 'cloud-devops',
    slug: 'cloud-devops',
    code: 'F',
    title: 'Cloud & DevOps',
    shortTitle: 'Cloud & DevOps',
    tagline: 'Resilient multi-cloud infrastructure, Kubernetes orchestration, and automated CI/CD.',
    description:
      'Accelerate release cadence while reducing cloud spend. We engineer Infrastructure-as-Code environments, zero-downtime deployment pipelines, and 24/7 observability.',
    icon: Cloud,
    accent: '#9B8CFF',
    subServices: [
      'Cloud Application Development',
      'AWS Solutions',
      'Microsoft Azure',
      'Google Cloud',
      'Cloud Migration',
      'DevOps Automation',
      'CI/CD Implementation',
      'Infrastructure Management',
    ],
    features: [
      { title: 'Infrastructure as Code (IaC)', desc: 'Reproducible, version-controlled cloud environments across AWS, Azure, and GCP.' },
      { title: 'Kubernetes & Serverless Orchestration', desc: 'Auto-scaling container clusters and event-driven compute tuned for burst traffic.' },
      { title: 'Automated GitOps CI/CD', desc: 'Canary deployments, automated security gates, and instant rollback workflows.' },
      { title: 'FinOps & Full-Stack Observability', desc: 'Distributed tracing, real-time SLO alerting, and continuous cloud cost optimization.' },
    ],
    benefits: [
      'Deployment frequency increased from monthly cycles to multiple times per day',
      '25%–35% average reduction in monthly cloud compute and storage spend',
      'Automated disaster recovery with strict RPO/RTO guarantees',
      'Complete auditability across every infrastructure mutation',
    ],
    technologies: ['AWS', 'Azure', 'Google Cloud', 'Docker', 'Kubernetes', 'GitHub Actions', 'Jenkins'],
    relatedProjectIds: ['aether-cloud-portal', 'nexus-erp-core'],
  },
  {
    id: 'cybersecurity',
    slug: 'cybersecurity',
    code: 'G',
    title: 'Cybersecurity',
    shortTitle: 'Cybersecurity',
    tagline: 'Zero-trust application defense, proactive threat auditing, and compliance engineering.',
    description:
      'Safeguard critical digital assets against evolving threats. We embed DevSecOps into your SDLC, perform deep penetration assessments, and harden cloud perimeters.',
    icon: ShieldCheck,
    accent: '#00D4FF',
    subServices: [
      'Application Security',
      'Website Security',
      'Security Audits',
      'Vulnerability Assessment',
      'Data Protection',
      'Security Consulting',
    ],
    features: [
      { title: 'OWASP Top 10 & Penetration Audits', desc: 'Comprehensive manual and automated offensive security testing across web, mobile, and APIs.' },
      { title: 'Zero-Trust Identity & Access', desc: 'OAuth 2.1, OIDC, mutual TLS, and fine-grained policy enforcement across microservices.' },
      { title: 'End-to-End Encryption & Key Vaults', desc: 'FIPS 140-3 compliant encryption at rest and in transit with automated secret rotation.' },
      { title: 'Compliance Readiness Engineering', desc: 'Technical controls aligned with SOC 2 Type II, ISO 27001, GDPR, and HIPAA frameworks.' },
    ],
    benefits: [
      'Early remediation of critical vulnerabilities before production exposure',
      'Accelerated enterprise procurement approval through verifiable security posture',
      'Continuous SAST/DAST scanning integrated into every pull request',
      'Minimized breach blast radius via micro-segmented cloud networks',
    ],
    technologies: ['AWS', 'Azure', 'Kubernetes', 'GitHub Actions', 'Node.js', 'Python'],
    relatedProjectIds: ['finpulse-treasury', 'medisync-mobile'],
  },
  {
    id: 'digital-transformation',
    slug: 'digital-transformation',
    code: 'H',
    title: 'Digital Transformation',
    shortTitle: 'Digital Transformation',
    tagline: 'End-to-end enterprise modernization, intelligent automation, and technology strategy.',
    description:
      'We partner with executive leadership to re-architect legacy operating models into agile, data-centric digital enterprises capable of sustained market leadership.',
    icon: RefreshCw,
    accent: '#635BFF',
    subServices: [
      'Business Process Automation',
      'Digital Strategy',
      'Enterprise Transformation',
      'Workflow Automation',
      'Technology Consulting',
    ],
    features: [
      { title: 'Enterprise Architecture Roadmapping', desc: 'Pragmatic multi-quarter modernization blueprints balancing quick wins with foundational scale.' },
      { title: 'Intelligent Workflow Automation', desc: 'Eliminating repetitive back-office tasks via event-driven orchestration and RPA/AI.' },
      { title: 'Unified Data Lakehouse Strategy', desc: 'Breaking down departmental data silos into a single source of analytical truth.' },
      { title: 'Change Enablement & Co-Delivery', desc: 'Upskilling internal engineering teams alongside Aetheris principal architects.' },
    ],
    benefits: [
      'Accelerated product launch velocity across global business units',
      'Real-time executive visibility into operational KPIs and unit economics',
      'De-risked technology investments through validated proof-of-value milestones',
      'Future-proof digital core ready for AI and ecosystem partnerships',
    ],
    technologies: ['React', 'Python', 'AWS', 'Azure', 'PostgreSQL', 'Kubernetes'],
    relatedProjectIds: ['nexus-erp-core', 'swiftfleet-logistics'],
  },
  {
    id: 'emerging-technologies',
    slug: 'emerging-technologies',
    code: 'I',
    title: 'Emerging Technologies',
    shortTitle: 'Emerging Tech',
    tagline: 'Next-frontier IoT telemetry, spatial computing, distributed ledgers, and big data.',
    description:
      'Pioneer tomorrow’s competitive advantages today. We engineer industrial IoT twins, spatial AR/VR interfaces, enterprise Web3 ledgers, and high-velocity big data pipelines.',
    icon: Cpu,
    accent: '#9B8CFF',
    subServices: [
      'Internet of Things (IoT)',
      'Blockchain Development',
      'AR/VR Development',
      'Web3 Solutions',
      'Big Data Analytics',
      'API Development',
    ],
    features: [
      { title: 'Industrial IoT & Digital Twins', desc: 'MQTT/edge telemetry ingestion paired with real-time 3D operational twin visualization.' },
      { title: 'Spatial Computing & WebXR', desc: 'Browser-native 3D product configurators, virtual showrooms, and immersive training simulations.' },
      { title: 'Permissioned Ledger & Smart Contracts', desc: 'Audited smart contracts for supply-chain provenance, tokenization, and automated settlement.' },
      { title: 'Streaming Big Data Pipelines', desc: 'Sub-second event ingestion and analytics processing millions of telemetry events per minute.' },
    ],
    benefits: [
      'Real-time predictive maintenance reducing industrial equipment downtime',
      'Immersive customer engagement boosting interactive conversion metrics',
      'Cryptographically verifiable audit trails across multi-party supply networks',
      'High-throughput API ecosystems enabling third-party developer innovation',
    ],
    technologies: ['Python', 'Node.js', 'React', 'MongoDB', 'AWS', 'Docker', 'Kubernetes'],
    relatedProjectIds: ['swiftfleet-logistics', 'cognisense-ai'],
  },
];

const INDUSTRIES_DATA = [
  {
    id: 'healthcare',
    name: 'Healthcare',
    icon: HeartPulse,
    tagline: 'Interoperable clinical platforms & patient-first digital health.',
    description: 'HIPAA-aligned telemedicine suites, HL7/FHIR EHR integrations, AI diagnostic triage tools, and remote patient monitoring apps.',
    highlights: ['FHIR / HL7 Interoperability', 'Telehealth & RPM Apps', 'Clinical AI Decision Support'],
  },
  {
    id: 'education',
    name: 'Education',
    icon: GraduationCap,
    tagline: 'Adaptive EdTech ecosystems & immersive virtual campuses.',
    description: 'AI-personalized learning management systems, live interactive classrooms, credential verification, and student analytics portals.',
    highlights: ['Adaptive AI Tutoring', 'Virtual Labs & WebXR', 'LMS & Assessment Engines'],
  },
  {
    id: 'fintech',
    name: 'FinTech',
    icon: TrendingUp,
    tagline: 'High-frequency payment rails, wealth platforms & embedded finance.',
    description: 'Real-time payment gateways, robo-advisory engines, KYC/AML automation, and multi-currency digital wallet architectures.',
    highlights: ['Sub-Second Payment APIs', 'Automated KYC/AML', 'Algorithmic Wealth Portals'],
  },
  {
    id: 'banking',
    name: 'Banking',
    icon: Landmark,
    tagline: 'Core banking modernization & zero-trust digital channels.',
    description: 'Open-banking API hubs, cloud-native core ledgers, fraud detection neural networks, and omnichannel mobile banking apps.',
    highlights: ['Open Banking APIs', 'Real-Time Fraud Scoring', 'Core Ledger Modernization'],
  },
  {
    id: 'retail-ecommerce',
    name: 'Retail & E-commerce',
    icon: ShoppingBag,
    tagline: 'Composable omnichannel commerce & AI personalization.',
    description: 'Headless storefronts, 3D product configurators, dynamic pricing engines, and unified inventory order management systems.',
    highlights: ['Headless Storefronts', 'Visual Search & Recommendations', 'Omnichannel OMS'],
  },
  {
    id: 'real-estate',
    name: 'Real Estate',
    icon: HomeIcon,
    tagline: 'PropTech platforms, 3D virtual tours & smart building IoT.',
    description: 'Interactive spatial property twins, automated lease management portals, predictive valuation models, and tenant super-apps.',
    highlights: ['3D Spatial Property Twins', 'Smart Building Telemetry', 'Automated Lease Workflows'],
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing',
    icon: Factory,
    tagline: 'Industry 4.0 smart factories & predictive maintenance.',
    description: 'IIoT sensor dashboards, computer-vision defect detection, MES/ERP integration, and digital twin production simulations.',
    highlights: ['IIoT Digital Twins', 'Vision Quality Inspection', 'MES & ERP Orchestration'],
  },
  {
    id: 'logistics',
    name: 'Logistics',
    icon: Truck,
    tagline: 'Autonomous fleet routing & global supply chain visibility.',
    description: 'Real-time GPS/telematics control towers, AI route optimization, warehouse robotics orchestration, and customs automation.',
    highlights: ['AI Route Optimization', 'Cold-Chain IoT Tracking', 'Warehouse Automation'],
  },
  {
    id: 'travel-hospitality',
    name: 'Travel & Hospitality',
    icon: Plane,
    tagline: 'Frictionless booking engines & hyper-personalized guest journeys.',
    description: 'High-concurrency GDS booking aggregators, contactless mobile check-in apps, dynamic yield management, and loyalty platforms.',
    highlights: ['Dynamic Yield Engines', 'Contactless Guest Apps', 'Multi-GDS Aggregation'],
  },
  {
    id: 'media-entertainment',
    name: 'Media & Entertainment',
    icon: Film,
    tagline: 'Low-latency streaming platforms & interactive creator ecosystems.',
    description: 'Adaptive bitrate OTT platforms, AI content tagging, rights management systems, and interactive second-screen experiences.',
    highlights: ['Global OTT Streaming', 'AI Metadata & Indexing', 'Creator Monetization Hubs'],
  },
  {
    id: 'automotive',
    name: 'Automotive',
    icon: Car,
    tagline: 'Connected vehicle cockpits, EV charging networks & mobility apps.',
    description: 'In-vehicle infotainment UI, OTA telemetry pipelines, EV station discovery & billing networks, and connected dealership portals.',
    highlights: ['Connected Car Telemetry', 'EV Charging Networks', 'Digital Showroom 3D'],
  },
  {
    id: 'startups-enterprises',
    name: 'Startups & Enterprises',
    icon: Building2,
    tagline: 'Rapid MVP launchpads for startups; resilient transformation for Fortune 500.',
    description: 'Dedicated product pods that take venture-backed startups from zero to Series B, and modernize global enterprise portfolios.',
    highlights: ['90-Day MVP Acceleration', 'Dedicated Product Pods', 'Enterprise Architecture'],
  },
];

const DEVELOPMENT_PROCESS = [
  {
    step: '01',
    title: 'Discover',
    subtitle: 'Understand Business Goals',
    description: 'Deep-dive stakeholder workshops, market & technical audits, user persona definition, and measurable KPI alignment.',
    deliverables: ['Product Vision Brief', 'Technical Feasibility Audit', 'Success KPI Matrix'],
    icon: Compass,
  },
  {
    step: '02',
    title: 'Strategize',
    subtitle: 'Plan Technology & Architecture',
    description: 'System architecture blueprints, cloud topology design, security threat modeling, and agile sprint roadmap planning.',
    deliverables: ['System Architecture Diagram', 'Tech Stack Blueprint', 'Sprint Release Plan'],
    icon: Layers,
  },
  {
    step: '03',
    title: 'Design',
    subtitle: 'Create User-Friendly Experiences',
    description: 'Information architecture, wireframes, interactive high-fidelity prototypes, and scalable tokenized design systems.',
    deliverables: ['Interactive Figma Prototype', 'Tokenized Design System', 'Usability Test Report'],
    icon: Palette,
  },
  {
    step: '04',
    title: 'Develop',
    subtitle: 'Build Scalable Digital Solutions',
    description: 'Iterative two-week agile sprints with clean modular code, automated unit/integration tests, and transparent staging demos.',
    deliverables: ['Production-Grade Codebase', 'API Documentation', 'Automated Test Suites'],
    icon: Code2,
  },
  {
    step: '05',
    title: 'Test',
    subtitle: 'Ensure Performance & Quality',
    description: 'End-to-end QA automation, load & stress benchmarking, cross-device verification, and OWASP security penetration audits.',
    deliverables: ['QA & Load Benchmark Report', 'Security Audit Sign-Off', 'Accessibility Compliance'],
    icon: ShieldCheck,
  },
  {
    step: '06',
    title: 'Launch',
    subtitle: 'Deploy the Final Product',
    description: 'Zero-downtime blue/green cloud deployment, CDN edge configuration, telemetry instrumentation, and production cutover.',
    deliverables: ['Live Production Release', 'CI/CD Pipeline Handover', 'Observability Dashboards'],
    icon: Rocket,
  },
  {
    step: '07',
    title: 'Support',
    subtitle: 'Maintain & Continuously Improve',
    description: '24/7 SLA monitoring, proactive security patching, conversion analytics optimization, and iterative feature evolution.',
    deliverables: ['24/7 SLA Telemetry', 'Monthly Optimization Audits', 'Feature Growth Roadmap'],
    icon: Activity,
  },
];

const TECHNOLOGIES_DATA = {
  Frontend: [
    { name: 'React', tag: 'UI Library', level: 'Core Stack' },
    { name: 'Next.js', tag: 'Full-Stack Framework', level: 'Core Stack' },
    { name: 'Angular', tag: 'Enterprise SPA', level: 'Enterprise' },
    { name: 'Vue.js', tag: 'Progressive UI', level: 'Production' },
    { name: 'HTML', tag: 'Semantic Web', level: 'Foundation' },
    { name: 'CSS', tag: 'Modern Styling / Tailwind', level: 'Foundation' },
    { name: 'JavaScript', tag: 'ES2024 / TypeScript', level: 'Core Stack' },
  ],
  'Backend Capabilities': [
    { name: 'Node.js', tag: 'Event-Driven Runtime', level: 'Service Capability' },
    { name: 'Laravel', tag: 'PHP Enterprise Web', level: 'Service Capability' },
    { name: 'Python', tag: 'FastAPI / Django / AI', level: 'Service Capability' },
    { name: 'Java', tag: 'Spring Boot Systems', level: 'Service Capability' },
    { name: '.NET', tag: 'C# Enterprise Core', level: 'Service Capability' },
  ],
  Mobile: [
    { name: 'Flutter', tag: 'Cross-Platform UI', level: 'Core Stack' },
    { name: 'React Native', tag: 'JS Native Bridge', level: 'Core Stack' },
    { name: 'Kotlin', tag: 'Modern Android', level: 'Native' },
    { name: 'Swift', tag: 'Modern iOS / visionOS', level: 'Native' },
  ],
  Database: [
    { name: 'MySQL', tag: 'Relational ACID', level: 'Production' },
    { name: 'PostgreSQL', tag: 'Enterprise Relational & Vector', level: 'Core Stack' },
    { name: 'MongoDB', tag: 'Document NoSQL', level: 'Production' },
    { name: 'Firebase', tag: 'Realtime & Edge Sync', level: 'Mobile / Web' },
  ],
  Cloud: [
    { name: 'AWS', tag: 'Amazon Web Services', level: 'Premier Cloud' },
    { name: 'Azure', tag: 'Microsoft Enterprise Cloud', level: 'Premier Cloud' },
    { name: 'Google Cloud', tag: 'GCP & Vertex AI', level: 'Premier Cloud' },
  ],
  AI: [
    { name: 'Python', tag: 'ML & Data Science', level: 'Core AI' },
    { name: 'TensorFlow', tag: 'Deep Learning Production', level: 'Neural Nets' },
    { name: 'PyTorch', tag: 'Research & Custom Models', level: 'Neural Nets' },
    { name: 'OpenAI', tag: 'LLM & Multimodal APIs', level: 'Generative AI' },
  ],
  DevOps: [
    { name: 'Docker', tag: 'Containerization', level: 'Standard' },
    { name: 'Kubernetes', tag: 'Cluster Orchestration', level: 'Scale' },
    { name: 'GitHub Actions', tag: 'Automated CI/CD', level: 'Workflows' },
    { name: 'Jenkins', tag: 'Enterprise Pipelines', level: 'Automation' },
  ],
};

const PORTFOLIO_PROJECTS = [
  {
    id: 'cognisense-ai',
    title: 'CogniSense Enterprise RAG & Decision Copilot',
    category: 'AI Solutions',
    industry: 'FinTech & Banking',
    badge: 'Demonstration Case Study',
    tagline: 'Autonomous multi-modal intelligence engine synthesizing 12M+ regulatory and financial filings in real time.',
    overview:
      'Designed as an enterprise demonstration architecture showing how global financial institutions can deploy private retrieval-augmented generation (RAG) with cryptographic source citations and zero data leakage.',
    challenge:
      'Analysts spent over 18 hours weekly cross-referencing disparate compliance PDFs, earnings transcripts, and internal risk policies.',
    solution:
      'Architected a hybrid vector-graph retrieval pipeline powered by Python, PyTorch, OpenAI enterprise endpoints, and PostgreSQL pgvector with a React real-time streaming workspace.',
    impactMetrics: [
      { label: 'Research Synthesis Speed', value: '8.4x Faster' },
      { label: 'Citation Traceability', value: '99.6%' },
      { label: 'Query Latency (P95)', value: '420 ms' },
    ],
    technologies: ['React', 'Python', 'PyTorch', 'OpenAI', 'PostgreSQL', 'AWS', 'Docker'],
    accent: '#00D4FF',
  },
  {
    id: 'nexus-erp-core',
    title: 'NexusCore Cloud ERP & Supply Orchestrator',
    category: 'Enterprise Software',
    industry: 'Manufacturing',
    badge: 'Demonstration Case Study',
    tagline: 'Unified multi-plant resource planning, digital twin telemetry, and predictive procurement platform.',
    overview:
      'A reference enterprise platform demonstrating legacy ERP modernization into an event-driven microservices architecture capable of coordinating 40+ global manufacturing facilities.',
    challenge:
      'Fragmented on-premise legacy databases caused 48-hour inventory blind spots and costly production line bottlenecks.',
    solution:
      'Engineered an event-sourced Java/Node.js core backed by Kubernetes and a responsive React command dashboard featuring live facility heatmaps and automated reorder triggers.',
    impactMetrics: [
      { label: 'Inventory Visibility', value: 'Real-Time' },
      { label: 'Downtime Reduction', value: '-34%' },
      { label: 'Throughput Gain', value: '+28%' },
    ],
    technologies: ['React', 'Node.js', 'Java', 'PostgreSQL', 'Kubernetes', 'AWS'],
    accent: '#635BFF',
  },
  {
    id: 'medisync-mobile',
    title: 'MediSync Clinical Care & Remote Telemetry App',
    category: 'Mobile Applications',
    industry: 'Healthcare',
    badge: 'Demonstration Case Study',
    tagline: 'HIPAA-aligned patient & clinician mobile ecosystem with wearable BLE sync and encrypted video triage.',
    overview:
      'A demonstration cross-platform mobile solution illustrating seamless patient vitals monitoring, offline-first clinical charting, and instant specialist tele-consultations.',
    challenge:
      'Patients with chronic conditions struggled with fragmented device apps while clinicians lacked unified longitudinal vitals trends.',
    solution:
      'Built a Flutter mobile suite with biometric authentication, Bluetooth Low Energy wearable ingestion, FHIR API integration, and real-time WebRTC consultation rooms.',
    impactMetrics: [
      { label: 'Patient Adherence', value: '91%' },
      { label: 'Triage Wait Time', value: '-52%' },
      { label: 'Offline Sync Reliability', value: '99.98%' },
    ],
    technologies: ['Flutter', 'Firebase', 'Node.js', 'PostgreSQL', 'Azure'],
    accent: '#9B8CFF',
  },
  {
    id: 'veloce-commerce',
    title: 'Veloce 3D Headless Luxury Commerce Flagship',
    category: 'E-commerce Platforms',
    industry: 'Retail & E-commerce',
    badge: 'Demonstration Case Study',
    tagline: 'Composable storefront featuring real-time WebGL product customization and sub-second edge checkout.',
    overview:
      'A high-conversion digital commerce blueprint combining interactive 3D materials customization with edge-cached Next.js storefronts and instant global payment orchestration.',
    challenge:
      'Static product photography failed to convey bespoke material finishes, resulting in high return rates and mobile drop-offs.',
    solution:
      'Created a Next.js + Three.js interactive configurator paired with headless commerce APIs, dynamic regional pricing, and one-tap biometric checkout.',
    impactMetrics: [
      { label: 'Interactive Conversion', value: '+41%' },
      { label: 'Lighthouse Performance', value: '99 / 100' },
      { label: 'Return Rate Drop', value: '-26%' },
    ],
    technologies: ['Next.js', 'React', 'Tailwind CSS', 'Node.js', 'MongoDB', 'Google Cloud'],
    accent: '#00D4FF',
  },
  {
    id: 'aether-cloud-portal',
    title: 'AetherControl Multi-Cloud FinOps & Design System',
    category: 'UI/UX Design',
    industry: 'Startups & Enterprises',
    badge: 'Demonstration Case Study',
    tagline: 'Tokenized multi-brand design system and unified cloud observability control plane.',
    overview:
      'A comprehensive UI/UX and frontend architecture showcase demonstrating how complex multi-cloud telemetry can be distilled into an intuitive, zero-clutter dark command center.',
    challenge:
      'DevOps engineers toggled across seven disconnected monitoring tools during high-severity incidents, slowing root-cause resolution.',
    solution:
      'Crafted a 140-component Figma-to-React tokenized design system with keyboard-first command palettes, topology graphs, and real-time anomaly alerts.',
    impactMetrics: [
      { label: 'Mean Time to Detect', value: '-61%' },
      { label: 'UI Component Reuse', value: '94%' },
      { label: 'Onboarding Time', value: '< 15 Mins' },
    ],
    technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'AWS', 'Docker'],
    accent: '#635BFF',
  },
  {
    id: 'finpulse-treasury',
    title: 'FinPulse Real-Time Liquidity & Risk Web Platform',
    category: 'Web Applications',
    industry: 'Banking',
    badge: 'Demonstration Case Study',
    tagline: 'Institutional cash-flow forecasting, FX hedging simulations, and automated treasury execution.',
    overview:
      'A demonstration institutional web application built to visualize multi-currency liquidity pools, stress-test FX exposure, and execute automated treasury sweeps.',
    challenge:
      'Corporate treasurers relied on manual spreadsheet consolidations across 25 regional banking partners, delaying hedging decisions.',
    solution:
      'Engineered a high-throughput web application with WebSocket streaming ledgers, Monte Carlo risk simulations, and hardware-key multi-sig approvals.',
    impactMetrics: [
      { label: 'FX Yield Optimization', value: '+19 bps' },
      { label: 'Reconciliation Time', value: 'Automated' },
      { label: 'Audit Readiness', value: '100%' },
    ],
    technologies: ['React', 'Python', '.NET', 'PostgreSQL', 'Azure', 'Kubernetes'],
    accent: '#9B8CFF',
  },
];

const WHY_CHOOSE_US = [
  { title: 'Experienced Development Team', desc: 'Principal architects, AI researchers, and senior full-stack engineers with global delivery pedigree.', icon: Users },
  { title: 'Modern Technology Stack', desc: 'Future-proof frameworks across React, Three.js, cloud-native microservices, and applied AI.', icon: Cpu },
  { title: 'Customized Solutions', desc: 'Bespoke software engineered around your exact domain workflows—never rigid cookie-cutter templates.', icon: Sliders },
  { title: 'Transparent Communication', desc: 'Dedicated Slack/Teams channels, live staging environments, and weekly sprint demos.', icon: Radio },
  { title: 'Agile Development', desc: 'Iterative two-week delivery cycles enabling rapid feedback, pivoting, and continuous value.', icon: RefreshCw },
  { title: 'Scalable Architecture', desc: 'Cloud-native foundations engineered to scale effortlessly from thousand to millions of concurrent users.', icon: Layers },
  { title: 'Quality Assurance', desc: 'Automated end-to-end testing, performance profiling, and zero-trust security verification.', icon: ShieldCheck },
  { title: 'On-Time Delivery', desc: 'Predictable milestone governance backed by disciplined engineering telemetry and clear SLAs.', icon: Clock },
  { title: 'Ongoing Technical Support', desc: 'Long-term lifecycle partnership with 24/7 monitoring, proactive upgrades, and feature evolution.', icon: Award },
];

const SAMPLE_TESTIMONIALS = [
  {
    id: 1,
    badge: 'Sample Client Feedback',
    quote:
      'Aetheris Dynamics re-engineered our entire digital client portal and AI analytics core ahead of schedule. Their architectural rigor and visual polish elevated our brand overnight.',
    author: 'Elena Vance',
    role: 'Chief Technology Officer',
    company: 'Vanguardia Financial Group (Illustrative)',
    initials: 'EV',
    rating: 5,
  },
  {
    id: 2,
    badge: 'Sample Client Feedback',
    quote:
      'From initial discovery workshops to zero-downtime cloud migration, their engineers operated as a true extension of our leadership team. System latency dropped by over 60%.',
    author: 'Marcus Thorne',
    role: 'VP of Digital Product',
    company: 'Stratos Logistics Global (Illustrative)',
    initials: 'MT',
    rating: 5,
  },
  {
    id: 3,
    badge: 'Sample Client Feedback',
    quote:
      'Their UI/UX design system and cross-platform mobile architecture allowed us to launch across iOS and Android simultaneously with stellar user adoption.',
    author: 'Dr. Priya Nair',
    role: 'Head of Digital Health',
    company: 'MedAxis Diagnostics (Illustrative)',
    initials: 'PN',
    rating: 5,
  },
];

const FAQ_DATA = [
  {
    q: 'What services does your company provide?',
    a: 'We deliver end-to-end digital engineering across nine core practices: Custom Software Development, Web Development, Mobile App Development, AI & Machine Learning, UI/UX & Product Design, Cloud & DevOps, Cybersecurity, Digital Transformation, and Emerging Technologies (IoT, Blockchain, AR/VR, Big Data).',
  },
  {
    q: 'Do you develop custom software?',
    a: 'Yes. Custom software engineering is our core specialty. We design and build tailored SaaS platforms, enterprise ERP/CRM systems, workflow automation suites, and bespoke API ecosystems aligned with your exact business logic.',
  },
  {
    q: 'Do you develop Android and iOS applications?',
    a: 'Absolutely. We build both native iOS (Swift) and Android (Kotlin) applications as well as high-performance cross-platform mobile apps using Flutter and React Native.',
  },
  {
    q: 'Can you build enterprise applications?',
    a: 'Yes. We specialize in multi-tenant, high-availability enterprise platforms featuring role-based access control, SSO/SAML integration, audit logging, legacy system connectors, and cloud-native horizontal scaling.',
  },
  {
    q: 'Do you provide AI development services?',
    a: 'Yes. Our AI & Machine Learning practice builds custom Generative AI applications, enterprise RAG knowledge assistants, predictive analytics models, NLP pipelines, and computer vision solutions deployed securely in your cloud environment.',
  },
  {
    q: 'What technologies do you work with?',
    a: 'Our stack spans React, Next.js, Angular, Vue.js, TypeScript, Node.js, Python, Java, .NET, Laravel, Flutter, React Native, Swift, Kotlin, PostgreSQL, MongoDB, MySQL, Firebase, AWS, Azure, Google Cloud, TensorFlow, PyTorch, OpenAI, Docker, and Kubernetes.',
  },
  {
    q: 'Do you provide maintenance and support?',
    a: 'Yes. Every engagement includes structured post-launch warranty and optional 24/7 SLA managed support covering uptime monitoring, cloud cost optimization, security patching, OS updates, and continuous feature enhancements.',
  },
  {
    q: 'How long does a typical project take?',
    a: 'Timelines depend on scope and complexity. Interactive prototypes and MVPs typically launch in 6–12 weeks, while full-scale enterprise platforms or multi-platform ecosystems range from 3 to 9 months with iterative bi-weekly releases.',
  },
  {
    q: 'Do you work with startups?',
    a: 'Yes. We partner with funded startups and venture studios to validate product concepts, build investor-ready prototypes, launch scalable MVPs, and scale engineering velocity post-funding.',
  },
  {
    q: 'How can I request a project quotation?',
    a: 'Click any "Get a Free Consultation" or "Let\'s Discuss Your Project" button on our site to share your goals, service needs, and target timeline. Our solution architects respond within one business day with a tailored discovery plan and estimate.',
  },
];

const CAREERS_DATA = [
  {
    id: 'sr-frontend-3d',
    title: 'Senior Creative Frontend Engineer (React & Three.js)',
    category: 'Engineering',
    location: 'Remote / Hybrid (Global)',
    type: 'Full-Time',
    experience: '5+ Years',
    summary: 'Lead the architecture of high-craft interactive web flagships, WebGL/Three.js scenes, and ultra-responsive React design systems.',
    responsibilities: [
      'Architect 60fps interactive 3D scenes using Three.js, React Three Fiber, and custom GLSL shaders.',
      'Build accessible, reusable UI component libraries in React, TypeScript, and Tailwind CSS.',
      'Partner closely with product designers to translate motion prototypes into fluid production code.',
    ],
    requirements: [
      'Deep mastery of React, TypeScript, modern CSS, and browser rendering optimization.',
      'Hands-on portfolio showcasing Three.js / WebGL, GSAP, or Framer Motion experiences.',
      'Strong understanding of Core Web Vitals, accessibility, and progressive enhancement.',
    ],
  },
  {
    id: 'ai-solutions-architect',
    title: 'Principal AI & Generative Systems Engineer',
    category: 'AI & Data',
    location: 'Remote / San Francisco / London',
    type: 'Full-Time',
    experience: '6+ Years',
    summary: 'Design production enterprise RAG pipelines, multi-agent orchestration workflows, and fine-tuned domain models.',
    responsibilities: [
      'Architect secure retrieval-augmented generation and evaluation pipelines for enterprise clients.',
      'Optimize inference latency, vector indexing strategies, and guardrail compliance.',
      'Mentor cross-functional squads on applied machine learning best practices.',
    ],
    requirements: [
      'Strong proficiency in Python, PyTorch/TensorFlow, vector databases, and LLM orchestration.',
      'Experience deploying containerized ML workloads on AWS, GCP, or Azure.',
      'Excellent client-facing technical communication skills.',
    ],
  },
  {
    id: 'lead-product-designer',
    title: 'Lead Digital Product & Design Systems Designer',
    category: 'Design',
    location: 'Remote / New York / Berlin',
    type: 'Full-Time',
    experience: '5+ Years',
    summary: 'Shape futuristic enterprise interfaces, multi-brand Figma token systems, and spatial user journeys.',
    responsibilities: [
      'Own end-to-end UX research, wireframing, interactive prototyping, and visual direction.',
      'Maintain multi-platform design systems bridged directly to frontend token pipelines.',
      'Conduct usability sessions and translate insights into measurable UX improvements.',
    ],
    requirements: [
      'Exceptional portfolio demonstrating complex SaaS, data visualization, or consumer flagship apps.',
      'Mastery of Figma variables, auto-layout, prototyping, and motion principles.',
      'Collaborative mindset working side-by-side with frontend engineers.',
    ],
  },
  {
    id: 'cloud-devops-lead',
    title: 'Staff Cloud & DevSecOps Architect',
    category: 'Cloud & Security',
    location: 'Remote / Toronto / Singapore',
    type: 'Full-Time',
    experience: '6+ Years',
    summary: 'Engineer resilient multi-cloud Kubernetes platforms, zero-trust security perimeters, and GitOps pipelines.',
    responsibilities: [
      'Design Infrastructure-as-Code templates across AWS, Azure, and Google Cloud.',
      'Implement automated CI/CD security scanning, observability, and disaster recovery.',
      'Guide enterprise clients through SOC 2 and ISO 27001 technical readiness.',
    ],
    requirements: [
      'Deep expertise in Kubernetes, Docker, Terraform, GitHub Actions, and cloud networking.',
      'Strong background in zero-trust IAM, secrets management, and FinOps optimization.',
      'Relevant AWS/Azure/GCP professional certifications are a plus.',
    ],
  },
];

const BLOG_POSTS = [
  {
    id: 'architecting-enterprise-rag-2026',
    title: 'Architecting Zero-Hallucination Enterprise RAG Systems at Scale',
    category: 'Artificial Intelligence',
    date: 'November 18, 2026',
    readTime: '7 min read',
    author: 'Dr. Aris Thorne, Head of AI Architecture',
    excerpt:
      'How hybrid semantic-lexical search, knowledge graphs, and deterministic citation verification transform raw LLMs into trustworthy enterprise decision engines.',
    content: [
      'Enterprise adoption of Generative AI has rapidly shifted from experimental chat interfaces to mission-critical operational copilots. Yet the primary barrier to production deployment remains trust: executives cannot act on unverified synthesis.',
      'At Aetheris Dynamics, our reference RAG architecture combines dense vector embeddings with sparse BM25 keyword retrieval and structured knowledge graph traversal. By re-ranking retrieved chunks through cross-encoder models before synthesis, context precision improves dramatically.',
      'Equally critical is post-generation verification. Every claim generated by the model is mapped back to cryptographically indexed source passages, allowing end users to inspect exact provenance in a single click while enforcing document-level access permissions.',
    ],
  },
  {
    id: 'webgl-spatial-interfaces-modern-web',
    title: 'Spatial Web & Interactive 3D: Elevating B2B Digital Flagships',
    category: 'Web Development',
    date: 'November 04, 2026',
    readTime: '5 min read',
    author: 'Elena Rostova, Principal Creative Technologist',
    excerpt:
      'Balancing 60fps Three.js visual storytelling with strict Core Web Vitals, mobile battery budgets, and inclusive reduced-motion accessibility.',
    content: [
      'Modern enterprise buyers judge technical credibility within seconds of landing on a digital flagship. Purposeful 3D visualization communicates architectural sophistication far more effectively than static stock photography.',
      'However, unoptimized WebGL scenes can degrade mobile performance. Our engineering playbook enforces instanced geometry rendering, adaptive pixel ratios, automatic frame throttling when off-screen, and seamless static fallbacks when prefers-reduced-motion is active.',
      'When paired with clean typographic hierarchy and glassmorphic UI layers, interactive 3D turns complex cloud and AI infrastructures into intuitive, memorable visual stories.',
    ],
  },
  {
    id: 'zero-trust-cloud-native-blueprints',
    title: 'Zero-Trust Microservices: Hardening Multi-Cloud Workloads',
    category: 'Cybersecurity',
    date: 'October 21, 2026',
    readTime: '6 min read',
    author: 'Marcus Vance, Director of Cloud Security',
    excerpt:
      'Moving beyond perimeter firewalls to identity-aware service meshes, mutual TLS, and automated DevSecOps policy gates.',
    content: [
      'In distributed multi-cloud environments, the traditional network perimeter no longer exists. Every microservice, API gateway, and CI/CD runner must verify identity and authorization on every single request.',
      'Implementing mutual TLS (mTLS) across Kubernetes clusters ensures encrypted east-west traffic and cryptographic workload identity. Combined with short-lived OIDC tokens and automated container image signing, lateral movement risks are neutralized.',
      'Security becomes an accelerator rather than a bottleneck when automated policy checks run directly inside pull requests.',
    ],
  },
  {
    id: 'composable-saas-architecture-patterns',
    title: 'Composable SaaS Architecture: Designing for 10x Multi-Tenant Scale',
    category: 'Software Development',
    date: 'October 09, 2026',
    readTime: '8 min read',
    author: 'Liam Chen, VP of Software Engineering',
    excerpt:
      'Key architectural decisions around tenant data isolation, event-driven extensibility, and API-first product design.',
    content: [
      'Scaling a B2B SaaS platform from early adopters to global Fortune 500 enterprises requires foundational decisions around tenant isolation and extensibility.',
      'We advocate a hybrid isolation model: pooled compute with strict row-level security for standard tiers, paired with dedicated database schemas and customer-managed encryption keys for regulated enterprise tenants.',
      'Exposing webhooks and versioned GraphQL/REST APIs from day one empowers enterprise customers to weave your product directly into their internal ecosystems.',
    ],
  },
  {
    id: 'cross-platform-mobile-2026',
    title: 'Flutter vs. React Native in 2026: Choosing the Right Mobile Core',
    category: 'Mobile Applications',
    date: 'September 26, 2026',
    readTime: '6 min read',
    author: 'Sofia Alvarez, Mobile Practice Lead',
    excerpt:
      'An objective architectural comparison covering rendering engines, native module ecosystems, team velocity, and long-term maintainability.',
    content: [
      'Cross-platform mobile frameworks have matured to deliver near-native frame rates and seamless hardware access across iOS and Android from unified codebases.',
      'React Native excels when organizations already possess deep TypeScript and React web expertise, enabling shared business logic and rapid web-to-mobile synergy. Flutter shines when bespoke, brand-exact custom canvas rendering and uniform pixel behavior across devices are paramount.',
      'At Aetheris Dynamics, we evaluate your existing team topology, hardware integration roadmap, and UI motion requirements before recommending the optimal mobile stack.',
    ],
  },
  {
    id: 'finops-kubernetes-cost-engineering',
    title: 'Cloud FinOps: Cutting Kubernetes & AI Inference Spend by 35%',
    category: 'Cloud Computing',
    date: 'September 12, 2026',
    readTime: '5 min read',
    author: 'David K. Park, Principal Cloud Architect',
    excerpt:
      'Practical telemetry strategies for rightsizing autoscaling nodes, leveraging spot compute, and caching semantic LLM queries.',
    content: [
      'Rapid cloud and AI adoption frequently leads to silent infrastructure sprawl—over-provisioned GPU nodes, idle staging clusters, and redundant LLM token calls.',
      'By instrumenting real-time unit economics telemetry alongside Kubernetes vertical/horizontal pod autoscalers and semantic response caching, enterprises routinely reclaim 30% to 40% of monthly cloud spend without sacrificing latency.',
      'Sustainable cloud architecture treats cost efficiency as a first-class engineering metric alongside reliability and speed.',
    ],
  },
];

// ============================================================================
// 3. SHARED PRESENTATION AND WORLD DATA
// ============================================================================

const PROCESS_NODES = DEVELOPMENT_PROCESS.map((stage, index) => ({
  label: ['Discover', 'Strategize', 'Design', 'Develop', 'Test', 'Launch', 'Support'][index],
  category: stage.subtitle,
  description: stage.description,
  color: index % 2 ? '#9d81ff' : '#4fdbff',
}));

const TECHNOLOGY_NODES = [
  ['React', 'Frontend', 'A component library for interactive user interfaces.'],
  ['Next.js', 'Frontend', 'A React framework for routing, rendering, and full-stack applications.'],
  ['JavaScript', 'Frontend', 'The programming language used to build interactive web experiences.'],
  ['Python', 'Backend & AI', 'A language for APIs, automation, data engineering, and model development.'],
  ['Node.js', 'Backend', 'A JavaScript runtime for server applications and real-time services.'],
  ['Flutter', 'Mobile', 'A toolkit for building interfaces for multiple platforms from a single codebase.'],
  ['React Native', 'Mobile', 'A React framework for native mobile interfaces.'],
  ['AWS', 'Cloud', 'Cloud services for compute, storage, and managed infrastructure.'],
  ['Azure', 'Cloud', 'Microsoft’s cloud platform for applications, data, and infrastructure.'],
  ['Docker', 'DevOps', 'Container tooling for packaging applications with their dependencies.'],
  ['Kubernetes', 'DevOps', 'Orchestration for deploying, scaling, and managing containers.'],
  ['AI', 'Applied Intelligence', 'Systems that assist with tasks such as retrieval, generation, and decision support.'],
  ['Machine Learning', 'Applied Intelligence', 'Models that learn from data to classify, predict, or recommend.'],
].map(([label, category, description]) => ({
  label, category, description,
  color: ({ Frontend: '#43ccff', Mobile: '#997dff', Cloud: '#79a4ff', DevOps: '#55e2e0', 'Applied Intelligence': '#b989ff' })[category] ?? '#9cbbff',
}));

const PROJECT_VISUALS = {
  'cognisense-ai': 'neural',
  'nexus-erp-core': 'processor',
  'medisync-mobile': 'mobile',
  'veloce-commerce': 'browser',
  'aether-cloud-portal': 'cloud',
  'finpulse-treasury': 'design',
};
const getProjectVisual = (project) => PROJECT_VISUALS[project.id];

function BrandLogo({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-3 text-left group focus:outline-none"
      aria-label="Aetheris Dynamics Home"
    >
      <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-[#635BFF] to-[#00D4FF] p-[1.5px] shadow-[0_0_24px_rgba(99,91,255,0.45)] group-hover:shadow-[0_0_32px_rgba(0,212,255,0.65)] transition-shadow">
        <div className="w-full h-full rounded-[10px] bg-[#080B16] flex items-center justify-center">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" stroke="#00D4FF" strokeWidth="1.8" />
            <polygon points="12,6 17.5,9.2 17.5,14.8 12,18 6.5,14.8 6.5,9.2" stroke="#635BFF" strokeWidth="1.6" />
            <circle cx="12" cy="12" r="2.2" fill="#FFFFFF" />
          </svg>
        </div>
      </div>
      <div>
        <span className="block text-sm sm:text-base font-bold tracking-tight text-white leading-none">
          AETHERIS
        </span>
        <span className="block text-[9px] font-semibold tracking-[0.24em] text-[#00D4FF] uppercase mt-1">
          DYNAMICS
        </span>
      </div>
    </button>
  );
}

function TiltCard({ children, className = '', onClick }) {
  const cardRef = useRef(null);
  const { reducedMotion } = useApp();

  const handleMouseMove = (e) => {
    if (reducedMotion || !cardRef.current || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -6.5;
    const rotateY = ((x - centerX) / centerX) * 6.5;
    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
  };

  return (
    <div
      ref={cardRef}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onClick();
        }
      } : undefined}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transition: 'transform 200ms cubic-bezier(0.22, 1, 0.36, 1), border-color 220ms ease, box-shadow 220ms ease', transformStyle: 'preserve-3d' }}
      className={`rounded-2xl bg-[#151D32]/85 backdrop-blur-xl border border-white/10 hover:border-[#635BFF]/60 hover:shadow-[0_14px_42px_rgba(99,91,255,0.2)] ${
        onClick ? 'cursor-pointer' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}

function MagneticButton({ children, className = '', onClick, type = 'button', ariaLabel }) {
  const btnRef = useRef(null);
  const { reducedMotion } = useApp();

  const handleMouseMove = (e) => {
    if (reducedMotion || !btnRef.current || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const rect = btnRef.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.24;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.24;
    btnRef.current.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
  };

  const handleMouseLeave = () => {
    if (!btnRef.current) return;
    btnRef.current.style.transform = 'translate3d(0px, 0px, 0)';
  };

  return (
    <button
      ref={btnRef}
      type={type}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label={ariaLabel}
      style={{ transition: 'transform 180ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 220ms ease' }}
      className={className}
    >
      {children}
    </button>
  );
}

function AnimatedCounter({ target, suffix = '', label, sublabel }) {
  const { reducedMotion } = useApp();
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started || reducedMotion) return;
    let frame;
    let startTimestamp = null;
    const duration = 1400;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) {
        frame = requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [started, target, reducedMotion]);

  return (
    <div
      ref={ref}
      className="world-stat p-6 rounded-2xl text-center"
    >
      <div className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-white via-[#00D4FF] to-[#9B8CFF] bg-clip-text text-transparent">
        {reducedMotion ? target : count}
        {suffix}
      </div>
      <div className="text-sm font-semibold text-white mt-2">{label}</div>
      {sublabel && <div className="text-[11px] text-[#A6B0C3] mt-1">{sublabel}</div>}
    </div>
  );
}

function SectionHeader({ eyebrow, title, subtitle, align = 'center', as: Heading = 'h2' }) {
  return (
    <div className={`max-w-3xl ${align === 'center' ? 'mx-auto text-center' : 'text-left'} mb-14`}>
      {eyebrow && (
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#635BFF]/15 border border-[#635BFF]/40 text-xs font-semibold tracking-wider uppercase text-[#00D4FF] mb-4">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{eyebrow}</span>
        </div>
      )}
      <Heading className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
        {title}
      </Heading>
      {subtitle && (
        <p className="mt-4 text-base sm:text-lg text-[#A6B0C3] leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}

// ============================================================================
// 5. HEADER, MEGA MENU, GLOBAL SEARCH & FOOTER
// ============================================================================

function Navbar() {
  const { route, navigate, openSearch, reducedMotion, setReducedMotion } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null); // 'services' | 'industries' | null
  const [pinnedDropdown, setPinnedDropdown] = useState(null);
  const [preview, setPreview] = useState(SERVICES_DATA[0]);
  const menuButton = useRef(null);

  useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
    setPinnedDropdown(null);
  }, [route.page, route.param]);

  useEffect(() => {
    if (!mobileOpen) return;
    document.body.classList.add('nav-open');
    return () => document.body.classList.remove('nav-open');
  }, [mobileOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (page, param = null) => {
    setActiveDropdown(null);
    setPinnedDropdown(null);
    setMobileOpen(false);
    navigate(page, param);
  };

  const toggleDropdown = (dropdown) => {
    const nextDropdown = pinnedDropdown === dropdown ? null : dropdown;
    setPinnedDropdown(nextDropdown);
    setActiveDropdown(nextDropdown);
  };

  return (
    <header
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          setActiveDropdown(null);
          setPinnedDropdown(null);
          if (mobileOpen) {
            setMobileOpen(false);
            menuButton.current?.focus();
          }
        }
      }}
      onMouseLeave={() => {
        setActiveDropdown(null);
        setPinnedDropdown(null);
      }}
      className={`world-nav fixed z-50 ${
        scrolled || mobileOpen || activeDropdown
          ? 'bg-[#080B16]/92 backdrop-blur-xl border-b border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.45)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="world-nav-bar h-16 flex items-center justify-between gap-3">
        <BrandLogo onClick={() => handleNav('home')} />

        {/* Desktop Navigation */}
        <nav className="hidden xl:flex items-center gap-0.5" aria-label="Primary Navigation">
          <button
            onClick={() => handleNav('home')}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              route.page === 'home' ? 'text-white bg-white/10' : 'text-[#A6B0C3] hover:text-white hover:bg-white/5'
            }`}
          >
            Home
          </button>

          {/* Services Mega Menu Trigger */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown('services')}
          >
            <button
              onClick={() => toggleDropdown('services')}
              aria-expanded={activeDropdown === 'services'}
              aria-haspopup="true"
              className={`px-2.5 py-1.5 rounded-lg text-xs font-medium inline-flex items-center gap-1 transition-colors ${
                ['services', 'service-detail', 'service-demo'].includes(route.page)
                  ? 'text-white bg-white/10'
                  : 'text-[#A6B0C3] hover:text-white hover:bg-white/5'
              }`}
            >
              <span>Services</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeDropdown === 'services' ? 'rotate-180 text-[#00D4FF]' : ''}`} />
            </button>
          </div>

          {/* Industries Dropdown Trigger */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown('industries')}
          >
            <button
              onClick={() => toggleDropdown('industries')}
              aria-expanded={activeDropdown === 'industries'}
              aria-haspopup="true"
              className={`px-2.5 py-1.5 rounded-lg text-xs font-medium inline-flex items-center gap-1 transition-colors ${
                route.page === 'industries'
                  ? 'text-white bg-white/10'
                  : 'text-[#A6B0C3] hover:text-white hover:bg-white/5'
              }`}
            >
              <span>Industries</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeDropdown === 'industries' ? 'rotate-180 text-[#00D4FF]' : ''}`} />
            </button>
          </div>

          <button
            onClick={() => handleNav('portfolio')}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              route.page === 'portfolio' || route.page === 'case-study'
                ? 'text-white bg-white/10'
                : 'text-[#A6B0C3] hover:text-white hover:bg-white/5'
            }`}
          >
            Our Work
          </button>

          <div
            className="relative"
            onMouseLeave={() => {
              if (pinnedDropdown !== 'more' && activeDropdown === 'more') setActiveDropdown(null);
            }}
          >
            <button
              onClick={() => toggleDropdown('more')}
              aria-expanded={activeDropdown === 'more'}
              aria-haspopup="true"
              className={`px-2.5 py-1.5 rounded-lg text-xs font-medium inline-flex items-center gap-1 transition-colors ${
                ['about', 'process', 'technologies', 'careers', 'blog', 'blog-detail'].includes(route.page)
                  ? 'text-white bg-white/10'
                  : 'text-[#A6B0C3] hover:text-white hover:bg-white/5'
              }`}
            >
              More
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeDropdown === 'more' ? 'rotate-180 text-[#00D4FF]' : ''}`} />
            </button>
            {activeDropdown === 'more' && (
              <div className="absolute right-0 top-full z-50 w-48 rounded-xl border border-white/10 bg-[#151D32] p-2 shadow-2xl">
                {[
                  ['about', 'About Us'],
                  ['process', 'Solutions'],
                  ['technologies', 'Technologies'],
                  ['careers', 'Careers'],
                  ['blog', 'Insights'],
                ].map(([page, label]) => (
                  <button
                    key={page}
                    onClick={() => handleNav(page)}
                    className="block w-full rounded-lg px-3 py-2 text-left text-xs font-medium text-white transition-colors hover:bg-white/10 hover:text-[#00D4FF]"
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* Right Controls */}
        <div className="hidden sm:flex items-center gap-2">
          <button
            onClick={openSearch}
            className="p-2 rounded-xl bg-[#151D32]/90 border border-white/10 text-[#A6B0C3] hover:text-white hover:border-[#00D4FF]/50 transition-colors"
            title="Search Services, Technologies & Insights"
            aria-label="Global Search"
          >
            <Search className="w-4 h-4" />
          </button>

          <button
            onClick={() => setReducedMotion(!reducedMotion)}
            className={`px-2 py-1.5 rounded-xl border text-[11px] font-medium transition-colors ${
              reducedMotion
                ? 'bg-[#635BFF]/20 border-[#635BFF] text-white'
                : 'bg-[#151D32]/90 border-white/10 text-[#A6B0C3] hover:text-white'
            }`}
            title="Toggle 3D & Motion Effects"
          >
            {reducedMotion ? '3D Off' : '3D On'}
          </button>

          <MagneticButton
            onClick={() => handleNav('contact')}
            className="px-3 py-2 rounded-xl bg-gradient-to-r from-[#635BFF] to-[#00D4FF] text-white text-xs font-semibold shadow-[0_0_24px_rgba(99,91,255,0.4)] hover:shadow-[0_0_32px_rgba(0,212,255,0.6)] inline-flex items-center gap-1.5"
          >
            <span>Contact</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </MagneticButton>
        </div>

        {/* Mobile Hamburger */}
        <div className="flex xl:hidden items-center gap-2">
          <button
            onClick={openSearch}
            className="p-2.5 rounded-xl bg-[#151D32] border border-white/10 text-[#A6B0C3]"
            aria-label="Search"
          >
            <Search className="w-5 h-5" />
          </button>
          <button
            ref={menuButton}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2.5 rounded-xl bg-[#151D32] border border-white/10 text-white"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* SERVICES MEGA MENU (Desktop) */}
      {activeDropdown === 'services' && (
        <div
          onMouseEnter={() => setActiveDropdown('services')}
          onMouseLeave={() => {
            if (pinnedDropdown !== 'services') setActiveDropdown(null);
          }}
          className="hidden xl:block border-t border-white/10 bg-[#080B16]/98 backdrop-blur-2xl shadow-2xl"
        >
          <div className="max-w-7xl mx-auto px-8 py-8">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#00D4FF]">
                  End-to-End Engineering & Advisory Capabilities
                </h3>
                <p className="text-xs text-[#A6B0C3] mt-0.5">
                  Select any practice area below to explore dedicated architectures, features, and deliverables.
                </p>
              </div>
              <button
                onClick={() => handleNav('services')}
                className="text-xs font-semibold text-white hover:text-[#00D4FF] inline-flex items-center gap-1"
              >
                <span>View All 9 Practices</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="mega-layout">
              <div className="mega-preview">
                <SceneView kind={serviceKinds[preview.slug]} color={preview.accent} reduced={reducedMotion} className="scene-launch" compact onActivate={() => handleNav('service-demo', preview.slug)} />
                <strong>{preview.title}</strong>
                <Link className="world-button world-button-secondary" to={`/services/${preview.slug}/demo`} onClick={() => { setActiveDropdown(null); setPinnedDropdown(null); }}>Launch Demo</Link>
              </div>
              <div className="grid grid-cols-3 gap-2">
              {SERVICES_DATA.map((srv) => {
                const Icon = srv.icon;
                return (
                  <button
                    key={srv.id}
                    onMouseEnter={() => setPreview(srv)}
                    onFocus={() => setPreview(srv)}
                    onClick={() => handleNav('service-detail', srv.slug)}
                    className="group p-3.5 rounded-xl bg-[#151D32]/60 hover:bg-[#151D32] border border-white/5 hover:border-[#635BFF]/50 text-left transition-all flex items-start gap-3.5"
                  >
                    <div className="w-10 h-10 rounded-lg bg-[#635BFF]/15 border border-[#635BFF]/30 flex items-center justify-center shrink-0 group-hover:border-[#00D4FF] transition-colors">
                      <Icon className="w-5 h-5 text-[#00D4FF]" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-white group-hover:text-[#00D4FF] transition-colors flex items-center gap-1.5">
                        <span>{srv.title}</span>
                      </div>
                      <p className="text-xs text-[#A6B0C3] line-clamp-1 mt-0.5">
                        {srv.subServices.slice(0, 3).join(' • ')}
                      </p>
                    </div>
                  </button>
                );
              })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* INDUSTRIES DROPDOWN (Desktop) */}
      {activeDropdown === 'industries' && (
        <div
          onMouseEnter={() => setActiveDropdown('industries')}
          onMouseLeave={() => {
            if (pinnedDropdown !== 'industries') setActiveDropdown(null);
          }}
          className="hidden xl:block border-t border-white/10 bg-[#080B16]/98 backdrop-blur-2xl shadow-2xl"
        >
          <div className="max-w-7xl mx-auto px-8 py-8">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#00D4FF]">
                  Domain-Specialized Industry Solutions
                </h3>
                <p className="text-xs text-[#A6B0C3] mt-0.5">
                  Tailored compliance, security, and digital transformation across 12 key sectors.
                </p>
              </div>
              <button
                onClick={() => handleNav('industries')}
                className="text-xs font-semibold text-white hover:text-[#00D4FF] inline-flex items-center gap-1"
              >
                <span>Explore All Industries</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="grid grid-cols-4 gap-3">
              {INDUSTRIES_DATA.map((ind) => {
                const Icon = ind.icon;
                return (
                  <button
                    key={ind.id}
                    onClick={() => handleNav('industries')}
                    className="p-3 rounded-xl bg-[#151D32]/50 hover:bg-[#151D32] border border-white/5 hover:border-[#00D4FF]/40 flex items-center gap-3 text-left transition-all group"
                  >
                    <Icon className="w-4 h-4 text-[#9B8CFF] group-hover:text-[#00D4FF] shrink-0" />
                    <span className="text-sm font-medium text-white group-hover:text-[#00D4FF]">
                      {ind.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* MOBILE & TABLET DRAWER */}
      {mobileOpen && (
        <div id="mobile-navigation" role="navigation" aria-label="Mobile navigation" className="mobile-world-menu xl:hidden border-t border-white/10 overflow-y-auto px-5 py-6 space-y-4">
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: 'Home', page: 'home' },
              { label: 'About Us', page: 'about' },
              { label: 'All Services', page: 'services' },
              { label: 'Industries', page: 'industries' },
              { label: 'Our Work', page: 'portfolio' },
              { label: 'Technologies', page: 'technologies' },
              { label: 'Our Process', page: 'process' },
              { label: 'Careers', page: 'careers' },
              { label: 'Blog & Insights', page: 'blog' },
              { label: 'Contact Us', page: 'contact' },
            ].map((item) => (
              <button
                key={item.page}
                onClick={() => handleNav(item.page)}
                className={`p-3 rounded-xl text-left text-sm font-medium border ${
                  route.page === item.page
                    ? 'bg-[#635BFF]/20 border-[#635BFF] text-white'
                    : 'bg-[#151D32]/70 border-white/5 text-[#A6B0C3]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="pt-3 border-t border-white/10">
            <div className="text-xs font-bold uppercase tracking-wider text-[#00D4FF] mb-2.5">
              Service Practices
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {SERVICES_DATA.map((s) => (
                <button
                  key={s.id}
                  onClick={() => handleNav('service-detail', s.slug)}
                  className="p-2.5 rounded-lg bg-[#10182B] border border-white/5 text-left text-xs font-medium text-white hover:border-[#00D4FF]/40 flex items-center justify-between"
                >
                  <span>{s.title}</span>
                  <ChevronRight className="w-3.5 h-3.5 text-[#00D4FF]" />
                </button>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-3">
            <button
              onClick={() => setReducedMotion(!reducedMotion)}
              className="px-3.5 py-2.5 rounded-xl bg-[#151D32] border border-white/10 text-xs font-medium text-white"
            >
              {reducedMotion ? 'Enable 3D Animations' : 'Reduced Motion Mode'}
            </button>
            <button
              onClick={() => handleNav('contact')}
              className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-[#635BFF] to-[#00D4FF] text-white text-sm font-semibold text-center"
            >
              Get a Free Consultation
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

function GlobalSearchModal() {
  const { searchOpen, closeSearch, navigate } = useApp();
  const [query, setQuery] = useState('');
  const dialog = useRef(null);

  useEffect(() => {
    if (!searchOpen) return;
    const previous = document.activeElement;
    const panel = dialog.current;
    panel.querySelector('input').focus();
    return () => {
      if (previous instanceof HTMLElement && previous.isConnected &&
          (panel.contains(document.activeElement) || document.activeElement === document.body)) {
        previous.focus({ preventScroll: true });
      }
    };
  }, [searchOpen]);

  if (!searchOpen) return null;

  const q = query.trim().toLowerCase();
  const matchedServices = SERVICES_DATA.filter(
    (s) =>
      s.title.toLowerCase().includes(q) ||
      s.subServices.some((sub) => sub.toLowerCase().includes(q))
  );
  const matchedProjects = PORTFOLIO_PROJECTS.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.industry.toLowerCase().includes(q) ||
      p.technologies.some((t) => t.toLowerCase().includes(q))
  );
  const matchedPosts = BLOG_POSTS.filter(
    (b) => b.title.toLowerCase().includes(q) || b.category.toLowerCase().includes(q)
  );

  const go = (page, param = null) => {
    closeSearch();
    setQuery('');
    navigate(page, param);
  };

  return (
    <div className="fixed inset-0 z-[60] bg-[#080B16]/85 backdrop-blur-xl flex items-start justify-center pt-24 px-4">
      <div ref={dialog} role="dialog" aria-modal="true" aria-label="Search Aetheris Dynamics"
        onKeyDown={(event) => {
          if (event.key === 'Escape') closeSearch();
          if (event.key !== 'Tab') return;
          const elements = [...dialog.current.querySelectorAll('input, button')];
          const first = elements[0];
          const last = elements.at(-1);
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
          }
        }}
        className="w-full max-w-2xl rounded-2xl bg-[#10182B] border border-[#635BFF]/40 shadow-[0_24px_80px_rgba(0,0,0,0.8)] overflow-hidden">
        <div className="p-4 border-b border-white/10 flex items-center gap-3">
          <Search className="w-5 h-5 text-[#00D4FF]" />
          <input
            type="text"
            aria-label="Search services, case studies, and articles"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search services, case studies, and articles"
            className="w-full bg-transparent text-white placeholder-[#A6B0C3] text-sm focus:outline-none"
          />
          <button
            onClick={closeSearch}
            aria-label="Close search"
            className="p-1.5 rounded-lg bg-white/5 text-[#A6B0C3] hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[62vh] overflow-y-auto p-4 space-y-5">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#00D4FF] mb-2">
              Services ({matchedServices.length})
            </div>
            <div className="space-y-1.5">
              {matchedServices.slice(0, 4).map((s) => (
                <button
                  key={s.id}
                  onClick={() => go('service-detail', s.slug)}
                  className="w-full p-2.5 rounded-xl bg-[#151D32]/70 hover:bg-[#151D32] text-left flex items-center justify-between"
                >
                  <div>
                    <div className="text-sm font-medium text-white">{s.title}</div>
                    <div className="text-xs text-[#A6B0C3]">{s.subServices.slice(0, 3).join(', ')}</div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#00D4FF]" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#9B8CFF] mb-2">
              Demonstration Case Studies ({matchedProjects.length})
            </div>
            <div className="space-y-1.5">
              {matchedProjects.slice(0, 3).map((p) => (
                <button
                  key={p.id}
                  onClick={() => go('case-study', p.id)}
                  className="w-full p-2.5 rounded-xl bg-[#151D32]/70 hover:bg-[#151D32] text-left flex items-center justify-between"
                >
                  <div>
                    <div className="text-sm font-medium text-white">{p.title}</div>
                    <div className="text-xs text-[#A6B0C3]">{p.industry} • {p.technologies.slice(0, 3).join(', ')}</div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#9B8CFF]" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#A6B0C3] mb-2">
              Insights & Articles ({matchedPosts.length})
            </div>
            <div className="space-y-1.5">
              {matchedPosts.slice(0, 2).map((b) => (
                <button
                  key={b.id}
                  onClick={() => go('blog-detail', b.id)}
                  className="w-full p-2.5 rounded-xl bg-[#151D32]/70 hover:bg-[#151D32] text-left flex items-center justify-between"
                >
                  <div className="text-sm font-medium text-white">{b.title}</div>
                  <ArrowRight className="w-4 h-4 text-[#A6B0C3]" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Footer() {
  const { navigate, showToast } = useApp();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      showToast('Please enter a valid corporate or personal email address.', 'error');
      return;
    }
    showToast('Subscribed to Aetheris Dynamics Technology Briefings.');
    setEmail('');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#080B16] border-t border-white/10 pt-20 pb-10 overflow-hidden">
      {/* Subtle Ambient Glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#635BFF]/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#00D4FF]/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          {/* Brand & Newsletter (4 cols) */}
          <div className="lg:col-span-4 space-y-5">
            <BrandLogo onClick={() => navigate('home')} />
            <p className="text-sm text-[#A6B0C3] leading-relaxed">
              Engineering digital experiences and intelligent enterprise platforms through custom software, applied AI, and resilient cloud architecture.
            </p>

            <form onSubmit={handleSubscribe} className="pt-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-white mb-2">
                Subscribe to Technology Insights
              </label>
              <div className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#151D32] border border-white/10 text-sm text-white placeholder-[#A6B0C3] focus:outline-none focus:border-[#00D4FF]"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#635BFF] to-[#00D4FF] text-white text-sm font-semibold hover:opacity-95 transition-opacity"
                >
                  Join
                </button>
              </div>
            </form>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-1">
              {['LinkedIn', 'GitHub', 'X / Twitter', 'YouTube'].map((net) => (
                <button
                  key={net}
                  onClick={() => showToast(`Opening Aetheris Dynamics ${net} profile preview.`)}
                  className="px-3 py-1.5 rounded-lg bg-[#151D32] border border-white/10 text-xs text-[#A6B0C3] hover:text-white hover:border-[#00D4FF]/50 transition-colors"
                >
                  {net}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Navigation (2 cols) */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Company</h4>
            <ul className="space-y-2.5 text-sm text-[#A6B0C3]">
              {[
                { label: 'About Us', page: 'about' },
                { label: 'Our Process', page: 'process' },
                { label: 'Our Work', page: 'portfolio' },
                { label: 'Technologies', page: 'technologies' },
                { label: 'Careers', page: 'careers' },
                { label: 'Insights & Blog', page: 'blog' },
                { label: 'Contact Us', page: 'contact' },
              ].map((link) => (
                <li key={link.page}>
                  <button
                    onClick={() => navigate(link.page)}
                    className="hover:text-[#00D4FF] transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Services</h4>
            <ul className="space-y-2.5 text-sm text-[#A6B0C3]">
              {SERVICES_DATA.map((srv) => (
                <li key={srv.id}>
                  <button
                    onClick={() => navigate('service-detail', srv.slug)}
                    className="hover:text-[#00D4FF] transition-colors text-left"
                  >
                    {srv.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries & Contact (3 cols) */}
          <div className="lg:col-span-3 space-y-5">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Key Industries</h4>
              <div className="flex flex-wrap gap-1.5">
                {INDUSTRIES_DATA.slice(0, 8).map((ind) => (
                  <button
                    key={ind.id}
                    onClick={() => navigate('industries')}
                    className="px-2.5 py-1 rounded-md bg-[#151D32] border border-white/5 text-xs text-[#A6B0C3] hover:text-white hover:border-[#635BFF]/50"
                  >
                    {ind.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-2 space-y-2 text-xs text-[#A6B0C3]">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#00D4FF]" />
                <span className="contact-email">hello@aetherisdynamics.example</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#00D4FF]" />
                <span>+1 (415) 890-4320</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#00D4FF] shrink-0 mt-0.5" />
                <span>548 Market Street, Suite 41200, San Francisco, CA</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A6B0C3]">
          <p>© {new Date().getFullYear()} Aetheris Dynamics Inc. All rights reserved. Illustrative corporate showcase.</p>
          <div className="flex flex-wrap items-center gap-5">
            <button onClick={() => navigate('privacy')} className="hover:text-white transition-colors">
              Privacy Policy
            </button>
            <button onClick={() => navigate('terms')} className="hover:text-white transition-colors">
              Terms & Conditions
            </button>
            <button onClick={() => navigate('404')} className="hover:text-[#00D4FF] transition-colors">
              404 Preview
            </button>
            <button
              onClick={scrollToTop}
              className="px-3 py-1.5 rounded-lg bg-[#151D32] border border-white/10 text-white hover:border-[#00D4FF] inline-flex items-center gap-1.5 transition-colors"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5 text-[#00D4FF]" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ============================================================================
// 6. REUSABLE PAGE SECTIONS (Testimonials Carousel, FAQ Accordion, CTA Banner)
// ============================================================================

function TestimonialsSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = SAMPLE_TESTIMONIALS[activeIdx];

  const prev = () => setActiveIdx((i) => (i === 0 ? SAMPLE_TESTIMONIALS.length - 1 : i - 1));
  const next = () => setActiveIdx((i) => (i === SAMPLE_TESTIMONIALS.length - 1 ? 0 : i + 1));

  return (
    <section className="py-24 bg-[#10182B]/60 border-y border-white/5">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Client Perspectives"
          title="Trusted by Forward-Thinking Leaders"
          subtitle="Illustrative feedback demonstrating the outcomes and partnership standards we bring to every engagement."
        />

        <div className="relative rounded-3xl bg-[#151D32]/90 border border-[#635BFF]/30 p-8 sm:p-12 shadow-[0_20px_60px_rgba(0,0,0,0.45)]">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <span className="px-3 py-1 rounded-full bg-[#00D4FF]/15 border border-[#00D4FF]/40 text-xs font-semibold text-[#00D4FF]">
              {current.badge}
            </span>
            <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
              {Array.from({ length: current.rating }).map((_, idx) => (
                <Star key={idx} className="w-4 h-4 fill-[#00D4FF] text-[#00D4FF]" />
              ))}
            </div>
          </div>

          <blockquote className="text-xl sm:text-2xl font-medium text-white leading-relaxed">
            "{current.quote}"
          </blockquote>

          <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#635BFF] to-[#00D4FF] flex items-center justify-center text-white font-bold text-sm">
                {current.initials}
              </div>
              <div>
                <div className="text-base font-bold text-white">{current.author}</div>
                <div className="text-xs text-[#A6B0C3]">
                  {current.role} • {current.company}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={prev}
                aria-label="Previous Testimonial"
                className="p-2.5 rounded-xl bg-[#080B16] border border-white/10 text-white hover:border-[#00D4FF] transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={next}
                aria-label="Next Testimonial"
                className="p-2.5 rounded-xl bg-[#080B16] border border-white/10 text-white hover:border-[#00D4FF] transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          subtitle="Clear answers regarding our engineering methodology, technology capabilities, and engagement models."
        />

        <div className="space-y-3">
          {FAQ_DATA.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl border transition-all ${
                  isOpen
                    ? 'bg-[#151D32] border-[#635BFF]/60 shadow-[0_10px_30px_rgba(99,91,255,0.14)]'
                    : 'bg-[#151D32]/50 border-white/10 hover:border-white/20'
                }`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4"
                  aria-expanded={isOpen}
                >
                  <span className="text-base font-semibold text-white">{item.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#00D4FF] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm text-[#A6B0C3] leading-relaxed border-t border-white/5 pt-3">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ConsultationCTABanner({ cinematic = false }) {
  const { navigate, reducedMotion } = useApp();
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#151D32] via-[#10182B] to-[#151D32] border border-[#635BFF]/40 p-8 sm:p-14">
          <div className="absolute -right-24 -top-24 w-80 h-80 rounded-full bg-[#635BFF]/20 blur-[90px] pointer-events-none" />
          <div className="absolute -left-24 -bottom-24 w-80 h-80 rounded-full bg-[#00D4FF]/20 blur-[90px] pointer-events-none" />

          {cinematic && <SceneView kind="portal" className="home-portal" reduced={reducedMotion} />}
          <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00D4FF]/15 text-[#00D4FF] text-xs font-semibold uppercase tracking-wider mb-4">
                <Rocket className="w-3.5 h-3.5" />
                <span>Start Your Transformation</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                {cinematic ? 'YOUR NEXT BIG IDEA STARTS HERE.' : 'Ready to Engineer Your Next Breakthrough Product?'}
              </h2>
              <p className="mt-3 text-base text-[#A6B0C3]">
                Schedule a complimentary architecture discovery session with our principal engineers and product strategists.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 shrink-0">
              <button
                onClick={() => navigate('contact')}
                className="px-6 py-4 rounded-xl bg-gradient-to-r from-[#635BFF] to-[#00D4FF] text-white font-semibold text-sm shadow-[0_0_30px_rgba(99,91,255,0.45)] hover:shadow-[0_0_40px_rgba(0,212,255,0.65)] transition-all inline-flex items-center gap-2"
              >
                <span>Get a Free Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => navigate('portfolio')}
                className="px-6 py-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-semibold text-sm transition-colors"
              >
                Explore Case Studies
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// 7. COMPLETE PAGE VIEWS
// ============================================================================

// --- PAGE 1: HOME PAGE ---
function HomePage() {
  const { navigate, reducedMotion } = useApp();
  const [activeTechTab, setActiveTechTab] = useState('Frontend');

  return (
    <div>
      <Hero services={SERVICES_DATA} reduced={reducedMotion} />

      {/* 6. ABOUT OUR COMPANY PREVIEW */}
      <section id="company-overview" className="py-24 bg-[#10182B]/55 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <SceneView kind="core" className="section-art" reduced={reducedMotion} />
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#635BFF]/15 border border-[#635BFF]/40 text-xs font-semibold uppercase tracking-wider text-[#00D4FF]">
                <Hexagon className="w-3.5 h-3.5" />
                <span>About Aetheris Dynamics</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
                Technology That Moves Businesses Forward.
              </h2>

              <p className="text-base text-[#A6B0C3] leading-relaxed">
                Aetheris Dynamics is a global software engineering and technology consulting partner. We unite product strategy, spatial UI/UX design, cloud-native architecture, and applied artificial intelligence to build resilient digital platforms for ambitious enterprises and high-growth innovators.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-[#151D32]/80 border border-white/10">
                  <div className="text-sm font-bold text-white mb-1">Our Mission</div>
                  <p className="text-xs text-[#A6B0C3] leading-relaxed">
                    Empower organizations with intelligent, human-centric software that unlocks sustainable competitive advantage.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#151D32]/80 border border-white/10">
                  <div className="text-sm font-bold text-white mb-1">Our Vision</div>
                  <p className="text-xs text-[#A6B0C3] leading-relaxed">
                    Define the gold standard of digital craftsmanship where precision engineering meets effortless user experience.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#151D32]/80 border border-white/10">
                  <div className="text-sm font-bold text-white mb-1">Our Approach</div>
                  <p className="text-xs text-[#A6B0C3] leading-relaxed">
                    Agile co-creation, transparent telemetry, and modular architecture built for long-term adaptability.
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => navigate('about')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#00D4FF] hover:text-white transition-colors"
                >
                  <span>Discover Our Culture & Engineering Standards</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Animated Illustrative Counters */}
          <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <AnimatedCounter target={320} suffix="+" label="Projects Delivered" sublabel="Illustrative Benchmark" />
            <AnimatedCounter target={140} suffix="+" label="Happy Clients" sublabel="Global Enterprises & Startups" />
            <AnimatedCounter target={12} suffix="+ Yrs" label="Industry Experience" sublabel="Domain Leadership" />
            <AnimatedCounter target={185} suffix="+" label="Technology Experts" sublabel="Architects, AI & UI Engineers" />
          </div>
        </div>
      </section>

      {/* 7. OUR SERVICES (ALL 9 PRACTICES) */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Our Services"
            title="Comprehensive Technology & Engineering Capabilities"
            subtitle="Explore our nine specialized practices—each equipped with dedicated architecture blueprints, key features, and full-stack delivery pods."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES_DATA.map((service) => {
              const Icon = service.icon;
              return (
                <TiltCard
                  key={service.id}
                  onClick={() => navigate('service-detail', service.slug)}
                  className="p-7 flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#635BFF]/25 to-[#00D4FF]/20 border border-[#635BFF]/40 flex items-center justify-center group-hover:border-[#00D4FF] transition-colors">
                        <Icon className="w-6 h-6 text-[#00D4FF]" />
                      </div>
                      <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-white/5 text-[#A6B0C3]">
                        Practice {service.code}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-white group-hover:text-[#00D4FF] transition-colors">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#A6B0C3] leading-relaxed">
                      {service.description}
                    </p>

                    <div className="mt-5 pt-4 border-t border-white/10">
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-[#9B8CFF] mb-2.5">
                        Key Capabilities
                      </div>
                      <ul className="space-y-1.5">
                        {service.subServices.slice(0, 4).map((sub) => (
                          <li key={sub} className="text-xs text-[#A6B0C3] flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#00D4FF]" />
                            <span>{sub}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs font-semibold text-white group-hover:text-[#00D4FF]">
                    <span>Explore {service.shortTitle}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </TiltCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. INDUSTRIES WE SERVE */}
      <section className="py-24 bg-[#10182B]/55 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Industries We Serve"
            title="Transforming Digital Infrastructure Across 12 Sectors"
            subtitle="Deep domain familiarity ensures regulatory alignment, accelerated discovery, and high-impact digital products."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {INDUSTRIES_DATA.map((ind) => {
              const Icon = ind.icon;
              return (
                <TiltCard
                  key={ind.id}
                  onClick={() => navigate('industries')}
                  className="p-6 group"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#635BFF]/15 border border-[#635BFF]/30 flex items-center justify-center mb-4 group-hover:bg-[#00D4FF]/15 group-hover:border-[#00D4FF]/50 transition-colors">
                    <Icon className="w-5 h-5 text-[#00D4FF]" />
                  </div>
                  <h3 className="text-base font-bold text-white group-hover:text-[#00D4FF] transition-colors">
                    {ind.name}
                  </h3>
                  <p className="mt-2 text-xs text-[#A6B0C3] leading-relaxed">
                    {ind.description}
                  </p>
                </TiltCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. OUR 7-STEP DEVELOPMENT PROCESS */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="How We Deliver"
            title="Our 7-Stage Precision Engineering Process"
            subtitle="From initial discovery to continuous post-launch optimization, every phase is governed by clear milestones and transparent telemetry."
          />

          <InteractiveNetwork kind="process" items={PROCESS_NODES} reduced={reducedMotion} />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-4">
            {DEVELOPMENT_PROCESS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="p-5 rounded-2xl bg-[#151D32]/85 border border-white/10 hover:border-[#00D4FF]/50 transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-extrabold px-2.5 py-1 rounded-lg bg-[#635BFF]/20 text-[#00D4FF]">
                        {item.step}
                      </span>
                      <Icon className="w-5 h-5 text-[#9B8CFF] group-hover:text-[#00D4FF] transition-colors" />
                    </div>
                    <h3 className="text-lg font-bold text-white">{item.title}</h3>
                    <div className="text-xs font-medium text-[#00D4FF] mt-1">{item.subtitle}</div>
                    <p className="mt-2.5 text-xs text-[#A6B0C3] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-white/5 text-[11px] text-[#A6B0C3]">
                    {item.deliverables[0]}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <button
              onClick={() => navigate('process')}
              className="px-6 py-3 rounded-xl bg-[#151D32] hover:bg-[#151D32]/80 border border-white/15 text-sm font-semibold text-white inline-flex items-center gap-2"
            >
              <span>Inspect Detailed Phase Deliverables</span>
              <ArrowRight className="w-4 h-4 text-[#00D4FF]" />
            </button>
          </div>
        </div>
      </section>

      {/* 10. TECHNOLOGIES ECOSYSTEM */}
      <section className="py-24 bg-[#10182B]/55 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Technology Ecosystem"
            title="Modern Frameworks, Cloud Platforms & AI Engines"
            subtitle="We select battle-tested, future-ready technologies tailored to your scalability, security, and maintainability goals."
          />

          <InteractiveNetwork kind="network" items={TECHNOLOGY_NODES} reduced={reducedMotion} />

          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {Object.keys(TECHNOLOGIES_DATA).map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTechTab(cat)}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  activeTechTab === cat
                    ? 'bg-gradient-to-r from-[#635BFF] to-[#00D4FF] text-white shadow-[0_0_20px_rgba(99,91,255,0.4)]'
                    : 'bg-[#151D32] border border-white/10 text-[#A6B0C3] hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Tech Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {TECHNOLOGIES_DATA[activeTechTab].map((tech) => (
              <div
                key={tech.name}
                className="p-5 rounded-2xl bg-[#151D32]/90 border border-white/10 hover:border-[#00D4FF]/60 transition-all flex items-center justify-between group"
              >
                <div>
                  <div className="text-base font-bold text-white group-hover:text-[#00D4FF] transition-colors">
                    {tech.name}
                  </div>
                  <div className="text-xs text-[#A6B0C3] mt-0.5">{tech.tag}</div>
                </div>
                <span className="px-2.5 py-1 rounded-md bg-[#635BFF]/15 text-[10px] font-semibold text-[#9B8CFF]">
                  {tech.level}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. PORTFOLIO / DEMONSTRATION CASE STUDIES */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#635BFF]/15 border border-[#635BFF]/40 text-xs font-semibold uppercase tracking-wider text-[#00D4FF] mb-4">
                <Layers className="w-3.5 h-3.5" />
                <span>Our Work</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
                Featured Demonstration Architectures
              </h2>
            </div>
            <button
              onClick={() => navigate('portfolio')}
              className="px-5 py-3 rounded-xl bg-[#151D32] border border-white/15 text-sm font-semibold text-white hover:border-[#00D4FF] inline-flex items-center gap-2 self-start"
            >
              <span>View All Case Studies</span>
              <ArrowRight className="w-4 h-4 text-[#00D4FF]" />
            </button>
          </div>

          <ProjectGallery projects={PORTFOLIO_PROJECTS.slice(0, 3)} getVisual={getProjectVisual} reduced={reducedMotion} />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {PORTFOLIO_PROJECTS.slice(0, 3).map((proj) => (
              <TiltCard
                key={proj.id}
                onClick={() => navigate('case-study', proj.id)}
                className="overflow-hidden flex flex-col justify-between group"
              >
                <div>
                  {/* Stylized 3D Geometric Header Visual */}
                  <div className="h-44 relative bg-gradient-to-br from-[#10182B] via-[#151D32] to-[#080B16] border-b border-white/10 p-6 flex flex-col justify-between overflow-hidden">
                    <div
                      className="absolute -right-10 -bottom-10 w-40 h-40 rounded-full blur-2xl opacity-35"
                      style={{ backgroundColor: proj.accent }}
                    />
                    <div className="flex items-center justify-between relative z-10">
                      <span className="px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-md text-[10px] font-semibold uppercase tracking-wider text-[#00D4FF]">
                        {proj.badge}
                      </span>
                      <span className="text-xs font-medium text-[#A6B0C3]">{proj.category}</span>
                    </div>
                    <div className="relative z-10">
                      <span className="text-xs font-semibold text-[#9B8CFF]">{proj.industry}</span>
                      <h3 className="text-lg font-bold text-white mt-0.5 line-clamp-2 group-hover:text-[#00D4FF] transition-colors">
                        {proj.title}
                      </h3>
                    </div>
                  </div>

                  <div className="p-6">
                    <p className="text-sm text-[#A6B0C3] leading-relaxed line-clamp-3">
                      {proj.overview}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {proj.technologies.slice(0, 4).map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 rounded-md bg-[#080B16] border border-white/10 text-[11px] text-[#A6B0C3]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-6 py-4 bg-[#080B16]/50 border-t border-white/5 flex items-center justify-between text-xs font-semibold text-white group-hover:text-[#00D4FF]">
                  <span>View Case Study</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* 12. WHY CHOOSE US */}
      <section className="py-24 bg-[#10182B]/55 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Why Aetheris Dynamics"
            title="Built on Engineering Discipline & Creative Excellence"
            subtitle="Nine core pillars that make us a trusted technology partner for mission-critical digital initiatives."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_US.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-6 rounded-2xl bg-[#151D32]/80 border border-white/10 hover:border-[#635BFF]/50 transition-all flex items-start gap-4"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#635BFF]/15 border border-[#635BFF]/30 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-[#00D4FF]" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">{item.title}</h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#A6B0C3] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 13. SAMPLE TESTIMONIALS */}
      <TestimonialsSection />

      {/* 14. FAQ SECTION */}
      <FAQSection />

      {/* CTA BANNER */}
      <ConsultationCTABanner cinematic />
    </div>
  );
}

// --- PAGE 2: ABOUT US PAGE ---
function AboutPage() {
  const { reducedMotion, navigate } = useApp();

  return (
    <div className="pt-28 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader as="h1"
          eyebrow="About Us"
          title="Technology That Moves Businesses Forward."
          subtitle="We are a multidisciplinary collective of software architects, AI engineers, product designers, and cloud specialists dedicated to crafting resilient digital systems."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          <div className="lg:col-span-6 space-y-5">
            <h3 className="text-2xl sm:text-3xl font-bold text-white">
              Bridging Visionary Design & Enterprise Engineering
            </h3>
            <p className="text-base text-[#A6B0C3] leading-relaxed">
              Founded on the belief that enterprise software should feel as intuitive and responsive as the world’s finest consumer products, Aetheris Dynamics partners with organizations navigating complex digital transformation.
            </p>
            <p className="text-base text-[#A6B0C3] leading-relaxed">
              Whether launching an AI-native SaaS venture or re-architecting legacy global operations, we combine deep technical rigor with transparent agile delivery.
            </p>
            <div className="pt-3 flex flex-wrap gap-4">
              <button
                onClick={() => navigate('services')}
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#635BFF] to-[#00D4FF] text-white text-sm font-semibold"
              >
                Explore Our Capabilities
              </button>
              <button
                onClick={() => navigate('careers')}
                className="px-6 py-3.5 rounded-xl bg-[#151D32] border border-white/15 text-white text-sm font-semibold hover:border-[#00D4FF]"
              >
                Join Our Team
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <SceneView kind="core" className="section-art" reduced={reducedMotion} />
          </div>
        </div>

        {/* Counters */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
          <AnimatedCounter target={320} suffix="+" label="Projects Delivered" sublabel="Illustrative Portfolio Metric" />
          <AnimatedCounter target={140} suffix="+" label="Happy Clients" sublabel="Across 18 Countries" />
          <AnimatedCounter target={12} suffix="+ Yrs" label="Industry Experience" sublabel="Enterprise & Startup Pedigree" />
          <AnimatedCounter target={185} suffix="+" label="Technology Experts" sublabel="Full-Stack, AI, Cloud & UX" />
        </div>

        {/* Core Values */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: 'Innovation & Creativity',
              desc: 'We continuously evaluate emerging spatial, AI, and cloud paradigms to turn complex challenges into elegant advantages.',
              icon: Sparkles,
            },
            {
              title: 'Quality-Driven Engineering',
              desc: 'Automated testing, peer code reviews, and strict performance budgets ensure production durability from day one.',
              icon: ShieldCheck,
            },
            {
              title: 'Customer-Focused Solutions',
              desc: 'Every architectural decision is anchored in measurable business outcomes and real end-user empathy.',
              icon: UserCheck,
            },
            {
              title: 'Radical Transparency',
              desc: 'Open sprint boards, shared staging telemetry, and honest technical guidance at every stage.',
              icon: Eye,
            },
          ].map((val) => {
            const Icon = val.icon;
            return (
              <TiltCard key={val.title} className="p-6">
                <div className="w-11 h-11 rounded-xl bg-[#635BFF]/20 border border-[#635BFF]/40 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-[#00D4FF]" />
                </div>
                <h4 className="text-lg font-bold text-white">{val.title}</h4>
                <p className="mt-2 text-sm text-[#A6B0C3] leading-relaxed">{val.desc}</p>
              </TiltCard>
            );
          })}
        </div>
      </div>

      <ConsultationCTABanner />
    </div>
  );
}

// --- PAGE 3: SERVICES OVERVIEW PAGE ---
function ServicesOverviewPage() {
  const { navigate, reducedMotion } = useApp();
  const [filterQuery, setFilterQuery] = useState('');

  const filtered = SERVICES_DATA.filter(
    (s) =>
      s.title.toLowerCase().includes(filterQuery.toLowerCase()) ||
      s.subServices.some((sub) => sub.toLowerCase().includes(filterQuery.toLowerCase()))
  );

  return (
    <div className="pt-28 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader as="h1"
          eyebrow="Services Overview"
          title="End-to-End Digital Product & Enterprise Engineering"
          subtitle="Filter across all 9 specialized technology practices and 60+ sub-services. Click any practice to view its dedicated detail page."
        />

        <CityExplorer services={SERVICES_DATA} reduced={reducedMotion} />

        {/* Search / Filter Bar */}
        <div className="max-w-xl mx-auto mb-12">
          <div className="relative">
            <Search className="w-5 h-5 text-[#00D4FF] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              aria-label="Filter services"
              value={filterQuery}
              onChange={(e) => setFilterQuery(e.target.value)}
              placeholder="Filter services (e.g., SaaS, Flutter, Generative AI, AWS, Security)..."
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-[#151D32] border border-white/15 text-sm text-white placeholder-[#A6B0C3] focus:outline-none focus:border-[#00D4FF]"
            />
          </div>
        </div>

        <div className="space-y-8">
          {filtered.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                className="rounded-3xl bg-[#151D32]/85 border border-white/10 hover:border-[#635BFF]/50 p-7 sm:p-9 transition-all"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-white/10">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#635BFF]/25 to-[#00D4FF]/20 border border-[#635BFF]/40 flex items-center justify-center shrink-0">
                      <Icon className="w-7 h-7 text-[#00D4FF]" />
                    </div>
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#9B8CFF]">
                        Practice {service.code}
                      </span>
                      <h3 className="text-2xl font-bold text-white mt-0.5">{service.title}</h3>
                      <p className="text-sm text-[#A6B0C3] mt-1 max-w-2xl">{service.description}</p>
                    </div>
                  </div>

                  <button
                    onClick={() => navigate('service-detail', service.slug)}
                    className="px-5 py-3 rounded-xl bg-gradient-to-r from-[#635BFF] to-[#00D4FF] text-white text-sm font-semibold inline-flex items-center gap-2 shrink-0 self-start lg:self-center"
                  >
                    <span>View Service Details</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                <SceneView kind={serviceKinds[service.slug]} color={service.accent} reduced={reducedMotion} className="practice-preview scene-launch" compact onActivate={() => navigate('service-demo', service.slug)} />
                <Link className="world-button world-button-secondary mb-3" to={`/services/${service.slug}/demo`}>Launch Interactive Demo</Link>

                {/* All Sub-Services Grid */}
                <div className="pt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {service.subServices.map((sub) => (
                    <button
                      key={sub}
                      onClick={() => navigate('service-detail', service.slug)}
                      className="p-3 rounded-xl bg-[#080B16]/70 hover:bg-[#080B16] border border-white/5 hover:border-[#00D4FF]/40 text-left flex items-center gap-2.5 transition-colors group"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#00D4FF] shrink-0" />
                      <span className="text-xs sm:text-sm font-medium text-white group-hover:text-[#00D4FF]">
                        {sub}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <ConsultationCTABanner />
    </div>
  );
}

// --- PAGES 4–12: SERVICE DETAIL PAGE (Dynamic across all 9 practices) ---
function ServiceDetailPage({ slug }) {
  const { navigate, reducedMotion } = useApp();
  const service = SERVICES_DATA.find((s) => s.slug === slug) || SERVICES_DATA[0];
  const Icon = service.icon;

  const relatedProjects = PORTFOLIO_PROJECTS.filter((p) =>
    service.relatedProjectIds.includes(p.id)
  );

  return (
    <div className="pt-28 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-[#A6B0C3] mb-8">
          <button onClick={() => navigate('home')} className="hover:text-white">Home</button>
          <ChevronRight className="w-3.5 h-3.5" />
          <button onClick={() => navigate('services')} className="hover:text-white">Services</button>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#00D4FF] font-semibold">{service.title}</span>
        </div>

        {/* Hero Banner */}
        <div className="route-world-hero rounded-3xl bg-gradient-to-br from-[#151D32] via-[#10182B] to-[#080B16] border border-[#635BFF]/40 p-8 sm:p-12 mb-14 relative overflow-hidden">
          <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-[#635BFF]/20 blur-[100px] pointer-events-none" />
          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#635BFF]/20 border border-[#635BFF]/40 text-xs font-semibold text-[#00D4FF]">
                <Icon className="w-4 h-4" />
                <span>Practice {service.code} • Specialized Engineering</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                {service.title}
              </h1>
              <p className="text-lg text-[#00D4FF] font-medium">{service.tagline}</p>
              <p className="text-base text-[#A6B0C3] leading-relaxed">{service.description}</p>
              <div className="pt-2 flex flex-wrap gap-4">
                <button
                  onClick={() => navigate('contact')}
                  className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#635BFF] to-[#00D4FF] text-white font-semibold text-sm inline-flex items-center gap-2"
                >
                  <span>Discuss {service.shortTitle}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => navigate('portfolio')}
                  className="px-6 py-3.5 rounded-xl bg-white/5 border border-white/15 text-white font-semibold text-sm hover:border-[#00D4FF]"
                >
                  View Related Case Studies
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <SceneView kind={serviceKinds[service.slug]} color={service.accent} reduced={reducedMotion} className="service-art scene-launch" onActivate={() => navigate('service-demo', service.slug)} />
              <Link className="world-button world-button-secondary mb-4" to={`/services/${service.slug}/demo`}>Launch Interactive Demo</Link>
              <div className="p-6 rounded-2xl bg-[#080B16]/85 border border-white/10">
                <div className="text-xs font-bold uppercase tracking-wider text-[#00D4FF] mb-3">
                  Core Offerings Included
                </div>
                <ul className="space-y-2.5">
                  {service.subServices.map((sub) => (
                    <li key={sub} className="text-sm text-white flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-[#00D4FF] shrink-0" />
                      <span>{sub}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Key Features & Business Benefits */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-16">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">Key Architectural Features</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {service.features.map((feat) => (
                <div key={feat.title} className="p-5 rounded-2xl bg-[#151D32]/85 border border-white/10">
                  <h3 className="text-base font-bold text-white">{feat.title}</h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#A6B0C3] leading-relaxed">{feat.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">Business Benefits</h2>
            <div className="p-6 rounded-2xl bg-[#151D32]/85 border border-[#635BFF]/30 space-y-4">
              {service.benefits.map((benefit, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#00D4FF]/15 border border-[#00D4FF]/40 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 text-[#00D4FF]" />
                  </div>
                  <p className="text-sm text-white leading-relaxed">{benefit}</p>
                </div>
              ))}
            </div>

            <div className="p-6 rounded-2xl bg-[#10182B] border border-white/10">
              <div className="text-xs font-bold uppercase tracking-wider text-[#9B8CFF] mb-3">
                Technologies & Ecosystem
              </div>
              <div className="flex flex-wrap gap-2">
                {service.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-lg bg-[#151D32] border border-white/10 text-xs font-medium text-white"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Development Process Strip */}
        <div className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6">
            Delivery Lifecycle for {service.title}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3">
            {DEVELOPMENT_PROCESS.map((p) => (
              <div key={p.step} className="p-4 rounded-xl bg-[#151D32]/75 border border-white/10">
                <div className="text-xs font-bold text-[#00D4FF]">{p.step} • {p.title}</div>
                <p className="text-xs text-[#A6B0C3] mt-1.5">{p.subtitle}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Related Demonstration Case Studies */}
        {relatedProjects.length > 0 && (
          <div className="mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6">
              Related Demonstration Case Studies
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedProjects.map((proj) => (
                <TiltCard
                  key={proj.id}
                  onClick={() => navigate('case-study', proj.id)}
                  className="p-6 flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#00D4FF]">
                      {proj.badge} • {proj.industry}
                    </span>
                    <h3 className="text-xl font-bold text-white mt-1">{proj.title}</h3>
                    <p className="text-sm text-[#A6B0C3] mt-2">{proj.overview}</p>
                  </div>
                  <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-[#00D4FF]">
                    <span>Read Case Study</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </TiltCard>
              ))}
            </div>
          </div>
        )}

        {/* Switch Between All 9 Services */}
        <div className="pt-8 border-t border-white/10">
          <div className="text-xs font-bold uppercase tracking-wider text-[#A6B0C3] mb-4">
            Explore Other Engineering Practices
          </div>
          <div className="flex flex-wrap gap-2">
            {SERVICES_DATA.map((s) => (
              <button
                key={s.id}
                onClick={() => navigate('service-detail', s.slug)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                  s.slug === service.slug
                    ? 'bg-[#635BFF] border-[#635BFF] text-white'
                    : 'bg-[#151D32] border-white/10 text-[#A6B0C3] hover:text-white'
                }`}
              >
                {s.title}
              </button>
            ))}
          </div>
        </div>
      </div>

      <ConsultationCTABanner />
    </div>
  );
}

// --- PAGE 13: INDUSTRIES PAGE ---
function IndustriesPage() {
  const { navigate, reducedMotion } = useApp();

  return (
    <div className="pt-28 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader as="h1"
          eyebrow="Industries We Serve"
          title="Domain-Engineered Solutions for Global Sectors"
          subtitle="We combine deep industry compliance familiarity with modern cloud, AI, and spatial engineering to accelerate digital maturity across 12 verticals."
        />
        <SceneView kind="city" className="route-art" reduced={reducedMotion} />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {INDUSTRIES_DATA.map((ind) => {
            const Icon = ind.icon;
            return (
              <TiltCard key={ind.id} className="p-7 flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#635BFF]/25 to-[#00D4FF]/20 border border-[#635BFF]/40 flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6 text-[#00D4FF]" />
                  </div>
                  <h3 className="text-xl font-bold text-white">{ind.name}</h3>
                  <div className="text-xs font-semibold text-[#00D4FF] mt-1">{ind.tagline}</div>
                  <p className="mt-3 text-sm text-[#A6B0C3] leading-relaxed">{ind.description}</p>

                  <div className="mt-5 pt-4 border-t border-white/10 space-y-2">
                    {ind.highlights.map((h) => (
                      <div key={h} className="text-xs text-white flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#9B8CFF]" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => navigate('contact')}
                  className="mt-6 pt-4 border-t border-white/5 text-xs font-semibold text-[#00D4FF] hover:text-white inline-flex items-center gap-1.5"
                >
                  <span>Request {ind.name} Consultation</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </TiltCard>
            );
          })}
        </div>
      </div>

      <ConsultationCTABanner />
    </div>
  );
}

// --- PAGE 14: PORTFOLIO / OUR WORK PAGE ---
function PortfolioPage() {
  const { navigate, reducedMotion } = useApp();
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = [
    'All',
    'Web Applications',
    'Mobile Applications',
    'Enterprise Software',
    'AI Solutions',
    'E-commerce Platforms',
    'UI/UX Design',
  ];

  const filtered =
    selectedCategory === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <div className="pt-28 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader as="h1"
          eyebrow="Our Portfolio"
          title="Demonstration Case Studies & Reference Architectures"
          subtitle="Explore clearly identified demonstration projects illustrating our architectural patterns, UI/UX precision, and measurable technical outcomes."
        />

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-[#635BFF] to-[#00D4FF] text-white shadow-[0_0_24px_rgba(99,91,255,0.4)]'
                  : 'bg-[#151D32] border border-white/10 text-[#A6B0C3] hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <ProjectGallery key={selectedCategory} projects={filtered} getVisual={getProjectVisual} reduced={reducedMotion} />
        {filtered.length === 0 && <p className="text-center text-[#A7B2C8]">No demonstration case studies in this category.</p>}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((proj) => (
            <TiltCard
              key={proj.id}
              onClick={() => navigate('case-study', proj.id)}
              className="overflow-hidden flex flex-col justify-between group"
            >
              <div>
                <div className="h-44 relative bg-gradient-to-br from-[#10182B] via-[#151D32] to-[#080B16] border-b border-white/10 p-6 flex flex-col justify-between overflow-hidden">
                  <div
                    className="absolute -right-8 -bottom-8 w-36 h-36 rounded-full blur-2xl opacity-35"
                    style={{ backgroundColor: proj.accent }}
                  />
                  <div className="flex items-center justify-between relative z-10">
                    <span className="px-2.5 py-1 rounded-full bg-white/10 text-[10px] font-semibold uppercase tracking-wider text-[#00D4FF]">
                      {proj.badge}
                    </span>
                    <span className="text-xs text-[#A6B0C3]">{proj.category}</span>
                  </div>
                  <div className="relative z-10">
                    <div className="text-xs font-semibold text-[#9B8CFF]">{proj.industry}</div>
                    <h3 className="text-lg font-bold text-white mt-0.5 group-hover:text-[#00D4FF] transition-colors">
                      {proj.title}
                    </h3>
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-sm text-[#A6B0C3] leading-relaxed">{proj.overview}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {proj.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-[#080B16] border border-white/10 text-[11px] text-[#A6B0C3]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-6 py-4 bg-[#080B16]/50 border-t border-white/5 flex items-center justify-between text-xs font-semibold text-white group-hover:text-[#00D4FF]">
                <span>View Case Study</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </TiltCard>
          ))}
        </div>
      </div>

      <ConsultationCTABanner />
    </div>
  );
}

// --- PAGE 15: CASE STUDY DETAIL PAGE ---
function CaseStudyDetailPage({ projectId }) {
  const { navigate, reducedMotion } = useApp();
  const project = PORTFOLIO_PROJECTS.find((p) => p.id === projectId) || PORTFOLIO_PROJECTS[0];

  return (
    <div className="pt-28 pb-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 text-xs text-[#A6B0C3] mb-8">
          <button onClick={() => navigate('home')} className="hover:text-white">Home</button>
          <ChevronRight className="w-3.5 h-3.5" />
          <button onClick={() => navigate('portfolio')} className="hover:text-white">Portfolio</button>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#00D4FF] font-semibold">{project.title}</span>
        </div>

        <div className="rounded-3xl bg-[#151D32]/90 border border-[#635BFF]/40 p-8 sm:p-12 mb-10">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="px-3 py-1 rounded-full bg-[#00D4FF]/15 border border-[#00D4FF]/40 text-xs font-semibold text-[#00D4FF]">
              {project.badge}
            </span>
            <span className="px-3 py-1 rounded-full bg-white/5 text-xs text-[#A6B0C3]">
              {project.category} • {project.industry}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            {project.title}
          </h1>
          <p className="mt-4 text-lg text-[#A6B0C3] leading-relaxed">{project.tagline}</p>

          <SceneView kind={getProjectVisual(project)} color={project.accent} variant={PORTFOLIO_PROJECTS.indexOf(project)} className="case-study-art" reduced={reducedMotion} />

          {/* Target Metrics */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {project.impactMetrics.map((m) => (
              <div key={m.label} className="p-5 rounded-2xl bg-[#080B16]/80 border border-white/10">
                <div className="text-2xl sm:text-3xl font-extrabold text-[#00D4FF]">{m.value}</div>
                <div className="text-xs text-[#A6B0C3] mt-1">{m.label} (Illustrative Target)</div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
          <div className="p-7 rounded-2xl bg-[#151D32]/75 border border-white/10">
            <h2 className="text-xl font-bold text-white mb-3">Business & Technical Challenge</h2>
            <p className="text-sm text-[#A6B0C3] leading-relaxed">{project.challenge}</p>
          </div>
          <div className="p-7 rounded-2xl bg-[#151D32]/75 border border-white/10">
            <h2 className="text-xl font-bold text-white mb-3">Engineered Solution</h2>
            <p className="text-sm text-[#A6B0C3] leading-relaxed">{project.solution}</p>
          </div>
        </div>

        <div className="p-7 rounded-2xl bg-[#10182B] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#9B8CFF] mb-2">
              Reference Stack Utilized
            </div>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((t) => (
                <span key={t} className="px-3 py-1.5 rounded-lg bg-[#151D32] border border-white/10 text-xs text-white">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <button
            onClick={() => navigate('contact')}
            className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#635BFF] to-[#00D4FF] text-white text-sm font-semibold shrink-0"
          >
            Build a Similar Solution
          </button>
        </div>
      </div>
    </div>
  );
}

// --- PAGE 16: TECHNOLOGIES PAGE ---
function TechnologiesPage() {
  const { reducedMotion } = useApp();
  return (
    <div className="pt-28 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader as="h1"
          eyebrow="Technologies We Work With"
          title="Our Enterprise Engineering & AI Stack"
          subtitle="A curated, full-spectrum technology ecosystem across frontend interfaces, backend service capabilities, mobile runtimes, cloud platforms, and artificial intelligence."
        />
        <InteractiveNetwork kind="network" items={TECHNOLOGY_NODES} reduced={reducedMotion} />

        <div className="space-y-10">
          {Object.entries(TECHNOLOGIES_DATA).map(([category, items]) => (
            <div key={category} className="rounded-3xl bg-[#151D32]/80 border border-white/10 p-7 sm:p-8">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
                <h2 className="text-xl sm:text-2xl font-bold text-white">{category}</h2>
                <span className="text-xs font-semibold text-[#00D4FF]">{items.length} Technologies</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {items.map((tech) => (
                  <TiltCard key={tech.name} className="p-5 flex items-center justify-between">
                    <div>
                      <div className="text-base font-bold text-white">{tech.name}</div>
                      <div className="text-xs text-[#A6B0C3] mt-0.5">{tech.tag}</div>
                    </div>
                    <span className="px-2.5 py-1 rounded-md bg-[#635BFF]/20 text-[10px] font-semibold text-[#00D4FF]">
                      {tech.level}
                    </span>
                  </TiltCard>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <ConsultationCTABanner />
    </div>
  );
}

// --- PAGE 17: OUR DEVELOPMENT PROCESS PAGE ---
function ProcessPage() {
  const { reducedMotion } = useApp();
  return (
    <div className="pt-28 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader as="h1"
          eyebrow="Our Development Process"
          title="Seven Disciplined Stages from Vision to Global Scale"
          subtitle="Our battle-tested delivery lifecycle eliminates guesswork, aligns executive stakeholders, and ships production-grade software predictably."
        />
        <InteractiveNetwork kind="process" items={PROCESS_NODES} reduced={reducedMotion} />

        <div className="space-y-6">
          {DEVELOPMENT_PROCESS.map((stage, idx) => {
            const Icon = stage.icon;
            return (
              <div
                key={stage.step}
                className="rounded-3xl bg-[#151D32]/85 border border-white/10 hover:border-[#635BFF]/50 p-7 sm:p-9 transition-all"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  <div className="lg:col-span-2 flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#635BFF] to-[#00D4FF] flex items-center justify-center text-white font-extrabold text-lg shadow-lg">
                      {stage.step}
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-[#080B16] border border-white/10 flex items-center justify-center">
                      <Icon className="w-6 h-6 text-[#00D4FF]" />
                    </div>
                  </div>

                  <div className="lg:col-span-6">
                    <h3 className="text-2xl font-bold text-white">{stage.title}</h3>
                    <div className="text-sm font-semibold text-[#00D4FF] mt-0.5">{stage.subtitle}</div>
                    <p className="mt-2.5 text-sm text-[#A6B0C3] leading-relaxed">{stage.description}</p>
                  </div>

                  <div className="lg:col-span-4 bg-[#080B16]/75 rounded-2xl p-5 border border-white/5">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#9B8CFF] mb-2.5">
                      Key Phase Deliverables
                    </div>
                    <ul className="space-y-2">
                      {stage.deliverables.map((del) => (
                        <li key={del} className="text-xs text-white flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#00D4FF]" />
                          <span>{del}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <ConsultationCTABanner />
    </div>
  );
}

// --- PAGE 18: CAREERS PAGE ---
function CareersPage() {
  const { showToast, reducedMotion } = useApp();
  const [selectedCat, setSelectedCat] = useState('All');
  const [applyingJob, setApplyingJob] = useState(null);
  const [applicant, setApplicant] = useState({ name: '', email: '', portfolio: '', note: '' });

  const categories = ['All', 'Engineering', 'AI & Data', 'Design', 'Cloud & Security'];
  const jobs =
    selectedCat === 'All'
      ? CAREERS_DATA
      : CAREERS_DATA.filter((j) => j.category === selectedCat);

  const handleApplySubmit = (e) => {
    e.preventDefault();
    if (!applicant.name.trim() || !applicant.email.includes('@')) {
      showToast('Please enter your full name and valid email address.', 'error');
      return;
    }
    showToast(`Your application for ${applyingJob.title} passed local validation.`);
    setApplyingJob(null);
    setApplicant({ name: '', email: '', portfolio: '', note: '' });
  };

  return (
    <div className="pt-28 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader as="h1"
          eyebrow="Careers at Aetheris Dynamics"
          title="Join Our Team. Build What’s Next."
          subtitle="Work alongside principal engineers, creative technologists, and AI researchers solving complex problems for global innovators."
        />
        <SceneView kind="studio" className="route-art" reduced={reducedMotion} />

        {/* Culture Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {[
            { title: 'Remote-First Flexibility', desc: 'Distributed global hubs with asynchronous deep-work culture.' },
            { title: 'Continuous R&D Budget', desc: 'Annual stipends for AI compute, conferences, and certifications.' },
            { title: 'High-Craft Autonomy', desc: 'Small senior squads with real architectural ownership.' },
            { title: 'Comprehensive Wellness', desc: 'Competitive compensation, health coverage, and generous PTO.' },
          ].map((perk) => (
            <div key={perk.title} className="p-6 rounded-2xl bg-[#151D32]/80 border border-white/10">
              <h3 className="text-base font-bold text-white">{perk.title}</h3>
              <p className="mt-2 text-xs text-[#A6B0C3] leading-relaxed">{perk.desc}</p>
            </div>
          ))}
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <h2 className="text-2xl font-bold text-white">Open Positions</h2>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCat(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors ${
                  selectedCat === cat
                    ? 'bg-[#635BFF] text-white'
                    : 'bg-[#151D32] border border-white/10 text-[#A6B0C3] hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Job Listings */}
        <div className="space-y-5">
          {jobs.map((job) => (
            <div
              key={job.id}
              className="rounded-2xl bg-[#151D32]/85 border border-white/10 hover:border-[#00D4FF]/50 p-6 sm:p-8 transition-all"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-white/10">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="px-2.5 py-0.5 rounded-md bg-[#00D4FF]/15 text-[#00D4FF] text-xs font-semibold">
                      {job.category}
                    </span>
                    <span className="text-xs text-[#A6B0C3]">{job.location} • {job.type} • {job.experience}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white">{job.title}</h3>
                </div>
                <button
                  onClick={() => setApplyingJob(job)}
                  className="px-5 py-3 rounded-xl bg-gradient-to-r from-[#635BFF] to-[#00D4FF] text-white text-sm font-semibold shrink-0 self-start"
                >
                  Apply Now
                </button>
              </div>

              <p className="mt-4 text-sm text-[#A6B0C3]">{job.summary}</p>

              <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-white mb-2">Responsibilities</div>
                  <ul className="space-y-1.5">
                    {job.responsibilities.map((r, i) => (
                      <li key={i} className="text-xs text-[#A6B0C3] flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#00D4FF] mt-1.5 shrink-0" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-white mb-2">Requirements</div>
                  <ul className="space-y-1.5">
                    {job.requirements.map((r, i) => (
                      <li key={i} className="text-xs text-[#A6B0C3] flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#9B8CFF] mt-1.5 shrink-0" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Frontend Application Modal */}
      {applyingJob && (
        <div className="fixed inset-0 z-50 bg-[#080B16]/85 backdrop-blur-xl flex items-center justify-center p-4">
          <div className="w-full max-w-lg rounded-3xl bg-[#10182B] border border-[#635BFF]/50 p-7 shadow-2xl">
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#00D4FF]">Candidate Application</span>
                <h3 className="text-xl font-bold text-white mt-1">{applyingJob.title}</h3>
              </div>
              <button
                onClick={() => setApplyingJob(null)}
                className="p-2 rounded-xl bg-white/5 text-[#A6B0C3] hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleApplySubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-white mb-1.5">Full Name *</label>
                <input
                  type="text"
                  required
                  value={applicant.name}
                  onChange={(e) => setApplicant({ ...applicant, name: e.target.value })}
                  placeholder="Alex Mercer"
                  className="w-full px-4 py-3 rounded-xl bg-[#151D32] border border-white/10 text-sm text-white focus:outline-none focus:border-[#00D4FF]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-white mb-1.5">Email Address *</label>
                <input
                  type="email"
                  required
                  value={applicant.email}
                  onChange={(e) => setApplicant({ ...applicant, email: e.target.value })}
                  placeholder="alex@domain.com"
                  className="w-full px-4 py-3 rounded-xl bg-[#151D32] border border-white/10 text-sm text-white focus:outline-none focus:border-[#00D4FF]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-white mb-1.5">Portfolio / GitHub / LinkedIn URL</label>
                <input
                  type="url"
                  value={applicant.portfolio}
                  onChange={(e) => setApplicant({ ...applicant, portfolio: e.target.value })}
                  placeholder="https://github.com/username"
                  className="w-full px-4 py-3 rounded-xl bg-[#151D32] border border-white/10 text-sm text-white focus:outline-none focus:border-[#00D4FF]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-white mb-1.5">Cover Note</label>
                <textarea
                  rows={3}
                  value={applicant.note}
                  onChange={(e) => setApplicant({ ...applicant, note: e.target.value })}
                  placeholder="Share a brief highlight of systems or products you have built..."
                  className="w-full px-4 py-3 rounded-xl bg-[#151D32] border border-white/10 text-sm text-white focus:outline-none focus:border-[#00D4FF]"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#635BFF] to-[#00D4FF] text-white font-semibold text-sm"
              >
                Submit Application
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// --- PAGE 19: BLOG / INSIGHTS PAGE ---
function BlogPage() {
  const { navigate, reducedMotion } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = [
    'All',
    'Software Development',
    'Artificial Intelligence',
    'Mobile Applications',
    'Web Development',
    'Cybersecurity',
    'Cloud Computing',
  ];

  const filtered = BLOG_POSTS.filter((post) => {
    const matchesCat = activeCategory === 'All' || post.category === activeCategory;
    const matchesQuery =
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <div className="pt-28 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader as="h1"
          eyebrow="Insights & Engineering Blog"
          title="Architectural Perspectives & Technology Trends"
          subtitle="Deep dives into applied AI, spatial web engineering, cloud-native resilience, and product design from our principal leaders."
        />
        <SceneView kind="journal" className="route-art" reduced={reducedMotion} />

        {/* Search & Category Filter */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-10">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors ${
                  activeCategory === cat
                    ? 'bg-[#635BFF] text-white'
                    : 'bg-[#151D32] border border-white/10 text-[#A6B0C3] hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative min-w-[260px]">
            <Search className="w-4 h-4 text-[#00D4FF] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search articles..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#151D32] border border-white/10 text-xs text-white focus:outline-none focus:border-[#00D4FF]"
            />
          </div>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((post) => (
            <TiltCard
              key={post.id}
              onClick={() => navigate('blog-detail', post.id)}
              className="p-7 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between text-xs mb-4">
                  <span className="px-2.5 py-1 rounded-md bg-[#00D4FF]/15 text-[#00D4FF] font-semibold">
                    {post.category}
                  </span>
                  <span className="text-[#A6B0C3]">{post.readTime}</span>
                </div>
                <h3 className="text-xl font-bold text-white group-hover:text-[#00D4FF] transition-colors">
                  {post.title}
                </h3>
                <p className="mt-3 text-sm text-[#A6B0C3] leading-relaxed">{post.excerpt}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs">
                <span className="text-[#A6B0C3]">{post.date}</span>
                <span className="font-semibold text-white group-hover:text-[#00D4FF] inline-flex items-center gap-1">
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </div>
  );
}

// --- PAGE 20: BLOG DETAIL PAGE ---
function BlogDetailPage({ postId }) {
  const { navigate, showToast, reducedMotion } = useApp();
  const post = BLOG_POSTS.find((b) => b.id === postId) || BLOG_POSTS[0];

  const handleCopyArticleLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast(`Copied link for "${post.title}".`);
    } catch {
      showToast('Copy the article address from your browser.', 'error');
    }
  };

  return (
    <div className="pt-28 pb-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 text-xs text-[#A6B0C3] mb-8">
          <button onClick={() => navigate('home')} className="hover:text-white">Home</button>
          <ChevronRight className="w-3.5 h-3.5" />
          <button onClick={() => navigate('blog')} className="hover:text-white">Insights</button>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#00D4FF] font-semibold">{post.category}</span>
        </div>

        <SceneView kind={serviceKinds[SERVICES_DATA.find((service) => service.title === post.category)?.slug] ?? "design"} className="route-art" reduced={reducedMotion} />
        <article className="rounded-3xl bg-[#151D32]/85 border border-white/10 p-8 sm:p-12">
          <div className="flex flex-wrap items-center gap-3 text-xs mb-5">
            <span className="px-3 py-1 rounded-full bg-[#635BFF]/20 border border-[#635BFF]/40 text-[#00D4FF] font-semibold">
              {post.category}
            </span>
            <span className="text-[#A6B0C3]">{post.date}</span>
            <span className="text-[#A6B0C3]">• {post.readTime}</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight">
            {post.title}
          </h1>

          <div className="mt-4 pb-6 border-b border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div className="text-sm text-[#9B8CFF] font-medium">
              By {post.author}
            </div>
            <button
              onClick={handleCopyArticleLink}
              className="px-3.5 py-2 rounded-xl bg-[#080B16] border border-white/10 hover:border-[#00D4FF] text-xs font-semibold text-white inline-flex items-center gap-2 transition-colors"
            >
              <Share2 className="w-3.5 h-3.5 text-[#00D4FF]" />
              <span>Share / Copy Link</span>
            </button>
          </div>

          <div className="mt-8 space-y-5 text-base text-[#A6B0C3] leading-relaxed">
            {post.content.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <div className="mt-10 pt-6 border-t border-white/10 flex items-center justify-between">
            <button
              onClick={() => navigate('blog')}
              className="text-sm font-semibold text-[#00D4FF] hover:text-white inline-flex items-center gap-1.5"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Back to All Insights</span>
            </button>
            <button
              onClick={() => navigate('contact')}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#635BFF] to-[#00D4FF] text-white text-xs font-semibold"
            >
              Consult With Our Architects
            </button>
          </div>
        </article>
      </div>
    </div>
  );
}

// --- PAGE 21: CONTACT US PAGE ---
function ContactPage() {
  const { showToast, reducedMotion } = useApp();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    service: 'Software Development',
    budget: '$50,000 – $100,000',
    description: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleCopyDetail = async (label, value) => {
    try {
      await navigator.clipboard.writeText(value);
      showToast(`${label} copied to clipboard.`);
    } catch {
      showToast('Clipboard access is unavailable.', 'error');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.email.includes('@') || !formData.description.trim()) {
      showToast('Please complete your name, valid email, and project description.', 'error');
      return;
    }
    setSubmitted(true);
    showToast('Your project details passed validation.');
  };

  return (
    <div className="pt-28 pb-16 relative overflow-hidden">

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader as="h1"
          eyebrow="Contact Us"
          title="YOUR NEXT BIG IDEA STARTS HERE."
          subtitle="Share your product vision, technical challenges, or modernization goals. Our principal architects will prepare a tailored discovery briefing."
        />
        <SceneView kind="portal" className="contact-art" reduced={reducedMotion} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Info Panel (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-[#151D32]/90 border border-[#635BFF]/30 p-8 space-y-6">
              <h3 className="text-xl font-bold text-white">Direct Consultation Channels</h3>
              <p className="text-sm text-[#A6B0C3] leading-relaxed">
                Whether you need a dedicated product squad, an AI readiness audit, or an enterprise cloud architecture review, we respond within one business day.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#635BFF]/20 flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5 text-[#00D4FF]" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-[#A6B0C3]">Email Inquiries</div>
                      <div className="contact-email text-sm font-semibold text-white mt-0.5">hello@aetherisdynamics.example</div>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCopyDetail('Email address', 'hello@aetherisdynamics.example')}
                    className="p-2 rounded-lg bg-[#080B16] border border-white/10 text-[#A6B0C3] hover:text-[#00D4FF]"
                    title="Copy Email"
                    aria-label="Copy Email"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#635BFF]/20 flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 text-[#00D4FF]" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-[#A6B0C3]">Direct Line</div>
                      <div className="text-sm font-semibold text-white mt-0.5">+1 (415) 890-4320</div>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCopyDetail('Phone number', '+1 (415) 890-4320')}
                    className="p-2 rounded-lg bg-[#080B16] border border-white/10 text-[#A6B0C3] hover:text-[#00D4FF]"
                    title="Copy Phone"
                    aria-label="Copy Phone"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#635BFF]/20 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-[#00D4FF]" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-[#A6B0C3]">Global Headquarters</div>
                      <div className="text-sm font-semibold text-white mt-0.5">
                        548 Market Street, Suite 41200, San Francisco, CA 94104
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCopyDetail('Office address', '548 Market Street, Suite 41200, San Francisco, CA 94104')}
                    className="p-2 rounded-lg bg-[#080B16] border border-white/10 text-[#A6B0C3] hover:text-[#00D4FF]"
                    title="Copy Address"
                    aria-label="Copy Address"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10">
                <div className="text-xs font-bold uppercase tracking-wider text-[#9B8CFF] mb-3">
                  Connect With Us
                </div>
                <div className="flex flex-wrap gap-2">
                  {['LinkedIn', 'GitHub', 'X / Twitter', 'Dribbble'].map((s) => (
                    <button
                      key={s}
                      onClick={() => showToast(`Opening Aetheris Dynamics ${s} preview.`)}
                      className="px-3.5 py-2 rounded-xl bg-[#080B16] border border-white/10 text-xs font-medium text-white hover:border-[#00D4FF]"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Validated Consultation Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-[#151D32]/90 border border-white/15 p-8 sm:p-10">
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 rounded-2xl bg-[#00D4FF]/15 border border-[#00D4FF] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8 text-[#00D4FF]" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">Your project brief is ready</h3>
                  <p className="text-sm text-[#A6B0C3] max-w-md mx-auto">
                    Thanks, <span className="text-white font-semibold">{formData.fullName}</span>. Your <span className="text-[#00D4FF]">{formData.service}</span> brief passed local validation. This form is a preview.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-3 rounded-xl bg-[#080B16] border border-white/15 text-xs font-semibold text-white hover:border-[#00D4FF]"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-fullName" className="block text-xs font-semibold text-white mb-1.5">Full Name *</label>
                      <input id="contact-fullName" name="fullName"
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        placeholder="Jordan Vance"
                        className="w-full px-4 py-3 rounded-xl bg-[#080B16] border border-white/10 text-sm text-white focus:outline-none focus:border-[#00D4FF]"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-semibold text-white mb-1.5">Email Address *</label>
                      <input id="contact-email" name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="jordan@enterprise.com"
                        className="w-full px-4 py-3 rounded-xl bg-[#080B16] border border-white/10 text-sm text-white focus:outline-none focus:border-[#00D4FF]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-phone" className="block text-xs font-semibold text-white mb-1.5">Phone Number</label>
                      <input id="contact-phone" name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+1 (555) 234-5678"
                        className="w-full px-4 py-3 rounded-xl bg-[#080B16] border border-white/10 text-sm text-white focus:outline-none focus:border-[#00D4FF]"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-company" className="block text-xs font-semibold text-white mb-1.5">Company Name</label>
                      <input id="contact-company" name="company"
                        type="text"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="Acme Global Technologies"
                        className="w-full px-4 py-3 rounded-xl bg-[#080B16] border border-white/10 text-sm text-white focus:outline-none focus:border-[#00D4FF]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-service" className="block text-xs font-semibold text-white mb-1.5">Service Required</label>
                      <select id="contact-service" name="service"
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#080B16] border border-white/10 text-sm text-white focus:outline-none focus:border-[#00D4FF]"
                      >
                        {SERVICES_DATA.map((s) => (
                          <option key={s.id} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="contact-budget" className="block text-xs font-semibold text-white mb-1.5">Estimated Project Budget</label>
                      <select id="contact-budget" name="budget"
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#080B16] border border-white/10 text-sm text-white focus:outline-none focus:border-[#00D4FF]"
                      >
                        <option>$25,000 – $50,000</option>
                        <option>$50,000 – $100,000</option>
                        <option>$100,000 – $250,000</option>
                        <option>$250,000+ Enterprise Program</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-description" className="block text-xs font-semibold text-white mb-1.5">Project Description *</label>
                    <textarea id="contact-description" name="description"
                      rows={4}
                      required
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      placeholder="Describe your target product, key features, timeline, and business objectives..."
                      className="w-full px-4 py-3 rounded-xl bg-[#080B16] border border-white/10 text-sm text-white focus:outline-none focus:border-[#00D4FF]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-[#635BFF] to-[#00D4FF] text-white font-semibold text-sm shadow-[0_0_30px_rgba(99,91,255,0.4)] hover:shadow-[0_0_40px_rgba(0,212,255,0.65)] transition-all inline-flex items-center justify-center gap-2"
                  >
                    <span>Get a Free Consultation</span>
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- PAGE 22: PRIVACY POLICY ---
function PrivacyPolicyPage() {
  return (
    <div className="pt-28 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#151D32]/85 border border-white/10 p-8 sm:p-12 space-y-6">
          <div className="text-xs font-bold uppercase tracking-wider text-[#00D4FF]">Legal Documentation</div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">Privacy Policy</h1>
          <p className="text-xs text-[#A6B0C3]">Effective Date: December 2026 • Aetheris Dynamics Inc.</p>

          <div className="space-y-4 text-sm text-[#A6B0C3] leading-relaxed">
            <h2 className="text-lg font-bold text-white pt-2">1. Information We Collect</h2>
            <p>
              When you interact with our digital properties, request a consultation, or submit a career application, we collect information you voluntarily provide such as your name, corporate email address, phone number, company affiliation, and project requirements.
            </p>
            <h2 className="text-lg font-bold text-white pt-2">2. How We Use Information</h2>
            <p>
              We process submitted information solely to evaluate engineering inquiries, deliver requested technology briefings, communicate regarding employment opportunities, and improve site performance and accessibility.
            </p>
            <h2 className="text-lg font-bold text-white pt-2">3. Security & Data Protection</h2>
            <p>
              We enforce zero-trust access controls, TLS encryption in transit, and strict data minimization standards aligned with GDPR, CCPA, and SOC 2 principles. We never sell personal data to third parties.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- PAGE 23: TERMS & CONDITIONS ---
function TermsPage() {
  return (
    <div className="pt-28 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#151D32]/85 border border-white/10 p-8 sm:p-12 space-y-6">
          <div className="text-xs font-bold uppercase tracking-wider text-[#00D4FF]">Legal Documentation</div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">Terms & Conditions</h1>
          <p className="text-xs text-[#A6B0C3]">Last Updated: December 2026 • Aetheris Dynamics Inc.</p>

          <div className="space-y-4 text-sm text-[#A6B0C3] leading-relaxed">
            <h2 className="text-lg font-bold text-white pt-2">1. Acceptance of Terms</h2>
            <p>
              By accessing or using the Aetheris Dynamics website, you agree to comply with these Terms & Conditions and all applicable intellectual property and cybersecurity laws.
            </p>
            <h2 className="text-lg font-bold text-white pt-2">2. Intellectual Property & Demonstration Content</h2>
            <p>
              All trademarks, 3D visual assets, architectural diagrams, and demonstration case studies displayed on this website remain the intellectual property of Aetheris Dynamics Inc. Reference case studies and metrics are provided for illustrative architectural demonstration purposes.
            </p>
            <h2 className="text-lg font-bold text-white pt-2">3. Client Engagements</h2>
            <p>
              Specific software engineering deliverables, SLAs, and intellectual property assignments are governed exclusively by executed Master Services Agreements (MSAs) and Statements of Work (SOWs).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- PAGE 24: CUSTOM 404 PAGE ---
function NotFoundPage() {
  const { navigate } = useApp();
  return (
    <div className="pt-36 pb-24 min-h-[75vh] flex items-center justify-center px-4">
      <div className="max-w-xl text-center space-y-6">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-[#635BFF]/20 border border-[#635BFF]/50 text-[#00D4FF] mx-auto">
          <AlertTriangle className="w-10 h-10" />
        </div>
        <div className="text-6xl sm:text-7xl font-extrabold bg-gradient-to-r from-[#635BFF] via-[#00D4FF] to-[#9B8CFF] bg-clip-text text-transparent">
          404
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-white">
          Signal Lost in Spatial Coordinates
        </h1>
        <p className="text-sm sm:text-base text-[#A6B0C3]">
          The requested endpoint does not exist or has been migrated to a new digital node. Return to our primary command hub below.
        </p>
        <div className="pt-2 flex flex-wrap justify-center gap-4">
          <button
            onClick={() => navigate('home')}
            className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#635BFF] to-[#00D4FF] text-white text-sm font-semibold"
          >
            Return to Home
          </button>
          <button
            onClick={() => navigate('services')}
            className="px-6 py-3.5 rounded-xl bg-[#151D32] border border-white/15 text-white text-sm font-semibold hover:border-[#00D4FF]"
          >
            Explore Services
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 8. MAIN APP SHELL, TOAST NOTIFICATIONS & ROUTE SWITCHER
// ============================================================================

export default function App() {
  const Router = import.meta.env.BASE_URL === '/' ? BrowserRouter : HashRouter;
  return <Router><LazyMotion features={domAnimation}><Site /></LazyMotion></Router>;
}

function Site() {
  const location = useLocation();
  const routerNavigate = useNavigate();
  const route = useMemo(() => resolveRoute(location.pathname), [location.pathname]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [toast, setToast] = useState(null);

  const toastTimer = useRef(null);
  const visitedPath = useRef(null);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event) => setReducedMotion(event.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (visitedPath.current === location.pathname) return;
    const previousPath = visitedPath.current;
    visitedPath.current = location.pathname;
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
    else window.scrollTo({ top: 0, behavior: 'instant' });
    if (previousPath) document.getElementById('main-content')?.focus({ preventScroll: true });
  }, [location.pathname, location.hash]);

  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  const navigate = (page, param = null) => {
    const path = (ROUTE_PATHS[page] ?? '/404').replace(':id', encodeURIComponent(param ?? ''));
    if (path === location.pathname && !location.hash) window.scrollTo({ top: 0, behavior: 'instant' });
    else routerNavigate(path);
  };

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => {
      setToast(null);
    }, 4200);
  };

  const contextValue = useMemo(
    () => ({
      route,
      navigate,
      searchOpen,
      openSearch: () => setSearchOpen(true),
      closeSearch: () => setSearchOpen(false),
      reducedMotion,
      setReducedMotion,
      showToast,
    }),
    [route, searchOpen, reducedMotion, routerNavigate, location.pathname, location.hash]
  );

  const renderPage = () => {
    switch (route.page) {
      case 'home':
        return <HomePage />;
      case 'about':
        return <AboutPage />;
      case 'services':
        return <ServicesOverviewPage />;
      case 'service-detail':
        return SERVICES_DATA.some((item) => item.slug === route.param) ? <ServiceDetailPage slug={route.param} /> : <NotFoundPage />;
      case 'service-demo': {
        const service = SERVICES_DATA.find((item) => item.slug === route.param);
        return service ? <Suspense fallback={<div className="world-section pt-28" role="status">Opening demo…</div>}>
          <Exhibition service={service} reduced={reducedMotion} />
        </Suspense> : <NotFoundPage />;
      }
      case 'industries':
        return <IndustriesPage />;
      case 'portfolio':
        return <PortfolioPage />;
      case 'case-study':
        return PORTFOLIO_PROJECTS.some((item) => item.id === route.param) ? <CaseStudyDetailPage projectId={route.param} /> : <NotFoundPage />;
      case 'technologies':
        return <TechnologiesPage />;
      case 'process':
        return <ProcessPage />;
      case 'careers':
        return <CareersPage />;
      case 'blog':
        return <BlogPage />;
      case 'blog-detail':
        return BLOG_POSTS.some((item) => item.id === route.param) ? <BlogDetailPage postId={route.param} /> : <NotFoundPage />;
      case 'contact':
        return <ContactPage />;
      case 'privacy':
        return <PrivacyPolicyPage />;
      case 'terms':
        return <TermsPage />;
      case '404':
      default:
        return <NotFoundPage />;
    }
  };

  return (
    <AppContext.Provider value={contextValue}>
      <div data-motion={reducedMotion ? "off" : "on"} className="world-site min-h-screen bg-[#050711] text-white font-sans antialiased selection:bg-[#635BFF] selection:text-white flex flex-col">
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Navbar />
        <CursorAccent reduced={reducedMotion} />
        <GlobalSearchModal />

        <main id="main-content" tabIndex={-1} className="flex-1">
          <m.div key={location.pathname} initial={reducedMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: reducedMotion ? 0 : .27 }}>
            {renderPage()}
          </m.div>
        </main>

        <Footer />

        {/* Toast Notification */}
        {toast && (
          <div
            role="status"
            className={`fixed bottom-6 right-6 z-50 max-w-sm px-5 py-4 rounded-2xl border backdrop-blur-xl shadow-2xl flex items-center gap-3 ${
              toast.type === 'error'
                ? 'bg-[#151D32]/95 border-red-500/50 text-white'
                : 'bg-[#151D32]/95 border-[#00D4FF]/60 text-white'
            }`}
          >
            <CheckCircle2
              className={`w-5 h-5 shrink-0 ${
                toast.type === 'error' ? 'text-red-400' : 'text-[#00D4FF]'
              }`}
            />
            <span className="text-xs sm:text-sm font-medium leading-snug">{toast.message}</span>
          </div>
        )}
      </div>
    </AppContext.Provider>
  );
}