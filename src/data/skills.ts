export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export const skillsData: SkillCategory[] = [
  {
    id: 'backend-engineering',
    title: 'Backend Engineering',
    subtitle: 'Frameworks & server-side architecture',
    items: ['FastAPI', 'Express.js', 'Hibernate'],
  },
  {
    id: 'frontend-development',
    title: 'Frontend Development',
    subtitle: 'User interface engineering',
    items: ['React.js', 'JavaScript'],
  },
  {
    id: 'programming-languages',
    title: 'Programming Languages',
    subtitle: 'Core languages used across systems & apps',
    items: ['C', 'Java', 'Python', 'JavaScript'],
  },
  {
    id: 'database-technologies',
    title: 'Database Technologies',
    subtitle: 'Document & relational persistence',
    items: ['MongoDB', 'PostgreSQL'],
  },
  {
    id: 'development-tools',
    title: 'Development Tools',
    subtitle: 'Version control, deployment & API testing',
    items: ['Git', 'GitHub', 'Vercel', 'Postman', 'Bruno'],
  },
];
