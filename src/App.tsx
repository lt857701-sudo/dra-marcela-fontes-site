import { useEffect } from 'react';
import { BrowserRouter, useLocation } from 'react-router-dom';
import { PageTransition } from './components/PageTransition';
import { SiteLayout } from './layouts/SiteLayout';
import { ScrollTrigger } from './lib/gsap';
import { AppRoutes } from './routes/AppRoutes';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }

    const rafId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    const timerId = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 280);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(timerId);
    };
  }, [pathname, hash]);

  useEffect(() => {
    const handleLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', handleLoad);

    let cancelled = false;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) ScrollTrigger.refresh();
      });
    }

    return () => {
      cancelled = true;
      window.removeEventListener('load', handleLoad);
    };
  }, []);

  return null;
}

export function AppContent() {
  return (
    <>
      <ScrollToTop />
      <PageTransition />
      <SiteLayout>
        <AppRoutes />
      </SiteLayout>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
