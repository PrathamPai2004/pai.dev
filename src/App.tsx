import { lazy, Suspense } from 'react';
import { MotionConfig } from 'framer-motion';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Navbar } from './components/Navbar/Navbar';
import { Footer } from './components/Footer/Footer';
import { Home } from './pages/Home/Home';
import { useTheme } from './hooks/useTheme';

const ProjectDetails = lazy(() =>
  import('./pages/ProjectDetails/ProjectDetails').then((mod) => ({
    default: mod.ProjectDetails,
  }))
);

function RouteLoadingFallback() {
  return (
    <div className="container" style={{ paddingBlock: '96px', color: 'var(--text-secondary)' }}>
      Loading case study...
    </div>
  );
}

export function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <Navbar theme={theme} onToggleTheme={toggleTheme} />

        <main id="main-content">
          <Suspense fallback={<RouteLoadingFallback />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/projects/:slug" element={<ProjectDetails />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </Suspense>
        </main>

        <Footer />
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
