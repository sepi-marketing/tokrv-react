import React, { useEffect } from 'react';
import { useLocation } from 'react-router';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { findRoute } from './routes.js';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import SmoothScroll, { ScrollProgress } from './components/SmoothScroll.jsx';
import AccessibilityTools from './components/AccessibilityTools.jsx';
import Analytics from './components/Analytics.jsx';
import { ease } from './components/Motion.jsx';
import { scrollToTop } from './lib/lenis.js';

import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Activities from './pages/Activities.jsx';
import Gallery from './pages/Gallery.jsx';
import Policy from './pages/Policy.jsx';
import ResortMap from './pages/ResortMap.jsx';
import Contact from './pages/Contact.jsx';
import NotFound from './pages/NotFound.jsx';

const pages = { home: Home, about: About, activities: Activities, gallery: Gallery, policy: Policy, map: ResortMap, contact: Contact };
const useIsoLayoutEffect = typeof window !== 'undefined' ? React.useLayoutEffect : useEffect;

function Page({ children }) {
  // AnimatePresence mode="wait": the new page mounts after the old one has faded, so jump to the top now.
  useIsoLayoutEffect(() => { scrollToTop(true); }, []);
  return (
    <motion.main id="main" initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { duration: 0.5, delay: 0.15 } }} exit={{ opacity: 0, transition: { duration: 0.3 } }}>
      {/* Page-change curtain: a spruce-green panel with an aurora edge that lifts away. */}
      <motion.div className="curtain" aria-hidden="true" initial={{ y: '0%' }} animate={{ y: '-105%' }} transition={{ duration: 0.95, ease, delay: 0.1 }}>
        <motion.span className="curtain__mark" initial={{ opacity: 1, y: 0 }} animate={{ opacity: 0, y: -30 }} transition={{ duration: 0.4 }}>Mile 1313.4</motion.span>
      </motion.div>
      {children}
    </motion.main>
  );
}

export default function App() {
  const location = useLocation();
  const route = findRoute(location.pathname);

  useEffect(() => {
    document.title = route?.title || 'Page not found – TOK AK RV VILLAGE CAMPGROUND & CABINS';
  }, [route]);

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll />
      <ScrollProgress />
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <AnimatePresence mode="wait" initial={false}>
        <Page key={location.pathname}>{route ? React.createElement(pages[route.page], { path: route.path }) : <NotFound />}</Page>
      </AnimatePresence>
      <Footer />
      <AccessibilityTools />
      <Analytics />
    </MotionConfig>
  );
}
