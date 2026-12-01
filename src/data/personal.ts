export interface AvailabilityConfig {
  /** Set to false to hide the availability pill in the Hero section */
  enabled: boolean;
  label: string;
}

export interface AboutCardData {
  id: string;
  title: string;
  eyebrow: string;
  description: string;
  highlights?: string[];
  span: 'wide' | 'medium' | 'compact';
  variant: 'intro' | 'backend' | 'frontend' | 'database' | 'ai' | 'location';
}

export const personalData = {
  brandName: 'Pratham.',
  name: 'Prathamesh Prakash Pai',
  title: 'Full Stack Developer | Backend Engineering',
  headline: 'Engineering ideas into scalable products.',
  corePositioning: "I don't just build interfaces. I build the systems behind products.",
  supportingDescription:
    "I'm a Full Stack Developer focused on building reliable backend systems, scalable APIs, and practical web applications. I enjoy turning complex problems into meaningful software using Python, FastAPI, React, and modern technologies.",
  location: 'Bengaluru, India',
  focusAreas: ['Full Stack Development', 'Backend Engineering'],
  heroTechBadges: ['Python', 'FastAPI', 'React', 'TypeScript', 'MongoDB', 'PostgreSQL'],
  availability: {
    enabled: true,
    label: 'Open to collaborations & engineering challenges',
  } satisfies AvailabilityConfig,
  links: {
    email: 'prathameshpai.sdmcet26@gmail.com',
    github: 'https://github.com/PrathamPai2004',
    linkedin: 'https://www.linkedin.com/in/prathamesh-pai-851612256/',
    /** Replace with your hosted or static PDF path in /public */
    resumeUrl: '/Prathamesh_Prakash_Pai_Resume.pdf',
    resumeFileName: 'Prathamesh_Prakash_Pai_Resume.pdf',
  },
  contact: {
    headline: 'Have an idea worth building?',
    supportingText:
      "I'm always interested in interesting engineering challenges, collaborations, and opportunities to build useful products.",
  },
  footer: {
    text: 'Designed and built with curiosity, code, and a passion for engineering.',
  },
  aboutCards: [
    {
      id: 'intro',
      eyebrow: '01 / Introduction',
      title: 'Systems-first product engineering',
      description:
        "I'm a Full Stack Developer passionate about backend engineering, system design, API development, and building software that solves real-world problems.",
      highlights: ['System Design', 'API Architecture', 'Product Execution'],
      span: 'wide',
      variant: 'intro',
    },
    {
      id: 'backend',
      eyebrow: '02 / Backend',
      title: 'Backend Engineering',
      description:
        'Designing dependable services with Python, FastAPI, REST APIs, structured workflows, domain business logic, and clean database architecture.',
      highlights: ['Python', 'FastAPI', 'REST APIs'],
      span: 'medium',
      variant: 'backend',
    },
    {
      id: 'frontend',
      eyebrow: '03 / Frontend',
      title: 'Frontend Engineering',
      description:
        'Crafting clean, responsive application interfaces using React, TypeScript, and JavaScript with predictable state and sharp usability.',
      highlights: ['React', 'TypeScript', 'JavaScript'],
      span: 'medium',
      variant: 'frontend',
    },
    {
      id: 'database',
      eyebrow: '04 / Data Layer',
      title: 'Database Engineering',
      description:
        'Modeling relational and document workloads across PostgreSQL and MongoDB for data integrity and fast query paths.',
      highlights: ['MongoDB', 'PostgreSQL'],
      span: 'compact',
      variant: 'database',
    },
    {
      id: 'ai',
      eyebrow: '05 / Exploration',
      title: 'Exploring AI',
      description:
        'Building practical knowledge around LLMs, Retrieval-Augmented Generation (RAG), and Agentic AI workflows.',
      highlights: ['LLMs', 'RAG', 'Agentic AI'],
      span: 'compact',
      variant: 'ai',
    },
    {
      id: 'location',
      eyebrow: '06 / Base',
      title: 'Bengaluru, India',
      description: 'Building software from India’s engineering hub and collaborating across modern product teams.',
      highlights: ['IST (UTC+5:30)'],
      span: 'compact',
      variant: 'location',
    },
  ] satisfies AboutCardData[],
};
