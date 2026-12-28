import ppvfraLogo from '../assets/ppvfra.png';
import ticaLogo from '../assets/tica.png';
import intelLogo from '../assets/intel.png';
import pcLogo from '../assets/PC-logo.png';
import nourDarkLogo from '../assets/nour-logo-dark.png';
import nourCardLogo from '../assets/nour-logo-1.jpeg';
import akalLogo from '../assets/akallogo.png';
import trackzioLogo from '../assets/trackzio-logo.png';
import antiqzyLogo from '../assets/antiqzy-logo.png';
import rockzyLogo from '../assets/rockzy-logo.png';
import insectoLogo from '../assets/insecto-logo.png';

import {
  faBrain,
  faCode,
  faServer,
  faLayerGroup,
  faDatabase,
  faCloudArrowUp,
  faMagnifyingGlassChart,
  faWandMagicSparkles,
} from '@fortawesome/free-solid-svg-icons';
import { faReact } from '@fortawesome/free-brands-svg-icons';

export const PROFILE = {
  name: 'Chitvan Singhal',
  initials: 'CS',
  brandHandle: 'chitvan.dev',
  designation: 'Full-Stack Software Engineer & AI Engineer',
  roles: [
    'AI Pipeline Architect',
    'Full-Stack Systems Engineer',
    'Vector Search & LLM Engineer',
    'Backend & Cloud Specialist',
  ],
  statusText: 'Shipping production AI systems @ Trackzio',
  location: 'Remote · India',
  summary:
    'Software and AI engineer with 4+ years of experience building end-to-end backend architectures, production AI pipelines, and scalable web applications. Focused on Node.js, Python, vector search (Qdrant, ChromaDB), and resilient multi-cloud deployments across AWS and GCP.',
  email: 'singhalchitvan5@gmail.com',
  // Optional: paste a Formspree (https://formspree.io/f/XXXX) URL to enable direct in-page sending on GitHub Pages.
  contactFormEndpoint: '',
  phone: '+91-9718886394',
  phoneHref: '+919718886394',
  socials: {
    github: 'https://github.com/Chitvan-SoftDev',
    linkedin: 'https://in.linkedin.com/in/chitvan-singhal-26550b198',
  },
  highlights: [
    {
      value: '4+',
      unit: 'yrs',
      label: 'Production engineering',
      detail: 'AI, backend & full-stack systems',
    },
    {
      value: '55%→90%',
      unit: '',
      label: 'Pipeline efficiency',
      detail: 'On unknown datasets at Trackzio',
    },
    {
      value: '5+',
      unit: 'apps',
      label: 'Concurrent AI backends',
      detail: 'Scraping to GCP/AWS production',
    },
    {
      value: '500+',
      unit: 'DSA',
      label: 'Challenges solved',
      detail: '5-star HackerRank rating',
    },
  ],
  manifest: {
    name: 'Chitvan Singhal',
    role: 'Full-Stack & AI Engineer',
    experience: '4+ years',
    currently: 'Trackzio (Nov 2025 - Present)',
    ai_stack: ['LLMs', 'CNNs', 'DINOv2', 'Vertex AI', 'Qdrant', 'ChromaDB'],
    core_stack: ['Node.js', 'Python', 'React', 'Angular', 'TypeScript', 'Java'],
    data_cloud: ['MongoDB', 'PostgreSQL', 'MySQL', 'DynamoDB', 'Docker', 'AWS', 'GCP'],
    benchmarks: {
      insecto_pipeline: '55% -> 90% on unknown datasets',
      akal_api_latency: '-30% response time',
      nour_performance: '+20% app performance',
      dsa_solved: '500+ (5-star HackerRank)',
    },
  },
  benchmarks: [
    {
      label: 'Insecto AI Pipeline Efficiency',
      context: 'Unknown dataset generalization (Trackzio)',
      before: 55,
      after: 90,
      metric: '55% → 90%',
      tone: 'cyan',
    },
    {
      label: 'REST API Response Time Reduction',
      context: 'Node.js + AWS DynamoDB (Akal Info)',
      before: 100,
      after: 70,
      metric: '30% faster',
      tone: 'indigo',
    },
    {
      label: 'E-Commerce Platform Performance',
      context: 'Query & code optimization (Nour Beauty)',
      before: 80,
      after: 100,
      metric: '+20% faster',
      tone: 'emerald',
    },
    {
      label: 'Algorithmic Problem Solving',
      context: 'OOP & DSA mastery (5-star HackerRank)',
      before: 0,
      after: 92,
      metric: '500+ solved',
      tone: 'violet',
    },
  ],
};

export const EXPERTISE = [
  {
    id: 'ai-ml',
    index: '01',
    title: 'AI & ML Engineering',
    tagline: 'Research-to-production inference pipelines',
    description:
      'Architecting end-to-end AI workflows from raw data scraping through production inference. Integrating foundation and vision models (LLMs, CNNs, DINOv2, Vertex AI) with high-recall vector search engines (Qdrant, ChromaDB) to power intelligent, real-world products.',
    icon: faBrain,
    accent: 'cyan',
    capabilities: ['LLMs', 'DINOv2', 'CNNs', 'Vertex AI', 'Qdrant', 'ChromaDB'],
    metric: '55% → 90% pipeline efficiency',
  },
  {
    id: 'backend-cloud',
    index: '02',
    title: 'Backend & Cloud Systems',
    tagline: 'Concurrent APIs & resilient deployments',
    description:
      'Designing secure, low-latency RESTful APIs and data models across MongoDB, PostgreSQL, MySQL, and AWS DynamoDB. Orchestrating concurrent Node.js, Python, and Java/Spring services with Docker across AWS and GCP for high availability.',
    icon: faServer,
    accent: 'indigo',
    capabilities: ['Node.js', 'Python', 'Express', 'Django', 'Spring', 'Docker', 'AWS', 'GCP'],
    metric: '5+ concurrent AI apps live',
  },
  {
    id: 'frontend-dev',
    index: '03',
    title: 'Frontend Engineering',
    tagline: 'Responsive, intuitive single-page apps',
    description:
      'Building crisp, accessible interfaces in React and Angular with TypeScript. Translating complex technical workflows and e-commerce requirements into fast, maintainable web experiences across desktop and mobile.',
    icon: faReact,
    accent: 'violet',
    capabilities: ['React', 'Angular', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3'],
    metric: '+20% performance optimized',
  },
  {
    id: 'software-dsa',
    index: '04',
    title: 'Software Craft & DSA',
    tagline: 'Analytical engineering fundamentals',
    description:
      'Grounded in Object-Oriented Programming (OOP), Data Structures & Algorithms (DSA), and secure coding practices. Backed by solving 500+ algorithmic challenges and earning a 5-star HackerRank rating.',
    icon: faCode,
    accent: 'emerald',
    capabilities: ['OOP', 'DSA', 'REST Design', 'Security', 'System Optimization'],
    metric: '500+ problems · 5★ HackerRank',
  },
];

export const PIPELINE_STAGES = [
  {
    id: 'ingest',
    step: '01',
    shortTitle: 'Data Ingestion',
    title: 'Automated Scraping & Telemetry Ingestion',
    icon: faDatabase,
    stack: ['Python', 'Django', 'MongoDB', 'Custom Scrapers'],
    summary:
      'Every AI and automation system begins with clean, structured data. Built custom scraping pipelines for mobile identification apps at Trackzio and automated metrics collectors for processor evaluation at Intel.',
    deliverables: [
      'Lifecycle ownership from raw dataset collection to production storage',
      'Automated diffing, update notifications, and structured ingestion workflows',
      'Clean relational and document schemas tuned for fast downstream reads',
    ],
    relatedProjects: ['rockzy', 'bkc-automation', 'cqp-automation'],
  },
  {
    id: 'models',
    step: '02',
    shortTitle: 'Model Inference',
    title: 'Vision, CNN & LLM Orchestration',
    icon: faWandMagicSparkles,
    stack: ['DINOv2', 'CNNs', 'LLMs', 'Vertex AI'],
    summary:
      'Bridging modern ML models into user-facing mobile products. Combined DINOv2 embeddings and Convolutional Neural Networks for visual recognition with Vertex AI-powered conversational assistance.',
    deliverables: [
      'Integrated DINOv2 visual representations for fine-grained antique identification',
      'Deployed CNN-backed inference flows for mineral and rock classification',
      'Added Vertex AI chatbot experiences directly alongside visual search results',
    ],
    relatedProjects: ['antiqzy', 'rockzy', 'insecto-ai'],
  },
  {
    id: 'vectors',
    step: '03',
    shortTitle: 'Vector Search',
    title: 'High-Performance Vector Retrieval',
    icon: faMagnifyingGlassChart,
    stack: ['Qdrant', 'ChromaDB', 'Embedding Search'],
    summary:
      'Moving beyond brittle exact matching with semantic similarity retrieval. Tuned vector database indexing and query pipelines to generalize reliably on unseen, real-world user uploads.',
    deliverables: [
      'Architected Qdrant and ChromaDB vector search indices for low-latency lookup',
      'Optimized Insecto AI pipeline efficiency from 55% to 90% on unknown datasets',
      'Designed retrieval layers able to scale concurrently across multiple apps',
    ],
    relatedProjects: ['antiqzy', 'insecto-ai', 'rockzy'],
  },
  {
    id: 'deploy',
    step: '04',
    shortTitle: 'API & Cloud',
    title: 'Concurrent APIs & Multi-Cloud Operations',
    icon: faCloudArrowUp,
    stack: ['Node.js', 'Express', 'Docker', 'AWS', 'GCP'],
    summary:
      'Production-hardening AI and web backends with containerized cloud deployments, query optimization, and fault-tolerant REST APIs built to serve live mobile and e-commerce traffic.',
    deliverables: [
      'Operating 5+ parallel AI mobile app backends simultaneously across AWS & GCP',
      'Reduced Node.js + DynamoDB API response times by 30% at Akal Info Systems',
      'Containerized workloads with Docker for consistent, resilient environments',
    ],
    relatedProjects: ['antiqzy', 'rockzy', 'nour', 'tica'],
  },
];

export const PROJECTS = [
  {
    id: 'antiqzy',
    title: 'Antiqzy: AI Antique Identifier',
    shortTitle: 'Antiqzy',
    company: 'Trackzio',
    category: 'AI & ML',
    featured: true,
    badge: 'Live on Google Play',
    summary:
      'Complete backend architecture for a live AI antique marketplace app combining DINOv2 visual embeddings, Qdrant vector search, and a Vertex AI conversational assistant on GCP.',
    description:
      'Engineered the complete backend architecture for a live AI-driven marketplace app. Developed a high-performance identification pipeline utilizing DINOv2 and Qdrant for vector search. Built scalable RESTful APIs with Node.js and Express, integrated Vertex AI for advanced chatbot functionality, and deployed the full system on GCP with MongoDB for robust data management.',
    highlights: [
      'Built end-to-end visual antique identification using DINOv2 + Qdrant vector search.',
      'Integrated Vertex AI for contextual chatbot interactions inside the live mobile app.',
      'Designed scalable Node.js, Express, and MongoDB REST APIs deployed on GCP.',
    ],
    architecture: 'Mobile Client → Node.js / Express API → DINOv2 Embeddings → Qdrant Vector Search + Vertex AI → MongoDB (GCP)',
    image: antiqzyLogo,
    mediaStyle: 'app-icon',
    mediaTone: 'amber',
    url: 'https://play.google.com/store/apps/details?id=com.trackzio.antiquevintage',
    urlLabel: 'View on Google Play',
    tech: ['DINOv2', 'Qdrant', 'Vertex AI', 'Node.js', 'Express', 'MongoDB', 'GCP'],
    metric: 'DINOv2 + Qdrant + Vertex AI',
  },
  {
    id: 'rockzy',
    title: 'Rockzy: AI Rock Identifier',
    shortTitle: 'Rockzy',
    company: 'Trackzio',
    category: 'AI & ML',
    featured: true,
    badge: 'Live on Google Play',
    summary:
      'Full-lifecycle backend infrastructure for an AI mineral and rock identification app — from custom data scraping and CNN pipelines to resilient GCP production deployment.',
    description:
      'Engineered the complete backend infrastructure for a live AI-powered mobile app, managing the full lifecycle from custom data scraping to production deployment. Developed a high-performance identification pipeline integrating Convolutional Neural Networks (CNNs) and vector search. Built scalable RESTful APIs with Node.js and deployed the resilient system on GCP.',
    highlights: [
      'Owned the full pipeline lifecycle from custom data scraping through production release.',
      'Combined CNN classification models with vector similarity search for rock identification.',
      'Delivered resilient Node.js REST APIs deployed and maintained on GCP.',
    ],
    architecture: 'Data Scraping Pipeline → CNN Feature Extraction → Vector Search → Node.js REST API → GCP Production',
    image: rockzyLogo,
    mediaStyle: 'app-icon',
    mediaTone: 'cobalt',
    url: 'https://play.google.com/store/apps/details?id=com.trackzio.minerals',
    urlLabel: 'View on Google Play',
    tech: ['CNNs', 'Vector Search', 'Python', 'Node.js', 'Data Scraping', 'GCP'],
    metric: 'End-to-end scraping → GCP',
  },
  {
    id: 'insecto-ai',
    title: 'Insecto AI: Bug Identifier',
    shortTitle: 'Insecto AI',
    company: 'Trackzio',
    category: 'AI & ML',
    featured: true,
    badge: 'Live on Google Play',
    summary:
      'AI-driven insect identification backend leveraging ChromaDB and Qdrant vector databases — lifting pipeline efficiency from 55% to 90% on unknown datasets.',
    description:
      'Engineered the backend architecture for an AI-driven mobile app. Integrated advanced machine learning models and leveraged vector databases (ChromaDB, Qdrant) for high-performance search, successfully optimizing the identification pipeline efficiency from 55% to 90% on unknown datasets. Designed and deployed robust RESTful APIs using Node.js for seamless scalability.',
    highlights: [
      'Optimized identification pipeline efficiency from 55% to 90% on unknown datasets.',
      'Leveraged ChromaDB and Qdrant vector databases for accurate similarity retrieval.',
      'Built and deployed scalable Node.js RESTful APIs powering live mobile inference.',
    ],
    architecture: 'Mobile Capture → ML Vision Models → ChromaDB / Qdrant Similarity Search → Node.js API',
    image: insectoLogo,
    mediaStyle: 'app-icon',
    mediaTone: 'emerald',
    url: 'https://play.google.com/store/apps/details?id=com.insect.trackzio',
    urlLabel: 'View on Google Play',
    tech: ['LLMs', 'ML Models', 'ChromaDB', 'Qdrant', 'Node.js', 'REST APIs'],
    metric: '55% → 90% efficiency',
  },
  {
    id: 'nour',
    title: 'NOUR Beauty E-Commerce',
    shortTitle: 'NOUR',
    company: 'Nour Beauty',
    category: 'Full-Stack & Web',
    featured: false,
    badge: 'Live Platform',
    summary:
      'Ground-up scalable beauty e-commerce platform combining a React front-end module, PHP (CodeIgniter), Node.js APIs, and MySQL — optimized for +20% faster performance.',
    description:
      'Developed a cutting-edge beauty e-commerce platform. Leveraged React for a key front-end module and PHP (CodeIgniter) for core functionalities to create an intuitive and visually appealing user interface. The back-end, powered by Node.js and SQL, provided a robust and scalable infrastructure for managing product data, user accounts, and order processing.',
    highlights: [
      'Improved application performance by 20% through database query and code optimization.',
      'Implemented secure coding practices to protect against common web vulnerabilities.',
      'Oversaw development delivery while managing a dedicated tech agency internally.',
    ],
    architecture: 'React Module + PHP (CodeIgniter) Storefront → Node.js Services → MySQL',
    image: nourCardLogo,
    mediaStyle: 'full-cover',
    mediaTone: 'crimson',
    url: 'https://www.nour-beauty.com/',
    urlLabel: 'Visit Live Store',
    tech: ['React', 'PHP (CodeIgniter)', 'Node.js', 'MySQL', 'JavaScript', 'CSS3'],
    metric: '+20% app performance',
  },
  {
    id: 'tica',
    title: 'TICA B2B Marketplace',
    shortTitle: 'TICA',
    company: 'Akal Information Systems Ltd',
    category: 'Full-Stack & Web',
    featured: false,
    badge: 'Live Platform',
    summary:
      'Full-stack e-commerce web application built from scratch using Angular and TypeScript, paired with Node.js and AWS for a secure, scalable backend.',
    description:
      'Developed an e-commerce website (TICA) from scratch, leveraging Angular, HTML, CSS, and TypeScript for an engaging user experience, coupled with Node.js and AWS for a scalable and secure backend.',
    highlights: [
      'Engineered responsive single-page storefront UX with Angular and TypeScript.',
      'Built Node.js backend APIs backed by AWS infrastructure.',
      'Part of API optimization efforts reducing response times by 30% on Node.js + DynamoDB.',
    ],
    architecture: 'Angular SPA (TypeScript) → Node.js REST API → AWS Cloud Services',
    image: ticaLogo,
    mediaStyle: 'invert-dark',
    mediaTone: 'slate',
    url: 'https://shop.tica.nl/',
    urlLabel: 'Visit TICA Shop',
    tech: ['Angular', 'TypeScript', 'Node.js', 'AWS', 'HTML5', 'CSS3'],
    metric: 'Built from scratch',
  },
  {
    id: 'ppvfra',
    title: "PPVFRA Official Portal",
    shortTitle: 'PPVFRA',
    company: 'Akal Information Systems Ltd',
    category: 'Full-Stack & Web',
    featured: false,
    badge: 'Gov Portal',
    summary:
      "Revamped the official web portal for the Protection of Plant Varieties and Farmers' Rights Authority, backed by Java, Spring, and PostgreSQL.",
    description:
      "Revamped the official website of the Protection of Plant Varieties and Farmers' Rights Authority (PPVFRA), utilizing HTML, CSS, and JavaScript to create an informative and accessible platform, supported by Java, Spring, and PostgreSQL for robust data management.",
    highlights: [
      'Modernized public information accessibility and layout across desktop and mobile.',
      'Collaborated on secure Java & Spring backend services with PostgreSQL.',
      'Delivered reliable data management for a national government authority website.',
    ],
    architecture: 'Accessible HTML/CSS/JS Frontend → Java & Spring Services → PostgreSQL',
    image: ppvfraLogo,
    mediaStyle: 'light-badge',
    mediaTone: 'emerald',
    url: 'https://plantauthority.gov.in/',
    urlLabel: 'Visit Official Portal',
    tech: ['Java', 'Spring', 'PostgreSQL', 'HTML5', 'CSS3', 'JavaScript'],
    metric: 'Public sector revamp',
  },
  {
    id: 'bkc-automation',
    title: 'BKC Build Automation Tool',
    shortTitle: 'BKC Automation',
    company: 'Intel Corporation',
    category: 'Automation',
    featured: false,
    badge: 'Internal Tool',
    summary:
      'Internal engineering automation tool at Intel that identifies build differences and automatically requests updates from owners using Angular, Python, Django, and MongoDB.',
    description:
      'Streamlined manual workflows by creating an automation tool (BKC Automation) using Angular, HTML, CSS, TypeScript, Python, Django, and MongoDB. This tool automates tasks like identifying build differences and requesting updates from owners, streamlining the build process.',
    highlights: [
      'Automated cross-build diff detection and owner update requests.',
      'Built intuitive Angular + TypeScript interface for engineering workflows.',
      'Powered fast backend data manipulation via Python, Django, and MongoDB.',
    ],
    architecture: 'Angular UI (TypeScript) → Python / Django Backend → MongoDB',
    image: intelLogo,
    mediaStyle: 'light-badge',
    mediaTone: 'blue',
    url: null,
    urlLabel: null,
    tech: ['Angular', 'TypeScript', 'Python', 'Django', 'MongoDB'],
    metric: 'Build diff automation',
  },
  {
    id: 'cqp-automation',
    title: 'CQP Metrics Automation',
    shortTitle: 'CQP Automation',
    company: 'Intel Corporation',
    category: 'Automation',
    featured: false,
    badge: 'Internal Tool',
    summary:
      'Automated telemetry collector extracting performance metrics from platforms like Microsoft Teams and Netflix to support Intel processor evaluation.',
    description:
      'Developed a comprehensive automation tool (CQP Automation) leveraging HTML, CSS, JavaScript, Python, and Django to automatically collect data metrics from platforms like Microsoft Teams and Netflix, enabling performance evaluation of Intel processors.',
    highlights: [
      'Automated real-world workload metric collection from Microsoft Teams and Netflix.',
      'Enabled repeatable performance benchmarking for Intel processor evaluation.',
      'Delivered web dashboarding and backend processing using Python and Django.',
    ],
    architecture: 'Automated Platform Collectors → Python / Django Processing → Evaluation Dashboard',
    image: intelLogo,
    mediaStyle: 'light-badge',
    mediaTone: 'blue',
    url: null,
    urlLabel: null,
    tech: ['Python', 'Django', 'JavaScript', 'HTML5', 'CSS3'],
    metric: 'Processor benchmarking',
  },
  {
    id: 'nados',
    title: 'Nados Social Collaboration',
    shortTitle: 'Nados',
    company: 'Pepcoding Education',
    category: 'Full-Stack & Web',
    featured: false,
    badge: 'EdTech Platform',
    summary:
      'MERN-stack social learning and code collaboration platform built for Pepcoding to enable peer interaction, coding practice, and backend data workflows.',
    description:
      'Developed a social media website (Nados) using the MERN stack (MongoDB, Express.js, React, Node.js) for Pepcoding, enabling student interaction and code collaboration.',
    highlights: [
      'Contributed features and optimization across the official Pepcoding platform (NADOS).',
      'Built backend data processing and storage endpoints using Node.js, Express, and MongoDB.',
      'Collaborated on React UI modules for student code collaboration.',
    ],
    architecture: 'React SPA → Express.js & Node.js API → MongoDB',
    image: pcLogo,
    mediaStyle: 'light-badge',
    mediaTone: 'crimson',
    url: null,
    urlLabel: null,
    tech: ['MongoDB', 'Express.js', 'React', 'Node.js', 'JavaScript'],
    metric: 'MERN stack platform',
  },
];

export const EXPERIENCE = [
  {
    id: 'trackzio',
    company: 'Trackzio',
    role: 'Full Stack Developer',
    tenure: 'Nov 2025 – Present',
    isCurrent: true,
    location: 'Remote',
    website: 'https://www.trackzio.com/',
    logo: trackzioLogo,
    logoStyle: 'dark-native',
    summary:
      'Leading backend and AI pipeline engineering across 5+ concurrent AI-powered mobile applications — from custom data scraping and vector search to GCP/AWS production.',
    highlights: [
      'Engineered and deployed backend infrastructure for 5+ AI-powered mobile apps simultaneously, managing the complete lifecycle from data scraping to production.',
      'Integrated LLMs, CNNs, and DINOv2 into core features, optimizing pipeline efficiency from 55% to 90% on unknown datasets with ChromaDB and Qdrant vector search.',
      'Built robust RESTful APIs using Node.js, Express, and MongoDB to support concurrent traffic across parallel application environments.',
      'Orchestrated deployments and maintained resilient systems using Docker, AWS, and GCP for high availability and performance.',
    ],
    metrics: ['5+ AI apps live', '55% → 90% pipeline efficiency'],
    skills: [
      'Node.js',
      'Express',
      'Python',
      'JavaScript',
      'MongoDB',
      'Docker',
      'AWS',
      'GCP',
      'LLMs',
      'CNNs',
      'DINOv2',
      'Vertex AI',
      'ChromaDB',
      'Qdrant',
    ],
  },
  {
    id: 'nour-beauty',
    company: 'Nour Beauty',
    role: 'Full Stack Developer',
    tenure: 'May 2024 – Nov 2025',
    isCurrent: false,
    location: 'Remote',
    website: 'https://www.nour-beauty.com/',
    logo: nourDarkLogo,
    logoStyle: 'invert-dark',
    summary:
      'Built and scaled a production beauty e-commerce platform from the ground up while managing an internal tech agency inside a product company.',
    highlights: [
      'Played a key role in architecting a scalable e-commerce platform from scratch using PHP (CodeIgniter), React, Node.js, HTML, CSS, JavaScript, and MySQL.',
      'Improved application performance by 20% by optimizing database queries and application code.',
      'Developed and enforced secure coding practices to prevent common web vulnerabilities.',
      'Managed a dedicated tech agency within the product company, overseeing end-to-end software delivery.',
    ],
    metrics: ['+20% app performance', 'Agency delivery lead'],
    skills: ['PHP (CodeIgniter)', 'React', 'Node.js', 'MySQL', 'JavaScript', 'HTML5', 'CSS3'],
  },
  {
    id: 'akal',
    company: 'Akal Information Systems Ltd',
    role: 'Software Developer',
    tenure: 'Jul 2023 – May 2024',
    isCurrent: false,
    location: 'New Delhi, Delhi',
    website: 'https://www.akalinfo.com/',
    logo: akalLogo,
    logoStyle: 'light-badge',
    summary:
      'Delivered full-stack enterprise web apps and high-performance REST APIs across Angular, Node.js, AWS DynamoDB, Java/Spring, and PostgreSQL.',
    highlights: [
      'Built responsive single-page applications (SPAs) with Angular, TypeScript, HTML, CSS, and JavaScript.',
      'Developed and maintained RESTful backend APIs with Node.js and AWS DynamoDB, reducing response times by 30%.',
      'Collaborated on Java, Spring, and PostgreSQL services for scalable and secure backend infrastructure.',
    ],
    metrics: ['30% faster APIs'],
    skills: [
      'Angular',
      'TypeScript',
      'JavaScript',
      'Node.js',
      'AWS DynamoDB',
      'Java',
      'Spring',
      'PostgreSQL',
      'HTML5',
      'CSS3',
    ],
  },
  {
    id: 'intel',
    company: 'Intel Corporation',
    role: 'Software Developer Intern',
    tenure: 'Aug 2022 – Jun 2023',
    isCurrent: false,
    location: 'Remote',
    website: 'https://www.intel.com/content/www/us/en/homepage.html',
    logo: intelLogo,
    logoStyle: 'light-badge',
    summary:
      'Engineered internal developer and processor-evaluation automation tools combining Angular UIs with Python, Django, and MongoDB backends.',
    highlights: [
      'Designed interactive user interfaces with Angular, TypeScript, HTML, CSS, and JavaScript to streamline interaction with automation tools.',
      'Developed backend functionalities with Python, Django, and MongoDB for efficient data manipulation and faster processing speed.',
    ],
    metrics: ['2 automation tools shipped'],
    skills: ['Angular', 'TypeScript', 'JavaScript', 'Node.js', 'Python', 'Django', 'MongoDB', 'HTML5', 'CSS3'],
  },
  {
    id: 'pepcoding',
    company: 'Pepcoding Education (OPC) Pvt. Ltd.',
    role: 'Web Developer Intern',
    tenure: 'Nov 2021 – May 2022',
    isCurrent: false,
    location: 'Noida',
    website: null,
    logo: pcLogo,
    logoStyle: 'light-badge',
    summary:
      'Contributed full-stack MERN development and optimization to Pepcoding’s official student collaboration platform, NADOS.',
    highlights: [
      'Contributed to the optimization and feature set of the official Pepcoding platform (NADOS) using the MERN stack.',
      'Built backend endpoints for efficient data processing and persistence in MongoDB via Express.js and Node.js.',
    ],
    metrics: ['MERN stack'],
    skills: ['MongoDB', 'Express.js', 'React', 'Node.js', 'JavaScript', 'HTML5', 'CSS3'],
  },
];

export const STACK_GROUPS = [
  {
    id: 'ai',
    title: 'AI, Vision & Vector DBs',
    icon: faBrain,
    tone: 'cyan',
    items: ['LLMs', 'DINOv2', 'CNNs', 'Vertex AI', 'Qdrant', 'ChromaDB'],
  },
  {
    id: 'backend',
    title: 'Backend & Frameworks',
    icon: faServer,
    tone: 'indigo',
    items: ['Node.js', 'Express.js', 'Python', 'Django', 'Java', 'Spring', 'PHP (CodeIgniter)', 'REST APIs'],
  },
  {
    id: 'frontend',
    title: 'Frontend & Languages',
    icon: faLayerGroup,
    tone: 'violet',
    items: ['React', 'Angular', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3'],
  },
  {
    id: 'data-cloud',
    title: 'Databases & Cloud',
    icon: faCloudArrowUp,
    tone: 'emerald',
    items: ['MongoDB', 'PostgreSQL', 'MySQL', 'AWS DynamoDB', 'AWS', 'GCP', 'Docker'],
  },
];

export const PROJECT_CATEGORIES = ['All', 'AI & ML', 'Full-Stack & Web', 'Automation'];

export const NAV_ITEMS = [
  { id: 'home', index: '01', label: 'Home' },
  { id: 'expertise', index: '02', label: 'Expertise' },
  { id: 'architecture', index: '03', label: 'AI Flow' },
  { id: 'projects', index: '04', label: 'Work' },
  { id: 'experience', index: '05', label: 'Experience' },
  { id: 'contact', index: '06', label: 'Contact' },
];
