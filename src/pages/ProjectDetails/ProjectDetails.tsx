import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Package,
  ShieldCheck,
} from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { projectsData } from '../../data/projects';
import { personalData } from '../../data/personal';
import { ProjectMockup } from '../../components/Projects/ProjectMockup';
import './ProjectDetails.css';

export function ProjectDetails() {
  const { slug } = useParams<{ slug: string }>();
  const prefersReducedMotion = useReducedMotion();

  const currentIndex = projectsData.findIndex((item) => item.slug === slug);
  const project = currentIndex >= 0 ? projectsData[currentIndex] : undefined;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (project) {
      document.title = `${project.title} — Case Study | ${personalData.name}`;
    } else {
      document.title = `Project Not Found | ${personalData.name}`;
    }
  }, [project]);

  if (!project) {
    return (
      <section className="section case-study-empty">
        <div className="container">
          <div className="case-study-empty__card">
            <span className="section-eyebrow">404 / Case Study</span>
            <h1 className="section-title">Project case study not found.</h1>
            <p className="section-subtitle">
              The project you requested does not exist or may have been moved.
            </p>
            <div className="case-study-empty__actions">
              <Link to="/" className="btn btn--primary">
                <ArrowLeft size={16} aria-hidden="true" />
                <span>Back to Portfolio</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const prevProject = currentIndex > 0 ? projectsData[currentIndex - 1] : null;
  const nextProject =
    currentIndex < projectsData.length - 1 ? projectsData[currentIndex + 1] : null;

  const { githubUrl, pypiUrl, liveUrl, frontendGithubUrl, backendGithubUrl } = project.links;
  const hasExternalLinks = Boolean(
    githubUrl || pypiUrl || liveUrl || frontendGithubUrl || backendGithubUrl
  );

  return (
    <article className="case-study">
      <div className="container">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="case-study__breadcrumb">
            <Link to="/" state={{ scrollTo: 'projects' }} className="case-study__back">
              <ArrowLeft size={15} aria-hidden="true" />
              <span>Back to Projects</span>
            </Link>
          </div>

          <header className="case-study__header">
            <div className="case-study__meta">
              <span className="case-study__category">{project.category}</span>
              {project.attribution && (
                <span className="case-study__attribution">{project.attribution}</span>
              )}
            </div>

            <h1 className="case-study__title">{project.title}</h1>
            <p className="case-study__summary">{project.description}</p>

            <ul className="case-study__tech" aria-label="Technologies used">
              {project.technologies.map((tech) => (
                <li key={tech} className="tech-badge">
                  {tech}
                </li>
              ))}
            </ul>

            {hasExternalLinks && (
              <div className="case-study__links">
                {liveUrl && (
                  <a
                    href={liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--primary"
                  >
                    <ExternalLink size={15} aria-hidden="true" />
                    <span>Live Website</span>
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
                    <span>GitHub Repository</span>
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
                    <span>Frontend Repository</span>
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
                    <span>Backend Repository</span>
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
                    <span>PyPI Package</span>
                  </a>
                )}
              </div>
            )}
          </header>

          {project.caseStudy.confidentialityNotice && (
            <div className="case-study__notice" role="note">
              <ShieldCheck size={18} className="case-study__notice-icon" aria-hidden="true" />
              <p>{project.caseStudy.confidentialityNotice}</p>
            </div>
          )}

          <div className="case-study__visual">
            <ProjectMockup
              type={project.mockupType}
              title={project.title}
              screenshotUrl={project.screenshotUrl}
            />
          </div>

          <div className="case-study__grid">
            <section className="case-study__block" aria-labelledby="overview-title">
              <h2 id="overview-title">Overview</h2>
              <p>{project.caseStudy.overview}</p>
            </section>

            <section className="case-study__block" aria-labelledby="context-title">
              <h2 id="context-title">Role &amp; Context</h2>
              <p>{project.caseStudy.roleAndContext}</p>
            </section>

            <section
              className="case-study__block case-study__block--full"
              aria-labelledby="features-title"
            >
              <h2 id="features-title">Key Capabilities</h2>
              <ul className="case-study__features">
                {project.keyFeatures.map((feature) => (
                  <li key={feature}>
                    <CheckCircle2 size={16} aria-hidden="true" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="case-study__block" aria-labelledby="arch-title">
              <h2 id="arch-title">Architecture Highlights</h2>
              <ul className="case-study__list">
                {project.caseStudy.architectureHighlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="case-study__block" aria-labelledby="decisions-title">
              <h2 id="decisions-title">Engineering Decisions</h2>
              <ul className="case-study__list">
                {project.caseStudy.engineeringDecisions.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          </div>

          <nav className="case-study__pager" aria-label="Case study pagination">
            {prevProject ? (
              <Link to={`/projects/${prevProject.slug}`} className="pager-card">
                <span className="pager-card__dir">
                  <ArrowLeft size={14} aria-hidden="true" />
                  Previous Project
                </span>
                <span className="pager-card__title">{prevProject.title}</span>
              </Link>
            ) : (
              <div />
            )}

            {nextProject ? (
              <Link
                to={`/projects/${nextProject.slug}`}
                className="pager-card pager-card--next"
              >
                <span className="pager-card__dir">
                  Next Project
                  <ArrowRight size={14} aria-hidden="true" />
                </span>
                <span className="pager-card__title">{nextProject.title}</span>
              </Link>
            ) : (
              <div />
            )}
          </nav>
        </motion.div>
      </div>
    </article>
  );
}
