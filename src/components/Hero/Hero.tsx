import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDownRight,
  Database,
  Download,
  Github,
  Layers,
  MapPin,
  Server,
  Terminal,
} from 'lucide-react';
import profileHeroImg from '../../assets/profile_hero.jpg';
import { personalData } from '../../data/personal';
import './Hero.css';

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const handleExploreClick = () => {
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="hero" aria-labelledby="hero-headline">
      <div className="hero__grid-bg" aria-hidden="true" />
      <div className="container hero__container">
        <motion.div
          className="hero__content"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero__top-meta">
            {personalData.availability.enabled && (
              <div className="hero__availability" role="status">
                <span className="hero__availability-dot" aria-hidden="true" />
                <span>{personalData.availability.label}</span>
              </div>
            )}

            <div className="hero__meta-pills">
              <span className="hero__meta-item">
                <MapPin size={13} aria-hidden="true" />
                {personalData.location}
              </span>
              {personalData.focusAreas.map((area) => (
                <span key={area} className="hero__meta-item">
                  <span className="hero__meta-sep" aria-hidden="true">
                    /
                  </span>
                  {area}
                </span>
              ))}
            </div>
          </div>

          <div className="hero__identity">
            <p className="hero__name">{personalData.name}</p>
            <p className="hero__role">{personalData.title}</p>
          </div>

          <h1 id="hero-headline" className="hero__headline">
            {personalData.headline}
          </h1>

          <p className="hero__positioning">
            <Terminal size={15} className="hero__positioning-icon" aria-hidden="true" />
            <span>{personalData.corePositioning}</span>
          </p>

          <p className="hero__description">{personalData.supportingDescription}</p>

          <ul className="hero__badges" aria-label="Core technologies">
            {personalData.heroTechBadges.map((tech) => (
              <li key={tech} className="tech-badge">
                {tech}
              </li>
            ))}
          </ul>

          <div className="hero__actions">
            <button type="button" className="btn btn--primary" onClick={handleExploreClick}>
              <span>Explore My Work</span>
              <ArrowDownRight size={16} aria-hidden="true" />
            </button>

            <a
              href={personalData.links.resumeUrl}
              download={personalData.links.resumeFileName}
              className="btn btn--secondary"
            >
              <Download size={16} aria-hidden="true" />
              <span>Download Resume</span>
            </a>

            <a
              href={personalData.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--secondary"
            >
              <Github size={16} aria-hidden="true" />
              <span>GitHub</span>
            </a>
          </div>
        </motion.div>

        <motion.aside
          className="hero__visual"
          aria-label="Developer portrait and engineering montage"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-montage">
            {/* Primary portrait frame */}
            <div className="montage-tile montage-tile--portrait">
              <img
                src={profileHeroImg}
                alt="Prathamesh Prakash Pai"
                className="montage-tile__img montage-tile__img--primary"
              />
              <div className="montage-tile__scrim" aria-hidden="true" />
              <div className="montage-tile__caption">
                <span className="montage-tile__caption-name">Prathamesh Pai</span>
                <span className="montage-tile__caption-sub">Bengaluru · IN</span>
              </div>
            </div>

            {/* Top-right engineering spec card */}
            <div className="montage-tile montage-tile--spec">
              <div className="montage-spec__top">
                <span className="montage-spec__icon" aria-hidden="true">
                  <Server size={14} />
                </span>
                <span className="montage-spec__tag">API Layer</span>
              </div>
              <p className="montage-spec__title">FastAPI &amp; Python</p>
              <p className="montage-spec__sub">REST · OpenAPI · Workflows</p>
            </div>

            {/* Middle-right monochrome close-up montage crop */}
            <div className="montage-tile montage-tile--detail" aria-hidden="true">
              <img
                src={profileHeroImg}
                alt=""
                className="montage-tile__img montage-tile__img--mono"
              />
              <div className="montage-detail__overlay">
                <span className="montage-detail__badge">
                  <Layers size={12} />
                  Systems First
                </span>
              </div>
            </div>

            {/* Bottom full-width data & interface strip */}
            <div className="montage-tile montage-tile--strip">
              <div className="montage-strip__item">
                <Database size={14} className="montage-strip__icon" aria-hidden="true" />
                <div>
                  <span className="montage-strip__label">Data Layer</span>
                  <span className="montage-strip__value">PostgreSQL · MongoDB</span>
                </div>
              </div>
              <div className="montage-strip__divider" aria-hidden="true" />
              <div className="montage-strip__item">
                <span className="montage-strip__dot" aria-hidden="true" />
                <div>
                  <span className="montage-strip__label">Interface</span>
                  <span className="montage-strip__value">React · TypeScript</span>
                </div>
              </div>
            </div>

            {/* Subtle overlapping floating pill */}
            <div className="montage-floating-pill" aria-hidden="true">
              <span className="montage-floating-pill__dot" />
              <span>system-architecture.ts</span>
            </div>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
