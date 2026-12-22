import { getCompletedYears } from '../utils/experience';

const roleStartDate = new Date(2024, 11, 1);
const experienceYears = getCompletedYears(roleStartDate);
const experienceYearsText = `${experienceYears} ${experienceYears === 1 ? 'year' : 'years'}`;

export const PROFILE = {
  name: 'Ashford Rebelo',
  shortMark: 'AR',
  role: 'Generative AI Engineer',
  officialDesignation: 'System Engineer',
  company: 'Tata Consultancy Services',
  experienceDuration: `~${experienceYearsText}`,
  startPeriod: 'Dec 2024 — Present',
  email: 'ashfordrebelo369@gmail.com',
  phone: '+91 7038074943',
  phoneHref: 'tel:+917038074943',
  github: 'https://github.com/AshfordR',
  githubHandle: 'github.com/AshfordR',
  linkedin: 'https://www.linkedin.com/in/ashford-rebelo-7393931bb',
  photo: `${import.meta.env.BASE_URL}ashford_photo.png`,
  resume: `${import.meta.env.BASE_URL}resume/Ashford_rebelo_resume.pdf`,
  specLedger: [
    {
      label: 'Current Role',
      value: 'Generative AI Engineer · System Engineer, TCS',
    },
    {
      label: 'Primary Focus',
      value: 'LLMs, Agentic AI, RAG & Enterprise Search',
    },
    {
      label: 'Core Stack',
      value: 'Python, FastAPI, LangGraph, Apache Solr',
    },
    {
      label: 'Data & Vectors',
      value: 'PostgreSQL, FAISS, ChromaDB',
    },
  ],
};

export const NAV_ITEMS = [
  { id: 'about', index: '01', label: 'About' },
  { id: 'experience', index: '02', label: 'Experience' },
  { id: 'projects', index: '03', label: 'Projects' },
  { id: 'skills', index: '04', label: 'Skills' },
  { id: 'education', index: '05', label: 'Education' },
  { id: 'awards', index: '06', label: 'Recognition' },
  { id: 'contact', index: '07', label: 'Contact' },
];

export const ABOUT = {
  index: '01',
  label: 'About',
  heading: 'Building reliable AI behind the interface.',
  paragraphs: [
    `I am a Generative AI Engineer with approximately ${experienceYearsText} of hands-on experience designing and shipping enterprise-scale AI applications built around Large Language Models (LLMs), Agentic AI, and Retrieval-Augmented Generation (RAG).`,
    'My day-to-day engineering sits where probabilistic models meet production backend discipline — Python, LangGraph, FastAPI, Apache Solr, PostgreSQL, and vector databases — turning ambiguous natural-language requests into structured, observable, and dependable systems.',
  ],
  note: 'Currently focused on multi-agent orchestration, enterprise retrieval pipelines, and multi-provider LLM architecture within production environments.',
  facts: [
    {
      figure: `~${experienceYears} yrs`,
      caption: 'Production GenAI engineering',
      sub: 'Dec 2024 — Present',
    },
    {
      figure: '9.09',
      caption: 'B.E. Computer Engineering CGPA',
      sub: 'Scale of 10.0',
    },
    {
      figure: '06',
      caption: 'TCS professional awards',
      sub: 'Across 2025 — 2026',
    },
  ],
};

export const EXPERIENCE = {
  index: '02',
  label: 'Experience',
  heading: 'Where I’ve contributed.',
  entries: [
    {
      id: 'tcs',
      period: 'Dec 2024 — Present',
      duration: `Approx. ${experienceYearsText}`,
      projectRole: 'Generative AI Engineer',
      officialDesignation: 'System Engineer',
      company: 'Tata Consultancy Services',
      client: 'Cisco',
      summary:
        'Contributing to enterprise Generative AI and conversational search systems, focusing on multi-agent orchestration, backend API reliability, retrieval quality, and production observability.',
      highlights: [
        'Designed enterprise-grade Agentic AI workflows using LangGraph for intent understanding, entity extraction, validation, and structured insight generation.',
        'Built scalable FastAPI backend services powering LLM applications, RAG pipelines, and conversational AI over REST APIs.',
        'Developed Natural Language → Structured Metadata Filter pipelines for Apache Solr to ground enterprise search queries.',
        'Integrated OpenAI GPT, Anthropic Claude, and Google Gemini through a unified multi-provider architecture supporting runtime model selection.',
        'Optimized production AI workloads with asynchronous Python, PostgreSQL, vector databases, caching, and end-to-end observability tooling.',
      ],
      stack: [
        'Python',
        'FastAPI',
        'LangGraph',
        'OpenAI GPT',
        'Anthropic Claude',
        'Google Gemini',
        'Apache Solr',
        'PostgreSQL',
        'AsyncIO',
        'Observability',
      ],
    },
    {
      id: 'haztech',
      period: 'Oct 2024 — Dec 2024',
      duration: 'Internship',
      projectRole: 'AI/ML Developer Intern',
      officialDesignation: null,
      company: 'Haztech',
      client: null,
      summary:
        'Built and shipped an end-to-end computer vision and mobile deployment workflow for real-time video-based emotion classification.',
      highlights: [
        'Developed an end-to-end dog emotion classification system combining a Flask inference backend, Flutter mobile client, and Docker containerization.',
        'Deployed the containerized application on a Hostinger VPS to support real-time video-based emotion detection.',
      ],
      stack: ['Machine Learning', 'Flask', 'Flutter', 'Docker', 'Hostinger VPS'],
    },
  ],
};

export const PROJECT_FILTERS = [
  { id: 'all', label: 'All Work' },
  { id: 'enterprise', label: 'Enterprise AI' },
  { id: 'data', label: 'Backend & Data' },
  { id: 'ml', label: 'Applied ML' },
  { id: 'frontend', label: 'Frontend & UI' },
];

export const PROJECTS = [
  {
    id: 'enterprise-genai',
    code: 'CS—01',
    category: 'enterprise',
    categoryLabel: 'Enterprise AI · Production',
    title: 'Enterprise GenAI Systems',
    context: 'Tata Consultancy Services · Client: Cisco',
    layout: 'featured-flow',
    problem:
      'Enterprise users needed to query complex information landscapes and generate validated insights through natural language, without relying on rigid manual filter syntax or locking the platform to a single LLM vendor.',
    approach:
      'Structured as multi-step Agentic AI workflows in LangGraph combining intent understanding, entity extraction, validation, and Natural Language → Structured Metadata Filter generation for Apache Solr, exposed via asynchronous FastAPI services with runtime switching across OpenAI GPT, Anthropic Claude, and Google Gemini.',
    contribution:
      'Designed core LangGraph workflow stages, built FastAPI REST endpoints for RAG and conversational experiences, developed the Solr metadata filter pipeline, implemented multi-provider LLM routing, and supported production tuning with PostgreSQL, caching, and observability tooling.',
    stack: ['LangGraph', 'RAG', 'FastAPI', 'Apache Solr', 'PostgreSQL', 'OpenAI GPT', 'Claude', 'Gemini'],
    linkNote: 'Proprietary enterprise engagement — no public repository available.',
    flowSteps: [
      { step: '01', label: 'Query Intake', detail: 'Natural language via FastAPI' },
      { step: '02', label: 'LangGraph Agents', detail: 'Intent, entities & validation' },
      { step: '03', label: 'Retrieval Layer', detail: 'Solr filters & vector search' },
      { step: '04', label: 'LLM Router', detail: 'GPT / Claude / Gemini' },
      { step: '05', label: 'Output & Trace', detail: 'Validated insight & telemetry' },
    ],
    flowCaption: 'Conceptual workflow overview reflecting engineering scope — no confidential implementation details.',
  },
  {
    id: 'excel-postgres-migration',
    code: 'CS—02',
    category: 'data',
    categoryLabel: 'Backend & Data Tooling',
    title: 'Excel → PostgreSQL Data Migration Tool',
    context: 'Independent Engineering Tool',
    layout: 'split-left-spec',
    problem:
      'Moving spreadsheet data manually into relational PostgreSQL tables introduces formatting mismatches, partial imports, and silent data corruption when schema constraints are violated.',
    approach:
      'Engineered a Python migration utility powered by openpyxl to parse workbook data, validate rows and types against target schema expectations prior to loading, and surface clear error handling for structured imports.',
    contribution:
      'Built the end-to-end Python ingestion pipeline, schema validation checks, structured error handling, and PostgreSQL import workflow for reliable repeatable migrations.',
    stack: ['Python', 'openpyxl', 'PostgreSQL', 'Schema Validation'],
    repositoryUrl: 'https://github.com/AshfordR/Excel-to-PostgreSQL-Data-Migration',
    linkNote: 'View source repository',
    pipeline: [
      { label: 'Input', value: 'Excel Workbooks (.xlsx)' },
      { label: 'Parser', value: 'openpyxl' },
      { label: 'Safeguards', value: 'Schema validation & error handling' },
      { label: 'Target', value: 'PostgreSQL relational tables' },
    ],
  },
  {
    id: 'dog-emotion-classification',
    code: 'CS—03',
    category: 'ml',
    categoryLabel: 'Applied ML · Full-Stack Deployment',
    title: 'Dog Emotion Classification',
    context: 'Haztech · AI/ML Internship',
    layout: 'split-right-spec',
    problem:
      'Translating an emotion classification model into a usable, real-time video application requires bridging model serving, mobile interaction, reproducible packaging, and stable remote hosting.',
    approach:
      'Packaged the inference service behind a Flask API inside Docker containers, paired with a Flutter frontend to capture and surface real-time video-based predictions, and deployed the stack on a Hostinger VPS.',
    contribution:
      'Developed the end-to-end pipeline connecting model inference, Flask backend integration, Flutter application wiring, Docker containerization, and VPS deployment.',
    stack: ['Machine Learning', 'Flask', 'Flutter', 'Docker', 'Hostinger VPS'],
    repositoryUrl: 'https://github.com/AshfordR/Dog-Emotion-Classification-Complete',
    linkNote: 'View source repository',
    deploymentSpecs: [
      { label: 'Client Interface', value: 'Flutter mobile application' },
      { label: 'Inference Service', value: 'Flask API' },
      { label: 'Packaging', value: 'Docker containers' },
      { label: 'Hosting', value: 'Hostinger VPS' },
      { label: 'Input Mode', value: 'Real-time video classification' },
    ],
  },
  {
    id: 'yoga-pose-detection-ui',
    code: 'CS—04',
    category: 'frontend',
    categoryLabel: 'Frontend · UI Prototype',
    title: 'Yoga Pose Detection and Correction UI',
    context: 'College team project · 1st place, intra-class competition',
    layout: 'split-right-spec',
    problem:
      'The project explores a web interface for a yoga fitness experience, with separate entry points for pose detection and pose correction.',
    approach:
      'Created a responsive Next.js interface using React, TypeScript, and Tailwind CSS. The public repository shows the UI and navigation entry points; pose-estimation and correction logic are not present in the accessible source, so this entry describes the frontend prototype only.',
    contribution:
      'Developed as a college team project that received 1st place in an intra-class competition.',
    stack: ['Next.js 15', 'React', 'TypeScript', 'Tailwind CSS'],
    repositoryUrl:
      'https://github.com/AshfordR/Yoga_Pose_Detection_And_Correction_UI_Using_NextJs',
    demoUrl: 'https://yoga-pose-detection-and-correction-ui-using-next-js.vercel.app/',
    deploymentSpecs: [
      { label: 'Framework', value: 'Next.js 15' },
      { label: 'UI', value: 'React · TypeScript' },
      { label: 'Styling', value: 'Tailwind CSS · CSS Modules' },
      { label: 'Recognition', value: '1st place · intra-class competition' },
    ],
  },
];

export const SKILLS = {
  index: '04',
  label: 'Technical Skills',
  heading: 'Tools I work with in production.',
  groups: [
    {
      index: '01',
      title: 'Generative AI & Agentic Systems',
      items: ['LangGraph', 'LangChain', 'Retrieval-Augmented Generation (RAG)', 'Prompt Engineering', 'Model Context Protocol (MCP)'],
    },
    {
      index: '02',
      title: 'Large Language Models',
      items: ['OpenAI GPT', 'Anthropic Claude', 'Google Gemini', 'Multi-provider runtime selection'],
    },
    {
      index: '03',
      title: 'Backend Engineering & APIs',
      items: ['Python', 'FastAPI', 'REST APIs', 'AsyncIO', 'Flask'],
    },
    {
      index: '04',
      title: 'Enterprise Search & Databases',
      items: ['Apache Solr', 'Metadata Filtering', 'PostgreSQL', 'SQL'],
    },
    {
      index: '05',
      title: 'Vector Databases',
      items: ['FAISS', 'ChromaDB'],
    },
    {
      index: '06',
      title: 'Languages',
      items: ['Python', 'SQL', 'Java'],
    },
    {
      index: '07',
      title: 'Cloud & DevOps',
      items: ['AWS', 'Docker', 'Git', 'Jenkins'],
    },
    {
      index: '08',
      title: 'Observability & Supporting Tools',
      items: ['Langfuse', 'OpenTelemetry', 'Jaeger', 'Splunk', 'openpyxl', 'Flutter'],
    },
  ],
};

export const EDUCATION = {
  index: '05',
  label: 'Education',
  period: 'Oct 2020 — Jun 2024',
  degree: 'Bachelor of Engineering',
  field: 'Computer Engineering',
  institution: 'Padre Conceicao College of Engineering, Verna',
  cgpa: '9.09',
  scale: '10',
  hobbies: [
    { name: 'Football' },
    { name: 'Volleyball', note: 'Represented my college at inter-college level' },
  ],
};

export const AWARDS = {
  index: '06',
  label: 'Recognition',
  heading: 'Professional awards.',
  items: [
    {
      index: '01',
      title: 'Technical Excellence Award',
      organization: 'Tata Consultancy Services',
      date: 'Nov 2026',
      description:
        'Recognized for outstanding technical contributions, dedication, and commitment to delivering excellence.',
    },
    {
      index: '02',
      title: 'Innovation Superstar Award',
      organization: 'Tata Consultancy Services',
      date: 'Sep 2026',
      description:
        'Recognized for outstanding contributions to Tata Consultancy Services. This award celebrates innovation, meaningful problem-solving, and impactful technology solutions.',
    },
    {
      index: '03',
      title: 'Star of the Quarter Award',
      organization: 'Tata Consultancy Services',
      date: 'Apr 2026',
      description:
        'Recognized for contributions to enterprise AI initiatives involving LLM integrations, prompt engineering, AI backend services, and scalable GenAI solutions.',
    },
    {
      index: '04',
      title: 'Innovation Spark Award',
      organization: 'Tata Consultancy Services',
      date: 'Mar 2026',
      description:
        'Recognized for innovative contributions to enterprise AI and agentic AI solutions involving LangGraph orchestration and RAG architectures.',
    },
    {
      index: '05',
      title: 'Applause Award',
      organization: 'Tata Consultancy Services',
      date: 'Nov 2025',
      description:
        'Recognized for outstanding contribution and commitment towards organizational initiatives at Tata Consultancy Services.',
    },
    {
      index: '06',
      title: 'On The Spot Award',
      organization: 'Tata Consultancy Services',
      date: 'Jul 2025',
      description:
        'Recognized for outstanding contributions, dedication, commitment, and positive impact on the organization.',
    },
  ],
};

export const CONTACT = {
  index: '07',
  label: 'Contact',
  heading: 'Open to conversations on applied AI and backend systems.',
  subcopy:
    'If you are hiring for a Generative AI, Agentic AI, or Python backend engineering role — or want to discuss a technical problem — feel free to reach out directly.',
};
