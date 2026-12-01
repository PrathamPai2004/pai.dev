import { projectsData } from '../../data/projects';
import { Reveal, StaggerGroup, StaggerItem } from '../Motion/Reveal';
import { ProjectCard } from './ProjectCard';
import './Projects.css';

export function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-eyebrow">Featured Projects</span>
            <h2 id="projects-heading" className="section-title">
              Selected engineering work &amp; software products.
            </h2>
            <p className="section-subtitle">
              From FinTech underwriting pipelines to open-source FastAPI tooling and full-stack web applications.
            </p>
          </div>
        </Reveal>

        <StaggerGroup className="projects-grid">
          {projectsData.map((project) => (
            <StaggerItem
              key={project.id}
              className={project.featured ? 'projects-grid__item--featured' : ''}
            >
              <ProjectCard project={project} />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
