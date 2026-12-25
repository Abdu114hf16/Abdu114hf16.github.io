import { lazy, Suspense, useEffect } from 'react';
import { Navigate, Outlet, Route, Routes, useLocation } from 'react-router';
import Nav from './components/Nav';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';

const Home = lazy(() => import('./pages/Home'));
const Experience = lazy(() => import('./pages/Experience'));
const Cv = lazy(() => import('./pages/Cv'));
const Projects = lazy(() => import('./pages/Projects'));
const Contact = lazy(() => import('./pages/Contact'));
const Article = lazy(() => import('./pages/articles/Article'));
const PsDashboard = lazy(() => import('./pages/dashboard/PsDashboard'));
const NotFound = lazy(() => import('./pages/NotFound'));

/** Map old static-site URLs (kept alive by inbound links) to new routes. */
const LEGACY: Record<string, string> = {
  '/index.html': '/',
  '/cv.html': '/cv',
  '/projects.html': '/projects',
  '/contact.html': '/contact',
  '/blog/medical-cost-prediction.html': '/projects/medical-cost-prediction',
  '/blog/playstation-disc-sentiment.html': '/projects/playstation-disc-sentiment',
  '/blog/eventia.html': '/projects/eventia',
  '/blog/commercial-flights-delays.html': '/projects/commercial-flights-delays',
  '/blog/ps-disc-dashboard.html': '/projects/playstation-disc-sentiment/dashboard',
};

/**
 * Scroll position on navigation.
 *
 * Without a hash this is the usual "start at the top". With one it has to
 * survive a route that has not rendered yet: /cv#education from any other page
 * mounts a lazily loaded CV chunk, so the target element does not exist on
 * the frame the URL changes. Polling a bounded number of frames covers the
 * chunk fetch without ever looping forever on a hash that matches nothing.
 *
 * Focus moves with the scroll, so a keyboard user who follows a section link
 * continues from that section instead of from the top of the document.
 */
function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }

    const id = decodeURIComponent(hash.slice(1));
    let frames = 0;
    let raf = 0;

    const settle = () => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ block: 'start' });
        if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
        el.focus({ preventScroll: true });
        return;
      }
      // ~1s at 60fps. If the id never appears the page simply stays put.
      if (frames++ < 60) raf = requestAnimationFrame(settle);
    };

    raf = requestAnimationFrame(settle);
    return () => cancelAnimationFrame(raf);
  }, [pathname, hash]);

  return null;
}

function Layout() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Nav />
      <Suspense fallback={<div className="wrap" style={{ minHeight: '60vh' }} />}>
        <Outlet />
      </Suspense>
      <Footer />
      <BackToTop />
    </>
  );
}

export default function App() {
  const { pathname, hash } = useLocation();
  const legacy = LEGACY[pathname] ?? (pathname.startsWith('/blog/') ? '/projects' : null);
  if (legacy) return <Navigate to={legacy} replace />;
  if (pathname === '/' && hash === '#experience') return <Navigate to="/experience" replace />;
  if (pathname === '/' && hash === '#selected-work') return <Navigate to="/projects" replace />;

  return (
    <>
      <ScrollManager />
      <Routes>
        {/* Dashboard renders standalone: it is its own full-view artifact. */}
        <Route
          path="/projects/playstation-disc-sentiment/dashboard"
          element={
            <Suspense fallback={null}>
              <PsDashboard />
            </Suspense>
          }
        />
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/cv" element={<Cv />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<Article />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}
