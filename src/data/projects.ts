export type ProjectMockupType = 'underwriting' | 'contractguard' | 'temple' | 'filemanager';

export interface ProjectLinks {
  /** Primary GitHub repository URL (editable) */
  githubUrl?: string;
  /** PyPI package URL for Python packages (editable) */
  pypiUrl?: string;
  /** Live deployed website URL (editable) */
  liveUrl?: string;
  /** Frontend GitHub repository URL (editable) */
  frontendGithubUrl?: string;
  /** Backend GitHub repository URL (editable) */
  backendGithubUrl?: string;
}

export interface ProjectCaseStudy {
  overview: string;
  roleAndContext: string;
  architectureHighlights: string[];
  engineeringDecisions: string[];
  confidentialityNotice?: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  attribution?: string;
  featured?: boolean;
  description: string;
  technologies: string[];
  keyFeatures: string[];
  mockupType: ProjectMockupType;
  /** Optional path to a real screenshot (e.g. '/images/project.png') */
  screenshotUrl?: string;
  links: ProjectLinks;
  caseStudy: ProjectCaseStudy;
}

/**
 * Centralized project data and editable repository / package / live links.
 * Leave any URL string empty ('') until ready to publish; the UI adapts gracefully.
 */
export const projectsData: ProjectItem[] = [
  {
    id: 'financial-underwriting-platform',
    slug: 'financial-underwriting-platform',
    title: 'Financial Underwriting Platform',
    category: 'FinTech Engineering · Professional Contribution',
    attribution: 'Contributed as Full Stack Developer at R1XCHANGE',
    featured: true,
    description:
      'A FinTech underwriting platform for analyzing customer financial and credit data to support lending eligibility assessment.',
    technologies: ['Python', 'FastAPI', 'React', 'TypeScript', 'MongoDB', 'PostgreSQL'],
    keyFeatures: [
      'Bank Statement Analysis (BSA)',
      'GST analysis',
      'ITR analysis',
      'CIBIL data workflows',
      'Lender eligibility engine',
      'Configurable underwriting parameters',
      'Financial reporting and analysis',
    ],
    mockupType: 'underwriting',
    screenshotUrl: '',
    links: {},
    caseStudy: {
      overview:
        'Contributed to the design and implementation of backend workflows and frontend interfaces for a FinTech underwriting platform that ingests and evaluates customer financial and credit datasets for lending eligibility assessment.',
      roleAndContext:
        'Developed as part of my Full Stack Developer role at R1XCHANGE. This is a proprietary company product I contributed to—not an independently owned project—so internal source code, customer records, and production screenshots are intentionally omitted.',
      architectureHighlights: [
        'Structured multi-source ingestion workflows covering Bank Statement Analysis (BSA), GST filings, ITR documents, and CIBIL credit data.',
        'Built and maintained modular FastAPI endpoints exposing normalized financial summaries and underwriting outputs.',
        'Combined MongoDB and PostgreSQL to support flexible financial document processing alongside structured relational queries.',
        'Implemented React and TypeScript interfaces for reviewing extracted financial metrics and configuring underwriting rules.',
      ],
      engineeringDecisions: [
        'Separated rule evaluation from raw financial data extraction so lender eligibility parameters can be configured without redeploying core parsing pipelines.',
        'Designed strongly typed request and response contracts between FastAPI services and the React TypeScript client.',
        'Focused on clear auditability of financial reporting workflows used during credit evaluation.',
      ],
      confidentialityNotice:
        'Presented strictly at an architectural and functional level to respect R1XCHANGE confidentiality. No proprietary company information, customer data, or internal screenshots are disclosed.',
    },
  },
  {
    id: 'fastapi-contractguard',
    slug: 'fastapi-contractguard',
    title: 'FastAPI ContractGuard',
    category: 'Open-Source Developer Tool',
    description:
      'A Python CLI tool designed to help FastAPI developers manage and validate API contracts using OpenAPI specifications.',
    technologies: ['Python', 'FastAPI', 'OpenAPI', 'Typer', 'PyPI'],
    keyFeatures: [
      'Automatic OpenAPI schema generation from FastAPI applications',
      'Baseline snapshot storage',
      'API contract comparison',
      'Typer-powered CLI',
      'Python packaging and PyPI distribution',
    ],
    mockupType: 'contractguard',
    screenshotUrl: '',
    links: {
      // Editable URLs: populate with your repository and PyPI links when ready
      githubUrl: '',
      pypiUrl: '',
    },
    caseStudy: {
      overview:
        'FastAPI ContractGuard brings deterministic API contract checks to FastAPI codebases by extracting OpenAPI specifications directly from application instances and comparing them against saved baseline snapshots.',
      roleAndContext:
        'Designed and packaged as an open-source developer utility for catching unintended breaking schema changes during local development and CI workflows.',
      architectureHighlights: [
        'Inspects FastAPI application routes and Pydantic models to generate canonical OpenAPI specifications automatically.',
        'Stores versioned baseline snapshots to track contract evolution across commits.',
        'Diffs current OpenAPI output against baseline snapshots to surface endpoint, parameter, and response schema changes.',
        'Exposes ergonomic CLI commands built on Typer and packaged for Python distribution via PyPI.',
      ],
      engineeringDecisions: [
        'Used Typer for self-documenting CLI commands, crisp terminal feedback, and clean exit codes suitable for automation.',
        'Focused on comparing normalized OpenAPI documents rather than brittle string matching on source files.',
        'Structured as a lightweight installable Python package with minimal runtime friction.',
      ],
    },
  },
  {
    id: 'temple-management-website',
    slug: 'temple-management-website',
    title: 'Temple Management Website',
    category: 'Full Stack Web Application',
    description:
      'A full-stack temple website designed to simplify temple services, SEVA bookings, accommodation reservations, and temple-related information access.',
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB'],
    keyFeatures: [
      'OTP-verified SEVA booking',
      'Dormitory room booking',
      'Booking history',
      'Event galleries',
      'Location maps',
      'Priest and office contact details',
      'Interactive analytics with bar and pie charts',
      'RAG-based chatbot for temple-related queries',
      'Responsive UI',
    ],
    mockupType: 'temple',
    screenshotUrl: '',
    links: {
      // Editable URLs: add live website and frontend/backend repositories here
      liveUrl: '',
      frontendGithubUrl: '',
      backendGithubUrl: '',
    },
    caseStudy: {
      overview:
        'A full-stack web platform built to streamline devotee services—combining OTP-verified SEVA and dormitory bookings with temple information, operational analytics, and a RAG-powered assistant.',
      roleAndContext:
        'Built with a decoupled React frontend and Node.js / Express.js backend backed by MongoDB, prioritizing accessibility across mobile and desktop devices.',
      architectureHighlights: [
        'Implemented OTP verification flows to secure SEVA booking submissions and reservation tracking.',
        'Built dormitory room availability and booking management alongside user-accessible booking history.',
        'Added interactive administrative analytics using bar and pie charts to visualize service and booking trends.',
        'Integrated a Retrieval-Augmented Generation (RAG) chatbot to answer devotee questions grounded in temple information.',
      ],
      engineeringDecisions: [
        'Separated frontend and backend repositories cleanly for independent deployment and maintenance.',
        'Combined structured transactional booking records in MongoDB with responsive UI views for event galleries, location maps, and priest/office directories.',
        'Scoped the RAG assistant to verified temple information so responses remain relevant and helpful for visitors.',
      ],
    },
  },
  {
    id: 'file-management-program',
    slug: 'file-management-program',
    title: 'File Management Program',
    category: 'Systems Utility · Python CLI',
    description:
      'A Python-based file management application with file operations, error handling, recovery mechanisms, and terminal voice interaction.',
    technologies: ['Python'],
    keyFeatures: [
      'File creation, editing, and deletion',
      'Strong error handling',
      'Deletion safety prompts',
      'Recycle-bin recovery',
      'Terminal-based voice interaction',
    ],
    mockupType: 'filemanager',
    screenshotUrl: '',
    links: {
      // Editable URL: add GitHub repository link here
      githubUrl: '',
    },
    caseStudy: {
      overview:
        'A terminal-centric Python file utility engineered with defensive safety guardrails, recycle-bin recovery instead of irreversible deletes, and hands-free voice command support.',
      roleAndContext:
        'Built in Python to explore reliable filesystem automation, defensive exception handling, and multimodal terminal UX.',
      architectureHighlights: [
        'Supports core file lifecycle operations including creation, editing, inspection, and safe removal.',
        'Routes deletions through safety confirmation prompts and recycle-bin recovery to prevent accidental data loss.',
        'Wraps filesystem I/O in structured error handling for missing paths, permission issues, and invalid operations.',
        'Integrates terminal-based voice interaction as an alternative input channel for common file actions.',
      ],
      engineeringDecisions: [
        'Prioritized recoverable operations over destructive system calls by default.',
        'Kept command execution deterministic and explicit in the terminal so users always see what action is about to run.',
      ],
    },
  },
];
