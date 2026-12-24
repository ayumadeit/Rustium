import { useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { OceanScenery } from './components/OceanScenery';
import { TwilightScenery } from './components/TwilightScenery';
import { SakuraAmbientBg } from './components/SakuraAmbientBg';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { GalleryPage } from './pages/GalleryPage';
import { TechnologyPage } from './pages/TechnologyPage';
import { MobsPage } from './pages/MobsPage';
import { DocsPage } from './pages/DocsPage';
import { AboutPage } from './pages/AboutPage';
import { DownloadPage } from './pages/DownloadPage';
import type { PageRoute } from './data/siteConfig';

const VALID_ROUTES: PageRoute[] = [
  'home',
  'gallery',
  'technology',
  'mobs',
  'docs',
  'about',
  'download',
];

function getRouteFromHash(): PageRoute {
  if (typeof window === 'undefined') return 'home';
  const raw = window.location.hash.replace(/^#\/?/, '').trim().toLowerCase();
  return VALID_ROUTES.includes(raw as PageRoute) ? (raw as PageRoute) : 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(getRouteFromHash);

  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('rustium-theme') === 'twilight' ? 'twilight' : 'ocean';
    } catch {
      return 'ocean';
    }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('rustium-theme', theme);
    } catch {
      // storage unavailable: the choice lasts for this visit
    }
  }, [theme]);

  const navigate = useCallback((page: PageRoute) => {
    setCurrentPage(page);
    const nextHash = `#${page}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const syncFromHash = () => {
      setCurrentPage(getRouteFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', syncFromHash);
    window.addEventListener('popstate', syncFromHash);
    return () => {
      window.removeEventListener('hashchange', syncFromHash);
      window.removeEventListener('popstate', syncFromHash);
    };
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case 'gallery':
        return <GalleryPage onNavigate={navigate} />;
      case 'technology':
        return <TechnologyPage onNavigate={navigate} />;
      case 'mobs':
        return <MobsPage onNavigate={navigate} />;
      case 'docs':
        return <DocsPage onNavigate={navigate} />;
      case 'about':
        return <AboutPage onNavigate={navigate} />;
      case 'download':
        return <DownloadPage onNavigate={navigate} />;
      case 'home':
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <div className="relative min-h-screen bg-[var(--c120B16)] text-[var(--cF9F0F4)]">
      {theme === 'ocean' ? (
        <OceanScenery page={currentPage} />
      ) : (
        <>
          <TwilightScenery />
          <SakuraAmbientBg />
        </>
      )}
      <Navbar currentPage={currentPage} onNavigate={navigate} theme={theme} onToggleTheme={() => setTheme((t) => (t === 'ocean' ? 'twilight' : 'ocean'))} />

      <main key={currentPage} className="relative z-10 min-h-[70vh]">
        {renderPage()}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
