import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ChangelogPage } from './pages/ChangelogPage';
import { DownloadsPage } from './pages/DownloadsPage';
import { GuidePage } from './pages/GuidePage';
import { HomePage } from './pages/HomePage';
import type { PageRoute } from './types/site';

function parseRouteFromLocation(): { route: PageRoute; anchor?: string } {
  if (typeof window === 'undefined') {
    return { route: '/' };
  }
  const rawPath = window.location.pathname.replace(/\/+$/, '') || '/';
  const route: PageRoute =
    rawPath === '/downloads'
      ? '/downloads'
      : rawPath === '/guide'
      ? '/guide'
      : rawPath === '/changelog'
      ? '/changelog'
      : '/';
  const rawHash = window.location.hash.replace(/^#/, '').trim();
  return {
    route,
    anchor: rawHash || undefined
  };
}

function getPageTitle(route: PageRoute): string {
  if (route === '/downloads') return '下载桌面端 | Lacewing';
  if (route === '/guide') return '使用指南 | Lacewing';
  if (route === '/changelog') return '更新日志 | Lacewing';
  return 'Lacewing | 面向 LC-IDE 的桌面端 AI 开发与配置工作台';
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function App() {
  const [locationState, setLocationState] = useState(parseRouteFromLocation);

  const navigate = useCallback((route: PageRoute, anchor?: string) => {
    const cleanAnchor = anchor?.replace(/^#/, '').trim();
    const targetUrl = cleanAnchor ? `${route}#${cleanAnchor}` : route;

    if (typeof window !== 'undefined') {
      const currentFull = `${window.location.pathname.replace(/\/+$/, '') || '/'}${window.location.hash}`;
      if (currentFull !== targetUrl) {
        window.history.pushState({ route, anchor: cleanAnchor }, '', targetUrl);
      }
    }

    setLocationState({ route, anchor: cleanAnchor });

    if (typeof window !== 'undefined') {
      const behavior: ScrollBehavior = prefersReducedMotion() ? 'auto' : 'smooth';
      if (cleanAnchor) {
        window.requestAnimationFrame(() => {
          window.setTimeout(() => {
            const el = document.getElementById(cleanAnchor);
            if (el) {
              el.scrollIntoView({ behavior, block: 'start' });
            }
          }, 40);
        });
      } else {
        window.scrollTo({ top: 0, behavior });
      }
    }
  }, []);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.title = getPageTitle(locationState.route);
    }
  }, [locationState.route]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handlePopState = () => {
      setLocationState(parseRouteFromLocation());
    };
    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handlePopState);
    };
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[var(--lw-bg)] text-[var(--lw-ink)]">
      <Navbar
        currentRoute={locationState.route}
        currentAnchor={locationState.anchor}
        onNavigate={navigate}
      />

      <main className="flex-1">
        {locationState.route === '/downloads' ? (
          <DownloadsPage onNavigate={navigate} />
        ) : locationState.route === '/guide' ? (
          <GuidePage initialAnchor={locationState.anchor} onNavigate={navigate} />
        ) : locationState.route === '/changelog' ? (
          <ChangelogPage onNavigate={navigate} />
        ) : (
          <HomePage onNavigate={navigate} />
        )}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}

export default App;
