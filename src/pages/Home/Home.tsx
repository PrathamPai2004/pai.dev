import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Hero } from '../../components/Hero/Hero';
import { About } from '../../components/About/About';
import { Experience } from '../../components/Experience/Experience';
import { Projects } from '../../components/Projects/Projects';
import { Skills } from '../../components/Skills/Skills';
import { Education } from '../../components/Education/Education';
import { Notes } from '../../components/Notes/Notes';
import { Contact } from '../../components/Contact/Contact';
import { personalData } from '../../data/personal';

interface HomeLocationState {
  scrollTo?: string;
}

export function Home() {
  const location = useLocation();

  useEffect(() => {
    document.title = `${personalData.name} — ${personalData.title}`;
  }, []);

  useEffect(() => {
    const state = location.state as HomeLocationState | null;
    if (state?.scrollTo) {
      const target = document.getElementById(state.scrollTo);
      if (target) {
        window.setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
      }
      return;
    }

    if (location.hash) {
      const id = location.hash.replace('#', '');
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [location]);

  return (
    <>
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Education />
      <Notes />
      <Contact />
    </>
  );
}
