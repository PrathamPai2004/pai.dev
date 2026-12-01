import { Code, Database, Layers, Server, Wrench } from 'lucide-react';
import { skillsData } from '../../data/skills';
import { Reveal, StaggerGroup, StaggerItem } from '../Motion/Reveal';
import './Skills.css';

function renderSkillIcon(id: string) {
  switch (id) {
    case 'backend-engineering':
      return <Server size={18} />;
    case 'frontend-development':
      return <Layers size={18} />;
    case 'programming-languages':
      return <Code size={18} />;
    case 'database-technologies':
      return <Database size={18} />;
    default:
      return <Wrench size={18} />;
  }
}

export function Skills() {
  return (
    <section id="skills" className="section section--alt" aria-labelledby="skills-heading">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-eyebrow">Technical Skills</span>
            <h2 id="skills-heading" className="section-title">
              Core languages, frameworks, and tools.
            </h2>
            <p className="section-subtitle">
              Organized by engineering layer—focused on dependable backend APIs, full-stack interfaces, and clean tooling.
            </p>
          </div>
        </Reveal>

        <StaggerGroup className="skills-grid">
          {skillsData.map((category) => (
            <StaggerItem key={category.id} className="skills-grid__item">
              <article className="skill-card">
                <div className="skill-card__header">
                  <span className="skill-card__icon" aria-hidden="true">
                    {renderSkillIcon(category.id)}
                  </span>
                  <div>
                    <h3 className="skill-card__title">{category.title}</h3>
                    <p className="skill-card__subtitle">{category.subtitle}</p>
                  </div>
                </div>

                <ul className="skill-card__list" aria-label={category.title}>
                  {category.items.map((skill) => (
                    <li key={skill} className="skill-pill">
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
