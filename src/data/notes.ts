export type NoteStatus = 'draft' | 'published';

export interface EngineeringNote {
  id: string;
  slug: string;
  title: string;
  category: string;
  status: NoteStatus;
  /** Only set when status === 'published' */
  publishedDate?: string;
  summary: string;
  outline: string[];
  tags: string[];
}

/**
 * Centralized technical writing / engineering notes data.
 * Add new draft topics or published articles here without touching JSX.
 */
export const engineeringNotesData: EngineeringNote[] = [
  {
    id: 'scalable-apis-fastapi',
    slug: 'building-scalable-apis-using-fastapi',
    title: 'Building scalable APIs using FastAPI',
    category: 'Backend Architecture',
    status: 'draft',
    summary:
      'Structuring FastAPI services with clean dependency injection, Pydantic validation boundaries, async I/O patterns, and predictable error contracts.',
    outline: [
      'Separating routers, domain services, and repository layers',
      'Schema validation and explicit response models with Pydantic',
      'Async vs. sync endpoints and avoiding event-loop blocking',
    ],
    tags: ['FastAPI', 'Python', 'REST APIs'],
  },
  {
    id: 'mongodb-aggregation-pipelines',
    slug: 'mongodb-aggregation-pipelines',
    title: 'MongoDB aggregation pipelines',
    category: 'Database Engineering',
    status: 'draft',
    summary:
      'Notes on composing readable, index-friendly MongoDB aggregation pipelines for financial summaries, analytics, and multi-stage transformations.',
    outline: [
      'Early filtering with $match and $project for index utilization',
      'Grouping, bucketing, and window-style calculations',
      'Structuring complex pipelines for maintainability and testing',
    ],
    tags: ['MongoDB', 'Data Processing'],
  },
  {
    id: 'designing-backend-architecture',
    slug: 'designing-backend-architecture',
    title: 'Designing backend architecture',
    category: 'System Design',
    status: 'draft',
    summary:
      'Practical principles for organizing business logic, rule engines, persistence boundaries, and maintainable service interfaces in growing codebases.',
    outline: [
      'Decoupling domain rules from transport and storage details',
      'Choosing between relational (PostgreSQL) and document (MongoDB) models',
      'Designing idempotent workflows and clear failure states',
    ],
    tags: ['System Design', 'Backend'],
  },
  {
    id: 'api-contract-validation-openapi',
    slug: 'api-contract-validation-using-openapi',
    title: 'API contract validation using OpenAPI',
    category: 'Developer Tooling',
    status: 'draft',
    summary:
      'Lessons from building FastAPI ContractGuard: treating OpenAPI specifications as verifiable contracts to prevent silent breaking changes.',
    outline: [
      'Extracting canonical OpenAPI specs from application code',
      'Baseline snapshot workflows and structural schema diffing',
      'Integrating contract checks into developer CLI workflows',
    ],
    tags: ['OpenAPI', 'FastAPI', 'CLI'],
  },
  {
    id: 'implementing-rag-applications',
    slug: 'implementing-rag-based-applications',
    title: 'Implementing RAG-based applications',
    category: 'Applied AI',
    status: 'draft',
    summary:
      'Exploring document chunking, retrieval grounding, and domain-scoped question answering in practical full-stack applications.',
    outline: [
      'Structuring domain knowledge bases for reliable retrieval',
      'Grounding LLM responses to minimize off-topic answers',
      'Connecting retrieval pipelines to web application backends',
    ],
    tags: ['RAG', 'LLMs', 'AI Workflows'],
  },
  {
    id: 'building-full-stack-applications',
    slug: 'building-full-stack-applications',
    title: 'Building full-stack applications',
    category: 'Full Stack Engineering',
    status: 'draft',
    summary:
      'End-to-end patterns for connecting React and TypeScript interfaces with Python or Node.js backends cleanly and predictably.',
    outline: [
      'Aligning frontend TypeScript types with backend API schemas',
      'Handling loading, empty, and error states consistently',
      'Deployment workflows and environment separation',
    ],
    tags: ['React', 'TypeScript', 'Full Stack'],
  },
];
