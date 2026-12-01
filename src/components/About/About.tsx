import { Code2, Cpu, Database, Layout, MapPin, Server } from 'lucide-react';
import { personalData, type AboutCardData } from '../../data/personal';
import { BentoCard, BentoGrid } from '../BentoGrid/BentoGrid';
import { Reveal } from '../Motion/Reveal';
import './About.css';

function renderCardIcon(variant: AboutCardData['variant']) {
  switch (variant) {
    case 'intro':
      return <Code2 size={18} />;
    case 'backend':
      return <Server size={18} />;
    case 'frontend':
      return <Layout size={18} />;
    case 'database':
      return <Database size={18} />;
    case 'ai':
      return <Cpu size={18} />;
    case 'location':
      return <MapPin size={18} />;
  }
}

export function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-eyebrow">About Me</span>
            <h2 id="about-heading" className="section-title">
              Engineering focus, from API contracts to user interfaces.
            </h2>
            <p className="section-subtitle">
              A concise snapshot of how I approach backend architecture, full-stack delivery, and emerging AI workflows.
            </p>
          </div>
        </Reveal>

        <BentoGrid className="about-bento">
          {personalData.aboutCards.map((card) => (
            <BentoCard key={card.id} className={`about-card about-card--${card.variant}`}>
              <div className="about-card__top">
                <div className="about-card__header">
                  <span className="about-card__eyebrow">{card.eyebrow}</span>
                  <span className="about-card__icon" aria-hidden="true">
                    {renderCardIcon(card.variant)}
                  </span>
                </div>
                <h3 className="about-card__title">{card.title}</h3>
                <p className="about-card__description">{card.description}</p>
              </div>

              {card.variant === 'backend' && (
                <div className="about-card__mini-diagram" aria-hidden="true">
                  <div className="mini-pipeline">
                    <span>Request</span>
                    <span className="mini-pipeline__arrow">→</span>
                    <span>Validation</span>
                    <span className="mini-pipeline__arrow">→</span>
                    <span>Domain Logic</span>
                  </div>
                </div>
              )}

              {card.highlights && card.highlights.length > 0 && (
                <ul className="about-card__tags" aria-label={`${card.title} highlights`}>
                  {card.highlights.map((tag) => (
                    <li key={tag} className="tech-badge">
                      {tag}
                    </li>
                  ))}
                </ul>
              )}
            </BentoCard>
          ))}
        </BentoGrid>
      </div>
    </section>
  );
}
