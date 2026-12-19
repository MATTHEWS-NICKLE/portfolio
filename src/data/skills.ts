export interface SkillGroup {
  id: string;
  category: string;
  description: string;
  iconName: 'Code2' | 'BrainCircuit' | 'Layout' | 'Server' | 'Database' | 'GitBranch';
  skills: {
    name: string;
    context: string;
  }[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    category: 'Programming Languages',
    description: 'Core languages used across my AI/ML pipelines, backend APIs, and web applications.',
    iconName: 'Code2',
    skills: [
      { name: 'Python', context: 'AI/ML pipelines, FastAPI backends & document processing' },
      { name: 'Java', context: 'Object-oriented programming & core software engineering' },
      { name: 'TypeScript', context: 'Type-safe React applications in DocPriv & H.I.R.E.' },
      { name: 'JavaScript', context: 'Frontend fetch workflows & Express proxy in Copilot' },
      { name: 'HTML5 & CSS3', context: 'Semantic web interface in AI Career Copilot' },
    ],
  },
  {
    id: 'ai-ml',
    category: 'AI, Machine Learning & Vision',
    description: 'Applied NLP, similarity matching, and local computer vision techniques from my builds.',
    iconName: 'BrainCircuit',
    skills: [
      { name: 'Artificial Intelligence & ML', context: 'Intelligent matching, ranking & recommendation workflows' },
      { name: 'Deep Learning', context: 'Neural network fundamentals & applied model exploration' },
      { name: 'NLP & TF-IDF', context: 'Resume-to-job semantic similarity & skill-gap analysis' },
      { name: 'Scikit-learn', context: 'TF-IDF vectorization & cosine similarity in AI Career Copilot' },
      { name: 'OpenCV', context: 'Image preprocessing, denoising & deskewing in DocPriv' },
      { name: 'Tesseract OCR', context: 'Local offline text extraction for scanned PDFs & images' },
    ],
  },
  {
    id: 'frontend',
    category: 'Frontend Development',
    description: 'Building clean, responsive, and interactive user interfaces.',
    iconName: 'Layout',
    skills: [
      { name: 'React.js', context: 'Component-driven UIs in DocPriv, H.I.R.E. & Portfolio' },
      { name: 'Tailwind CSS', context: 'Responsive dark/light utility styling' },
      { name: 'Vite', context: 'Fast modern frontend bundling & dev server' },
    ],
  },
  {
    id: 'backend',
    category: 'Backend & Document Processing',
    description: 'REST APIs, data validation, ORM schemas, and structured document extraction/export.',
    iconName: 'Server',
    skills: [
      { name: 'FastAPI', context: 'High-performance Python REST APIs across all 3 projects' },
      { name: 'SQLAlchemy & Pydantic', context: 'ORM data modeling & request validation schemas' },
      { name: 'Alembic', context: 'Relational database schema migrations in H.I.R.E.' },
      { name: 'Express.js', context: 'Same-origin proxy server in AI Career Copilot' },
      { name: 'pdfplumber & python-docx', context: 'PDF text extraction & Word (.docx) generation' },
      { name: 'openpyxl', context: 'Structured multi-sheet Excel (.xlsx) export in DocPriv' },
    ],
  },
  {
    id: 'database',
    category: 'Database Management',
    description: 'Relational data modeling, querying, and scalable persistence.',
    iconName: 'Database',
    skills: [
      { name: 'PostgreSQL', context: 'Structured job & application storage in Copilot & H.I.R.E.' },
      { name: 'SQLite', context: 'Zero-config local database fallback in AI Career Copilot' },
      { name: 'MySQL', context: 'Relational database querying & schema design' },
    ],
  },
  {
    id: 'tools',
    category: 'Developer Tools',
    description: 'Version control, editors, and data/ML experimentation environments.',
    iconName: 'GitBranch',
    skills: [
      { name: 'Git & GitHub', context: 'Version control, branching & repository hosting' },
      { name: 'VS Code', context: 'Primary full-stack & Python development IDE' },
      { name: 'Google Colab & Jupyter', context: 'Interactive Python & ML experimentation notebooks' },
    ],
  },
];
