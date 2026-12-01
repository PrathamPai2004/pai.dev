import { GraduationCap } from 'lucide-react';
import { educationData } from '../../data/education';
import { Reveal, StaggerGroup, StaggerItem } from '../Motion/Reveal';
import './Education.css';

export function Education() {
  return (
    <section id="education" className="section" aria-labelledby="education-heading">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-eyebrow">Education</span>
            <h2 id="education-heading" className="section-title">
              Academic foundation.
            </h2>
          </div>
        </Reveal>

        <StaggerGroup className="edu-timeline">
          {educationData.map((edu) => (
            <StaggerItem key={edu.id} className="edu-timeline__item">
              <div className="edu-card">
                <div className="edu-card__main">
                  <span className="edu-card__icon" aria-hidden="true">
                    <GraduationCap size={18} />
                  </span>
                  <div>
                    <h3 className="edu-card__degree">{edu.degree}</h3>
                    <p className="edu-card__institution">{edu.institution}</p>
                    {edu.field && <p className="edu-card__field">{edu.field}</p>}
                  </div>
                </div>

                <div className="edu-card__meta">
                  <span className="edu-card__duration">{edu.duration}</span>
                  <span className="edu-card__score">
                    {edu.scoreLabel}: <strong>{edu.scoreValue}</strong>
                  </span>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
