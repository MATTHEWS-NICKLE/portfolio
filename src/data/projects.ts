export interface ProjectItem {
  id: string;
  number: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  status: string;
  shortDescription: string;
  overview: string;
  problemStatement: string;
  proposedSolution: string;
  architectureSummary: string[];
  techStack: string[];
  features: string[];
  contribution: string;
  challengesAndLearning: string;
  githubUrl: string;
  liveDemoUrl?: string;
  accentLabel: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'pulseops',
    number: '01',
    slug: 'pulseops',
    title: 'PulseOps',
    subtitle: 'Intelligent Production Incident Detection & Resolution Platform',
    category: 'AIOps / Observability / Distributed Systems',
    status: 'Full-Stack Platform',
    shortDescription:
      'A production-inspired observability, ML anomaly detection, incident correlation, and root cause investigation platform monitoring distributed FastAPI microservices with live WebSocket updates and an evidence-grounded AI Investigation Assistant.',
    overview:
      'PulseOps monitors distributed microservices, ingests real telemetry and structured JSON logs, detects abnormal behavior using configurable thresholds, rolling statistical Z-scores, and Scikit-learn Isolation Forest models, correlates cascading alerts across a directed service dependency graph, and ranks probable root causes with explainable evidence.',
    problemStatement:
      'In distributed microservice architectures, a single failure such as database lock contention or a payment gateway outage triggers cascading errors and latency spikes across upstream services—flooding teams with alerts without showing what failed first or what to investigate.',
    proposedSolution:
      'Built a modular FastAPI monolith backed by PostgreSQL 16, Redis 7, Celery, Prometheus, and Grafana alongside an interactive React 19 + TypeScript UI featuring live WebSocket incident feeds, React Flow dependency visualization, and an AI Investigation Assistant.',
    architectureSummary: [
      '4 independently runnable FastAPI microservices (user, order, payment, inventory) emitting live metrics & structured logs',
      'FastAPI backend with SQLAlchemy 2.0, Alembic migrations, JWT/bcrypt auth, and WebSockets',
      'Multi-layered anomaly detection: threshold rules, rolling Z-score, and Scikit-learn Isolation Forest',
      'Directed dependency-graph alert correlation and deterministic root cause scoring engine',
      'PostgreSQL 16, Redis 7 / Celery task queue, OpenTelemetry, Prometheus & Grafana monitoring',
    ],
    techStack: [
      'React 19',
      'TypeScript',
      'Tailwind CSS',
      'Python 3.12',
      'FastAPI',
      'PostgreSQL 16',
      'Redis & Celery',
      'Scikit-learn',
      'Prometheus & Grafana',
      'Docker',
    ],
    features: [
      'Real-time telemetry & structured JSON log ingestion across 4 microservices',
      'Threshold, Z-score, and Isolation Forest ML anomaly detection',
      'Cascading alert correlation across directed service dependency graphs',
      'Explainable root cause ranking with temporal & telemetry evidence',
      'Full incident lifecycle (open to closed) with RBAC, audit logs, SLA metrics (TTA/TTR) & CSV export',
      'Live WebSocket dashboard, React Flow topology & AI Investigation Assistant',
    ],
    contribution:
      'Designed and built the full-stack observability platform—spanning the FastAPI backend, ML anomaly detection and root-cause scoring engines, React + TypeScript UI, Docker Compose stack, and Prometheus/Grafana monitoring.',
    challengesAndLearning:
      'Engineered deterministic root-cause scoring across cascading microservice failures using dependency direction, temporal precedence, and log correlation while keeping telemetry updates real-time via WebSockets.',
    githubUrl: 'https://github.com/MATTHEWS-NICKLE/PulseOps',
    accentLabel: 'FastAPI + Isolation Forest + React + Docker',
  },
  {
    id: 'doc-converter',
    number: '02',
    slug: 'privacy-first-document-converter',
    title: 'DocPriv — Privacy-First Document Converter',
    subtitle: '100% Self-Hosted Local Document & OCR Pipeline',
    category: 'Document Processing / Privacy-Focused Software',
    status: 'Full-Stack Application',
    shortDescription:
      'A privacy-first document conversion platform that transforms PDF, JPG, JPEG, and PNG files into structured Word (.docx) and Excel (.xlsx) documents using 100% local processing with zero cloud OCR APIs.',
    overview:
      'DocPriv converts PDFs and images into structured Word and Excel files entirely on a self-hosted backend—never sending documents to OpenAI, Google Cloud Vision, Azure OCR, or AWS Textract. It intelligently distinguishes selectable-text PDFs from scanned documents and routes scans through an OpenCV + Tesseract OCR pipeline.',
    problemStatement:
      'Many online document converters upload sensitive personal or business files to third-party cloud servers or external OCR APIs, creating privacy and compliance risks.',
    proposedSolution:
      'Engineered a React + TypeScript frontend paired with a FastAPI backend that processes all conversions locally inside cryptographically isolated UUID sandboxes with 30-minute auto-purging and immediate manual deletion.',
    architectureSummary: [
      'React 18 + TypeScript + Tailwind CSS UI with Dark/Light mode and live text/table previews',
      'FastAPI backend enforcing binary magic-byte validation, path traversal guards, and rate limiting',
      'OpenCV image preprocessing (grayscale, bilateral noise filter, adaptive thresholding, deskewing)',
      'Local Tesseract OCR routing for scanned PDFs and image files',
      'Structured output generation via python-docx (.docx) and openpyxl (.xlsx) with layout-aware table detection',
    ],
    techStack: [
      'React 18',
      'TypeScript',
      'Tailwind CSS',
      'Python 3.12',
      'FastAPI',
      'OpenCV',
      'Tesseract OCR',
      'python-docx',
      'openpyxl',
    ],
    features: [
      'PDF to Word (.docx) preserving headings, lists, and paragraph structure',
      'PDF to Excel (.xlsx) with layout-based table detection into structured cells',
      'Image (JPG/JPEG/PNG) to Word or Excel via OpenCV preprocessing + Tesseract OCR',
      'Automatic scanned PDF detection and OCR routing',
      'UUID-isolated temporary sandboxes with 30-minute auto-purge and instant delete',
      'Binary magic-byte signature verification and decompression bomb protection',
    ],
    contribution:
      'Architected the privacy-first local conversion pipeline, OCR preprocessing workflow, table detection heuristics, and React/TypeScript user interface.',
    challengesAndLearning:
      'Improved OCR accuracy on skewed or noisy scans using OpenCV adaptive thresholding and deskewing, and built layout heuristics so extracted tables map cleanly into Excel cells instead of dumping into a single cell.',
    githubUrl: 'https://github.com/MATTHEWS-NICKLE/DOC-CONVERTER',
    accentLabel: 'Zero Cloud OCR · Local Pipeline',
  },
  {
    id: 'hire',
    number: '03',
    slug: 'hire-intelligent-recruitment-engine',
    title: 'H.I.R.E.',
    subtitle: 'Human-Interactive Intelligent Recruitment Engine',
    category: 'AI / Recruitment Technology',
    status: 'In Development',
    shortDescription:
      'An AI-powered recruitment and career intelligence platform built to bridge education and employment through intelligent resume parsing, skill gap analysis, and adaptive evaluation.',
    overview:
      'H.I.R.E. moves beyond static resume screening by unifying resume intelligence, career readiness scoring, skill gap detection, and adaptive AI interview workflows into a single career intelligence platform.',
    problemStatement:
      'Traditional recruitment relies heavily on manual resume screening and brief interviews, which often overlook a candidate’s practical capabilities while leaving students without actionable skill-gap feedback.',
    proposedSolution:
      'Designed a modular architecture combining a React + TypeScript frontend, FastAPI backend, PostgreSQL (SQLAlchemy + Alembic), and AI services for resume intelligence, personalized learning roadmaps, and adaptive evaluation.',
    architectureSummary: [
      'React + TypeScript + Tailwind CSS frontend connected to FastAPI service',
      'FastAPI backend API with PostgreSQL, SQLAlchemy, and Alembic database migrations',
      'Career Intelligence Engine for skill extraction and readiness scoring',
      'AI Interview & Recommendation Engines for adaptive candidate assessment',
    ],
    techStack: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'FastAPI',
      'Python',
      'PostgreSQL',
      'SQLAlchemy',
      'NLP / LLMs',
    ],
    features: [
      'AI Resume Intelligence (parsing, skill extraction, ATS readiness)',
      'Career Intelligence (readiness score, skill gap & learning roadmap)',
      'Adaptive AI Interview System (technical & behavioral assessment)',
      'Candidate & Recruiter Analytics Dashboard',
    ],
    contribution:
      'Built AI-driven job matching logic, NLP/ML resume-to-job compatibility evaluation, and personalized skill-gap recommendation workflows.',
    challengesAndLearning:
      'Designed a modular multi-engine architecture separating resume parsing, career scoring, and recommendation services for clean scalability.',
    githubUrl: 'https://github.com/MATTHEWS-NICKLE/HIRE',
    accentLabel: 'NLP + FastAPI + PostgreSQL',
  },
  {
    id: 'ai-career-copilot',
    number: '04',
    slug: 'ai-career-copilot',
    title: 'AI Career Copilot',
    subtitle: 'Intelligent Resume–Job Matching System',
    category: 'AI / Machine Learning / Career Technology',
    status: 'Working Prototype',
    shortDescription:
      'An AI-powered resume matching system that extracts text from PDF/DOCX resumes and ranks compatibility against a PostgreSQL job database using TF-IDF semantic similarity and skill overlap scoring.',
    overview:
      'AI Career Copilot analyzes uploaded PDF or DOCX resumes, extracts structured text, and evaluates them against job descriptions stored in PostgreSQL (with automatic SQLite fallback for local runs). It computes semantic similarity, skill match percentages, missing skill recommendations, and a weighted final ranking score.',
    problemStatement:
      'Job seekers often struggle to gauge how well their resume aligns with specific job descriptions or identify which missing technical skills are holding back their fit score.',
    proposedSolution:
      'Built a FastAPI backend with SQLAlchemy ORM and Scikit-learn TF-IDF vectorization paired with a lightweight Express proxy and web interface for resume uploads, job CRUD management, and ranked compatibility scoring.',
    architectureSummary: [
      'Frontend UI (HTML/CSS/JS) communicating through an Express same-origin proxy',
      'FastAPI REST API handling multipart PDF/DOCX uploads and job management endpoints',
      'Text extraction pipeline using pdfplumber and python-docx',
      'Scikit-learn TF-IDF semantic similarity + skill overlap weighted ranking engine',
      'PostgreSQL database (with SQLite local fallback) managed via SQLAlchemy ORM & Pydantic schemas',
    ],
    techStack: [
      'Python',
      'FastAPI',
      'PostgreSQL',
      'SQLAlchemy',
      'Scikit-learn',
      'pdfplumber',
      'python-docx',
      'Express.js',
    ],
    features: [
      'PDF and DOCX resume upload with automatic text extraction',
      'TF-IDF semantic similarity scoring against job descriptions',
      'Skill-based overlap percentage calculation',
      'Missing skills identification and recommendations',
      'Weighted final ranking across bulk job records',
      'Job CRUD management interface',
    ],
    contribution:
      'Designed and implemented the end-to-end backend matching pipeline, database schema, text extraction logic, and frontend integration.',
    challengesAndLearning:
      'Balanced semantic similarity with explicit skill-overlap weighting to avoid misleading rankings, and structured bulk database ingestion to handle larger job datasets cleanly.',
    githubUrl: 'https://github.com/MATTHEWS-NICKLE/ai-career-copilot',
    accentLabel: 'TF-IDF + FastAPI + PostgreSQL',
  },
];
