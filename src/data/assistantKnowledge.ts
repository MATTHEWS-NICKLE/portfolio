import { PROFILE } from './profile';
import { SKILL_GROUPS } from './skills';
import { PROJECTS } from './projects';
import { EXPERIENCE_ITEMS, HACKATHON_ITEMS } from './journey';

export interface AssistantActionLink {
  label: string;
  href: string;
  external?: boolean;
  download?: boolean;
}

export interface AssistantReply {
  text: string;
  bullets?: string[];
  links?: AssistantActionLink[];
}

export const QUICK_QUESTIONS = [
  'Who is Matthews?',
  'What projects has he built?',
  'Internship & Hackathons',
  'Technical skills',
  'Education & Certifications',
  'Contact & Resume',
] as const;

const GMAIL_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.links.email)}&su=${encodeURIComponent('Portfolio Inquiry — Matthews Nickle A')}`;

interface KnowledgeTopic {
  id: string;
  keywords: string[];
  weight: number;
  buildReply: () => AssistantReply;
}

const TOPICS: KnowledgeTopic[] = [
  {
    id: 'greeting',
    keywords: ['hi', 'hello', 'hey', 'good morning', 'good afternoon', 'good evening', 'help'],
    weight: 1,
    buildReply: () => ({
      text: `Hi! I'm Matthews's portfolio assistant. I can answer questions about his education, AI/ML internship, hackathons, projects, technical skills, certifications, and contact details.`,
      bullets: [
        'Ask about PulseOps, DocPriv, H.I.R.E., or AI Career Copilot',
        'Ask about his 8 Queens AI & ML internship or hackathons',
        'Ask for his CGPA, certifications, resume, email, or phone number',
      ],
    }),
  },
  {
    id: 'about',
    keywords: [
      'who',
      'matthews',
      'about',
      'bio',
      'introduce',
      'background',
      'summary',
      'profile',
      'interest',
      'career',
      'role',
    ],
    weight: 2,
    buildReply: () => ({
      text: `${PROFILE.fullName} is a Computer Science & Engineering undergraduate specializing in Artificial Intelligence & Machine Learning at Vel Tech High Tech (Class of ${PROFILE.education.graduationYear}, CGPA ${PROFILE.education.cgpa}).`,
      bullets: [
        `Target Roles: ${PROFILE.roles.join(', ')}`,
        `Focus: Building intelligent applications combining AI/ML with FastAPI, PostgreSQL, and React.js`,
        `Philosophy: "${PROFILE.tagline}"`,
      ],
      links: [{ label: 'Go to About', href: '#about' }],
    }),
  },
  {
    id: 'pulseops',
    keywords: ['pulseops', 'pulse ops', 'observability', 'incident', 'anomaly', 'isolation forest', 'microservice', 'prometheus', 'grafana'],
    weight: 4,
    buildReply: () => {
      const p = PROJECTS[0];
      return {
        text: `${p.title} (${p.status}): ${p.shortDescription}`,
        bullets: [
          `Stack: ${p.techStack.join(', ')}`,
          ...p.features.slice(0, 3),
        ],
        links: [
          { label: 'GitHub Repo', href: p.githubUrl, external: true },
          { label: 'View Projects', href: '#projects' },
        ],
      };
    },
  },
  {
    id: 'doc-converter',
    keywords: ['docpriv', 'converter', 'document', 'ocr', 'tesseract', 'opencv', 'privacy', 'pdf', 'word', 'excel'],
    weight: 4,
    buildReply: () => {
      const p = PROJECTS[1];
      return {
        text: `${p.title} (${p.status}): ${p.shortDescription}`,
        bullets: [
          `Stack: ${p.techStack.join(', ')}`,
          ...p.features.slice(0, 3),
        ],
        links: [
          { label: 'GitHub Repo', href: p.githubUrl, external: true },
          { label: 'View Projects', href: '#projects' },
        ],
      };
    },
  },
  {
    id: 'hire-project',
    keywords: ['hire', 'h.i.r.e', 'recruitment'],
    weight: 4,
    buildReply: () => {
      const p = PROJECTS[2];
      return {
        text: `${p.title} — ${p.subtitle} (${p.status}): ${p.shortDescription}`,
        bullets: [
          `Stack: ${p.techStack.join(', ')}`,
          ...p.features.slice(0, 3),
        ],
        links: [
          { label: 'GitHub Repo', href: p.githubUrl, external: true },
          { label: 'View Projects', href: '#projects' },
        ],
      };
    },
  },
  {
    id: 'ai-career-copilot',
    keywords: ['copilot', 'career copilot', 'resume matching', 'tfidf', 'tf-idf'],
    weight: 4,
    buildReply: () => {
      const p = PROJECTS[3];
      return {
        text: `${p.title} (${p.status}): ${p.shortDescription}`,
        bullets: [
          `Stack: ${p.techStack.join(', ')}`,
          ...p.features.slice(0, 3),
        ],
        links: [
          { label: 'GitHub Repo', href: p.githubUrl, external: true },
          { label: 'View Projects', href: '#projects' },
        ],
      };
    },
  },
  {
    id: 'projects',
    keywords: ['project', 'projects', 'built', 'build', 'work', 'portfolio', 'github', 'repo'],
    weight: 2,
    buildReply: () => ({
      text: `Matthews has built four featured engineering projects:`,
      bullets: PROJECTS.map((p) => `${p.title} (${p.accentLabel}) — ${p.subtitle}`),
      links: [
        { label: 'Explore Projects', href: '#projects' },
        { label: 'GitHub Profile', href: PROFILE.links.github, external: true },
      ],
    }),
  },
  {
    id: 'experience-hackathons',
    keywords: [
      'experience',
      'intern',
      'internship',
      '8 queens',
      'queens',
      'july',
      'hackathon',
      'hackathons',
      'smart india',
      'sih',
      'msme',
    ],
    weight: 3,
    buildReply: () => ({
      text: `Here is Matthews's verified internship experience and hackathon participation:`,
      bullets: [
        ...EXPERIENCE_ITEMS.map(
          (e) => `Internship: ${e.role} at ${e.organization} (${e.duration}) — ${e.domain}`,
        ),
        ...HACKATHON_ITEMS.map((h) => `Hackathon: ${h.name} (${h.status})`),
      ],
      links: [
        { label: 'View Experience', href: '#experience' },
        { label: 'View Hackathons', href: '#hackathons' },
      ],
    }),
  },
  {
    id: 'skills',
    keywords: [
      'skill',
      'skills',
      'tech',
      'technology',
      'technologies',
      'stack',
      'python',
      'java',
      'react',
      'fastapi',
      'postgres',
      'postgresql',
      'machine learning',
      'deep learning',
      'ai',
      'git',
      'tools',
      'language',
      'languages',
    ],
    weight: 2,
    buildReply: () => ({
      text: `Matthews works across AI/ML, backend APIs, databases, and modern frontend development:`,
      bullets: SKILL_GROUPS.map(
        (g) => `${g.category}: ${g.skills.map((s) => s.name).join(', ')}`,
      ),
      links: [{ label: 'View Skills Section', href: '#skills' }],
    }),
  },
  {
    id: 'education-certs',
    keywords: [
      'education',
      'college',
      'degree',
      'cgpa',
      'gpa',
      'grade',
      'graduation',
      '2028',
      'vel tech',
      'coursework',
      'cert',
      'certificate',
      'certification',
      'certifications',
      'nptel',
      'swayam',
      'coursera',
      'novitech',
      'excel',
    ],
    weight: 2,
    buildReply: () => ({
      text: `Education & Verified Certifications:`,
      bullets: [
        `${PROFILE.education.degree} at ${PROFILE.education.college} (Graduating ${PROFILE.education.graduationYear} · CGPA: ${PROFILE.education.cgpa})`,
        ...PROFILE.certifications.map(
          (c) => `${c.title} — ${c.issuer} (${c.year} · ${c.highlight})`,
        ),
      ],
      links: [{ label: 'View Credentials', href: '#education' }],
    }),
  },
  {
    id: 'contact-resume',
    keywords: [
      'contact',
      'email',
      'mail',
      'phone',
      'mobile',
      'number',
      'call',
      'dial',
      'linkedin',
      'resume',
      'cv',
      'download',
      'reach',
      'connect',
    ],
    weight: 3,
    buildReply: () => ({
      text: `You can reach Matthews directly or download his resume using the links below:`,
      bullets: [
        `Email: ${PROFILE.links.email}`,
        `Mobile: ${PROFILE.links.phoneDisplay}`,
        `LinkedIn & GitHub profiles available`,
      ],
      links: [
        { label: 'Email Me', href: GMAIL_URL, external: true },
        { label: `📞 ${PROFILE.links.phoneDisplay}`, href: PROFILE.links.phoneHref },
        { label: 'Download Resume', href: PROFILE.links.resumePdf, download: true },
        { label: 'LinkedIn', href: PROFILE.links.linkedin, external: true },
      ],
    }),
  },
];

export function answerPortfolioQuestion(rawQuery: string): AssistantReply {
  const q = rawQuery.trim().toLowerCase();
  if (!q) {
    return TOPICS[0].buildReply();
  }

  let bestTopic: KnowledgeTopic | null = null;
  let bestScore = 0;

  for (const topic of TOPICS) {
    let score = 0;
    for (const kw of topic.keywords) {
      if (q.includes(kw)) {
        score += kw.includes(' ') ? topic.weight * 2 : topic.weight;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestTopic = topic;
    }
  }

  if (bestTopic && bestScore > 0) {
    return bestTopic.buildReply();
  }

  return {
    text: `That specific detail isn't listed on the portfolio. I can answer questions about Matthews's education (CGPA 8.7), 8 Queens AI & ML internship, Smart India & MSME hackathons, projects (AI Career Copilot, DocPriv, H.I.R.E.), technical skills, certifications, or contact details—or you can reach him directly:`,
    links: [
      { label: 'Email Me', href: GMAIL_URL, external: true },
      { label: `📞 ${PROFILE.links.phoneDisplay}`, href: PROFILE.links.phoneHref },
      { label: 'Download Resume', href: PROFILE.links.resumePdf, download: true },
    ],
  };
}
