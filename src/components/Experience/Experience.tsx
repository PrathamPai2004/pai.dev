import { Briefcase, Calendar } from 'lucide-react';
import { experienceData } from '../../data/experience';
import { Reveal, StaggerGroup, StaggerItem } from '../Motion/Reveal';
import './Experience.css';

export function Experience() {
  return (
    <section id="experience" className="section section--alt" aria-labelledby="experience-heading">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-eyebrow">Experience</span>
            <h2 id="experience-heading" className="section-title">
              Where I’ve engineered systems in production and training.
            </h2>
            <p className="section-subtitle">
              Building FinTech underwriting workflows, full-stack web applications, and Java enterprise foundations.
            </p>
          </div>
        </Reveal>

        <StaggerGroup className="timeline">
          {experienceData.map((item) => (
            <StaggerItem key={item.id} className="timeline__item">
              <div
                className={`timeline__marker ${item.current ? 'timeline__marker--current' : ''}`}
                aria-hidden="true"
              />

              <article className="timeline__card">
                <div className="timeline__header">
                  <div>
                    <div className="timeline__company-row">
                      <h3 className="timeline__company">{item.company}</h3>
                      {item.current && <span className="timeline__current-badge">Current</span>}
                    </div>
                    <p className="timeline__role">
                      <Briefcase size={14} aria-hidden="true" />
                      <span>
                        {item.role}
                        {item.employmentType ? ` (${item.employmentType})` : ''}
                      </span>
                    </p>
                  </div>

                  <span className="timeline__duration">
                    <Calendar size={13} aria-hidden="true" />
                    {item.duration}
                  </span>
                </div>

                <p className="timeline__description">{item.description}</p>

                {item.responsibilities && item.responsibilities.length > 0 && (
                  <ul className="timeline__responsibilities" aria-label={`${item.company} responsibilities`}>
                    {item.responsibilities.map((resp) => (
                      <li key={resp}>{resp}</li>
                    ))}
                  </ul>
                )}

                {item.technologies && item.technologies.length > 0 && (
                  <ul className="timeline__tech" aria-label={`${item.company} technologies`}>
                    {item.technologies.map((tech) => (
                      <li key={tech} className="tech-badge">
                        {tech}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
