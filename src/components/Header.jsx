import React, { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { Menu, X, Phone, Mail, MapPin } from 'lucide-react';
import { site, nav, contact, topbar, booking } from '../data/site.js';
import { lockScroll } from '../lib/lenis.js';
import { ease } from './Motion.jsx';
import { Button, Facebook } from './Bits.jsx';
import Img from './Img.jsx';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();
  const location = useLocation();

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setSolid(y > 40);
    setHidden(y > 420 && y > prev + 2 && !open);
    if (y < prev - 2) setHidden(false);
  });

  useEffect(() => { setOpen(false); }, [location.pathname]);
  useEffect(() => { lockScroll(open); }, [open]);
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header className={`site-header ${solid ? 'is-solid' : ''} ${hidden ? 'is-hidden' : ''} ${open ? 'is-open' : ''}`}>
      <div className="topbar">
        <div className="container topbar__inner">
          <p className="topbar__note"><span className="topbar__pulse" aria-hidden="true" />{topbar.note}</p>
          <div className="topbar__links">
            <a href={contact.tollFreeHref}><Phone size={14} /> {contact.tollFree}</a>
            <a href={contact.phoneHref} className="hide-sm"><Phone size={14} /> {contact.phone}</a>
            <a href={`mailto:${contact.email}`} className="hide-md"><Mail size={14} /> {contact.email}</a>
            <a href={contact.facebook} target="_blank" rel="noopener" className="hide-md"><Facebook size={14} /> Follow Us</a>
            <a href={booking} target="_blank" rel="noopener" className="topbar__cta">{topbar.cta}</a>
          </div>
        </div>
      </div>

      <div className="navbar">
        <div className="container navbar__inner">
          <NavLink to="/" className="brand" aria-label={`${site.name} – home`}>
            <span className="brand__logo"><Img k={site.logo} alt="Tok RV Park Logo" eager sizes="64px" /></span>
            <span className="brand__text">
              <strong>Tok RV Village</strong>
              <small>Campground &amp; Cabins · Alaska</small>
            </span>
          </NavLink>

          <nav className="nav" aria-label="Main">
            {nav.map((n) => (
              <NavLink key={n.to} to={n.to} end className={({ isActive }) => `nav__link ${isActive ? 'is-active' : ''}`}>
                <span>{n.label}</span>
              </NavLink>
            ))}
          </nav>

          <div className="navbar__actions">
            <Button href={booking} className="btn--sm hide-sm">Book Now</Button>
            <button className="burger" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'}>
              {open ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div id="mobile-menu" className="drawer" data-lenis-prevent
            initial={{ clipPath: 'circle(0% at 100% 0%)' }} animate={{ clipPath: 'circle(150% at 100% 0%)' }}
            exit={{ clipPath: 'circle(0% at 100% 0%)' }} transition={{ duration: 0.7, ease }}>
            <motion.nav className="drawer__nav" aria-label="Mobile" initial="hidden" animate="show"
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.2 } } }}>
              {nav.map((n, i) => (
                <motion.div key={n.to} variants={{ hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } }}>
                  <NavLink to={n.to} end className={({ isActive }) => `drawer__link ${isActive ? 'is-active' : ''}`}>
                    <span className="drawer__num">0{i + 1}</span>{n.label}
                  </NavLink>
                </motion.div>
              ))}
            </motion.nav>
            <motion.div className="drawer__contact" initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.6 } }}>
              <a href={contact.tollFreeHref}><Phone size={16} /> {contact.tollFree}</a>
              <a href={contact.phoneHref}><Phone size={16} /> {contact.phone}</a>
              <a href={`mailto:${contact.email}`}><Mail size={16} /> {contact.email}</a>
              <a href={contact.directions} target="_blank" rel="noopener"><MapPin size={16} /> {contact.address}</a>
              <Button href={booking}>Book Now</Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
