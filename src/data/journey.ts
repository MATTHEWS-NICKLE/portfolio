export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  domain: string;
  duration: string;
  type: string;
  description: string;
}

export interface HackathonItem {
  id: string;
  name: string;
  status: string;
  description: string;
}

export interface JourneyMilestone {
  id: string;
  period: string;
  title: string;
  subtitle: string;
  type: 'experience' | 'hackathon' | 'academic' | 'certification' | 'project';
  description: string;
  verified: boolean;
  link?: string;
}

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: '8-queens-internship',
    role: 'Artificial Intelligence & Machine Learning Intern',
    organization: '8Queens Software Technologies Pvt. Ltd.',
    domain: 'Artificial Intelligence and Machine Learning',
    duration: '06 Jul 2026 – 24 Jul 2026',
    type: 'Internship',
    description:
      'Completed an internship in Artificial Intelligence and Machine Learning at 8Queens Software Technologies Private Limited (06/07/2026 – 24/07/2026).',
  },
];

export const HACKATHON_ITEMS: HackathonItem[] = [
  {
    id: 'smart-india-hackathon',
    name: 'Smart India Hackathon',
    status: 'Participated',
    description:
      'Participated in the Smart India Hackathon, collaborating on practical problem-solving and engineering prototype development.',
  },
  {
    id: 'msme-hackathon',
    name: 'MSME Hackathon',
    status: 'Participated',
    description:
      'Participated in the MSME Hackathon, contributing technical ideas and solution design for real-world challenges.',
  },
];

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: 'btech-start',
    period: '2024 – 2028',
    title: 'B.E. Computer Science & Engineering (AI & ML)',
    subtitle: 'Vel Tech High Tech Dr Rangarajan Dr Sakunthala Engineering College',
    type: 'academic',
    description:
      'Pursuing undergraduate studies focused on Artificial Intelligence, Machine Learning, Data Structures, Database Management Systems, and Software Engineering (Current CGPA: 8.7).',
    verified: true,
  },
  {
    id: 'extra-certs',
    period: 'Jan – May 2025',
    title: 'Full Stack Development & Data Analysis Certifications',
    subtitle: 'NoviTech R&D Pvt. Ltd. · Coursera Project Network',
    type: 'certification',
    description:
      'Completed the 30 Days MasterClass in Full Stack Development (NoviTech R&D, Jan–Mar 2025) and Introduction to Data Analysis using Microsoft Excel (Coursera, May 2025).',
    verified: true,
    link: '/certifications/FSD_MASTERCLASS.pdf',
  },
  {
    id: 'mathworks-onramps',
    period: 'Mar – Apr 2025',
    title: 'MathWorks: MATLAB & Machine Learning Onramp (100%)',
    subtitle: 'MathWorks Training Services',
    type: 'certification',
    description:
      'Completed 100% of MATLAB Onramp (March 2025) and Machine Learning Onramp (April 2025) self-paced training courses.',
    verified: true,
    link: '/certifications/ML_ONRAMP.pdf',
  },
  {
    id: 'nptel-pds',
    period: 'Jul – Oct 2025',
    title: 'SWAYAM: Data Science Using Python (82%)',
    subtitle: '12-Week Proctored Course · AMU Aligarh',
    type: 'certification',
    description:
      'Completed the 12-week Data Science Using Python certification with a consolidated score of 82% across online assignments and proctored examination.',
    verified: true,
    link: '/certifications/NPTEL_PDS.pdf',
  },
  {
    id: 'infosys-springboard',
    period: 'Jan 2026',
    title: 'Infosys Springboard: AI, ML with Scikit-Learn & Core Java',
    subtitle: 'Infosys Limited · 3 Verified Course Certifications',
    type: 'certification',
    description:
      'Completed AI: Artificial Intelligence with Python, Machine Learning with SciKit-Learn in Python, and Core Java Programming Revisited.',
    verified: true,
    link: '/certifications/AI.pdf',
  },
  {
    id: 'nptel-java',
    period: 'Jan – Apr 2026',
    title: 'NPTEL Elite: Programming in Java (98%)',
    subtitle: '12-Week Proctored Course · IIT Kharagpur',
    type: 'certification',
    description:
      'Earned NPTEL Elite certification in Programming in Java with a 98% consolidated score (24.75/25 assignments, 73.5/75 proctored exam).',
    verified: true,
    link: '/certifications/NPTEL_JAVA.pdf',
  },
  {
    id: '8-queens-milestone',
    period: '06 – 24 Jul 2026',
    title: 'AI & ML Internship — 8Queens Software Technologies',
    subtitle: 'Artificial Intelligence and Machine Learning',
    type: 'experience',
    description:
      'Completed an internship in Artificial Intelligence and Machine Learning at 8Queens Software Technologies Private Limited (06/07/2026 – 24/07/2026).',
    verified: true,
    link: '/certifications/INTERNSHIP_CERTIFICATE.jpeg',
  },
  {
    id: 'projects-build',
    period: '2025 – 2026',
    title: 'Applied AI & Full-Stack Engineering Projects',
    subtitle: 'PulseOps · DocPriv · H.I.R.E. · AI Career Copilot',
    type: 'project',
    description:
      'Built practical systems combining Python, FastAPI, PostgreSQL, Scikit-learn, OpenCV, Tesseract OCR, and React/TypeScript—turning coursework into working applications.',
    verified: true,
  },
];
