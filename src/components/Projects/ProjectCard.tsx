import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Github, Package } from 'lucide-react';
import type { ProjectItem } from '../../data/projects';
import { ProjectMockup } from './ProjectMockup';
import './ProjectCard.css';

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const isFeatured = Boolean(project.featured);
  const { githubUrl, pypiUrl, liveUrl, frontendGithubUrl, backendGithubUrl } = project.links;

  return (
    <article className={`project-card ${isFeatured ? 'project-card--featured' : ''}`}>
      <div className="project-card__content">
        <div className="project-card__top">
          <div className="project-card__meta">
            <span className="project-card__category">{project.category}</span>
            {project.attribution && (
              <span className="project-card__attribution">{project.attribution}</span>
            )}
          </div>

          <h3 className="project-card__title">{project.title}</h3>
          <p className="project-card__description">{project.description}</p>

          <ul className="project-card__features" aria-label={`${project.title} key features`}>
            {project.keyFeatures.slice(0, isFeatured ? 7 : 5).map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </div>

        <div className="project-card__bottom">
          <ul className="project-card__tech" aria-label={`${project.title} tech stack`}>
            {project.technologies.map((tech) => (
              <li key={tech} className="tech-badge">
                {tech}
              </li>
            ))}
          </ul>

          <div className="project-card__actions">
            <Link to={`/projects/${project.slug}`} className="btn btn--primary project-card__cta">
              <span>View Case Study</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>

            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--secondary"
              >
                <ExternalLink size={15} aria-hidden="true" />
                <span>Live Demo</span>
              </a>
            )}

            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--secondary"
              >
                <Github size={15} aria-hidden="true" />
                <span>GitHub</span>
              </a>
            )}

            {frontendGithubUrl && (
              <a
                href={frontendGithubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--secondary"
              >
                <Github size={15} aria-hidden="true" />
                <span>Frontend Repo</span>
              </a>
            )}

            {backendGithubUrl && (
              <a
                href={backendGithubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--secondary"
              >
                <Github size={15} aria-hidden="true" />
                <span>Backend Repo</span>
              </a>
            )}

            {pypiUrl && (
              <a
                href={pypiUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--secondary"
              >
                <Package size={15} aria-hidden="true" />
                <span>PyPI</span>
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="project-card__visual">
        <ProjectMockup
          type={project.mockupType}
          title={project.title}
          screenshotUrl={project.screenshotUrl}
        />
      </div>
    </article>
  );
}
