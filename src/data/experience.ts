export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  employmentType?: string;
  duration: string;
  description: string;
  responsibilities?: string[];
  technologies?: string[];
  current?: boolean;
}

/**
 * Editable professional experience entries.
 * Update dates, descriptions, or technologies directly here.
 */
export const experienceData: ExperienceItem[] = [
  {
    id: 'r1xchange',
    company: 'R1XCHANGE',
    role: 'Full Stack Developer',
    employmentType: 'Full Time',
    duration: 'June 2026 – Present',
    current: true,
    description:
      'Contributing to a FinTech underwriting platform focused on analyzing customer financial and credit data.',
    responsibilities: [
      'Developed workflows for Bank Statement Analysis (BSA), GST, ITR, and CIBIL data.',
      'Built and maintained FastAPI backend APIs.',
      'Developed React and TypeScript frontend features.',
      'Worked with MongoDB and PostgreSQL for financial data processing.',
      'Contributed to a lender eligibility engine using configurable underwriting parameters and rules.',
    ],
    technologies: ['FastAPI', 'Python', 'React', 'TypeScript', 'MongoDB', 'PostgreSQL'],
  },
  {
    id: 'vstand4u',
    company: 'VSTAND4U Technologies Private Limited',
    role: 'Java Full Stack Trainee',
    duration: 'February 2026 – June 2026',
    description: 'Learning Java Full Stack technologies through real-world projects.',
  },
  {
    id: 'northtron',
    company: 'Northtron EntitySoft Corporation',
    role: 'Web Development Intern',
    duration: 'September 2025 – July 2026',
    description:
      'Worked as a project intern on a full-stack web development project as part of a four-member team.',
  },
];
