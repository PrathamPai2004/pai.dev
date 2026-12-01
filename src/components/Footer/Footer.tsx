import { useLocation, useNavigate } from 'react-router-dom';
import { Github, Linkedin, Mail } from 'lucide-react';
import { personalData } from '../../data/personal';
import './Footer.css';

const FOOTER_NAV = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
] as const;

export function Footer() {
  const year = new Date().getFullYear();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLinkClick = (sectionId: string) => {
    if (location.pathname === '/') {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return;
    }
    navigate('/', { state: { scrollTo: sectionId } });
  };

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__top">
          <div className="footer__brand-block">
            <a
              href="/#home"
              className="footer__brand"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('home');
              }}
            >
              {personalData.name}
            </a>
            <p className="footer__tagline">{personalData.footer.text}</p>
          </div>

          <nav className="footer__nav" aria-label="Footer navigation">
            {FOOTER_NAV.map((item) => (
              <a
                key={item.id}
                href={`/#${item.id}`}
                className="footer__nav-link"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="footer__socials">
            <a
              href={personalData.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__social-link"
              aria-label="GitHub profile"
            >
              <Github size={17} aria-hidden="true" />
            </a>
            <a
              href={personalData.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__social-link"
              aria-label="LinkedIn profile"
            >
              <Linkedin size={17} aria-hidden="true" />
            </a>
            <a
              href={`mailto:${personalData.links.email}`}
              className="footer__social-link"
              aria-label="Send email"
            >
              <Mail size={17} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copyright">
            © {year} {personalData.name}. All rights reserved.
          </p>
          <p className="footer__location">{personalData.location}</p>
        </div>
      </div>
    </footer>
  );
}
