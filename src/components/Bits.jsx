import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { img, BASE } from '../lib/media.js';
import Img from './Img.jsx';
import { ease, SplitText } from './Motion.jsx';

const isExternal = (href) => /^(https?:|mailto:|tel:)/.test(href);

// Internal routes use the router; everything else is a normal anchor (external ones open in a new tab).
export function SmartLink({ to, href, children, ...rest }) {
  const target = to || href;
  if (rest.download !== undefined) return <a href={target} {...rest}>{children}</a>; // file download, not a route
  if (!isExternal(target)) return <Link to={target} {...rest}>{children}</Link>;
  const blank = /^https?:/.test(target);
  return <a href={target} {...(blank ? { target: '_blank', rel: 'noopener' } : {})} {...rest}>{children}</a>;
}

// Renders verbatim copy with [text](href) links, **bold** spans and \n line breaks.
export function Rich({ text }) {
  const out = [];
  String(text).split('\n').forEach((line, li) => {
    if (li) out.push(<br key={`br${li}`} />);
    const re = /\[([^\]]+)\]\(([^)]+)\)|\*\*(.+?)\*\*/g;
    let last = 0, m, i = 0;
    while ((m = re.exec(line))) {
      if (m.index > last) out.push(line.slice(last, m.index));
      if (m[1]) out.push(<SmartLink key={`${li}-${i++}`} to={m[2]} className="inline-link">{m[1]}</SmartLink>);
      else out.push(<strong key={`${li}-${i++}`}>{m[3]}</strong>);
      last = re.lastIndex;
    }
    if (last < line.length) out.push(line.slice(last));
  });
  return <>{out}</>;
}

export function Button({ to, href, children, variant = 'primary', icon = true, className = '', ...rest }) {
  const target = to || href;
  const Icon = isExternal(target) ? ArrowUpRight : ArrowRight;
  return (
    <SmartLink to={target} className={`btn btn--${variant} ${className}`} {...rest}>
      <span className="btn__label">{children}</span>
      {icon && <span className="btn__icon"><Icon size={18} strokeWidth={2.2} /></span>}
    </SmartLink>
  );
}

// Milepost marker — the park sits at Mile 1313.4 of the Alaska Highway.
export function Milepost({ className = '' }) {
  return (
    <div className={`milepost ${className}`} aria-label="Mile 1313.4 Alaska Highway">
      <span className="milepost__top">Alaska Hwy</span>
      <span className="milepost__num">1313.4</span>
      <span className="milepost__bottom">Mile</span>
    </div>
  );
}

// Lazy background / feature video. Muted loops autoplay only when on screen; phones get the 720p file.
export function Video({ k, className = '', autoPlay = true, controls = false, eager = false, label }) {
  const m = img(k);
  const ref = useRef(null);
  const [src, setSrc] = useState(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const small = window.matchMedia('(max-width: 760px)').matches || navigator.connection?.saveData;
    const file = small ? m.sm : m.src;
    if (controls) { setSrc(file); return; }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setSrc((s) => s || file); el.play?.().catch(() => {}); }
      else el.pause?.();
    }, { rootMargin: eager ? '200px' : '0px' });
    io.observe(el);
    return () => io.disconnect();
  }, [m.src, m.sm, controls, eager]);
  return (
    <video
      ref={ref}
      className={`video ${className}`}
      poster={m.poster}
      src={src || undefined}
      muted={!controls}
      loop={!controls}
      playsInline
      autoPlay={autoPlay && !controls}
      controls={controls}
      preload={controls ? 'none' : 'metadata'}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    />
  );
}

// Cross-fading, slowly zooming background slideshow (the original pages used Elementor background slideshows).
export function Slideshow({ slides, interval = 5500, className = '' }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (slides.length < 2) return;
    const t = setInterval(() => setI((n) => (n + 1) % slides.length), interval);
    return () => clearInterval(t);
  }, [slides.length, interval]);
  return (
    <div className={`slideshow ${className}`}>
      {slides.map((s, n) => (
        <div key={s.k} className={`slideshow__slide ${n === i ? 'is-active' : ''}`}>
          <Img k={s.k} alt={s.alt} sizes="100vw" eager={n === 0} cover />
        </div>
      ))}
    </div>
  );
}

// Inner-page header: parallax media, page name (the original H2) and the page's lead heading.
export function PageHero({ title, lead, slides, image, children, eyebrow }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '28%']);
  const scale = useTransform(scrollYProgress, [0, 1], [1.04, 1.18]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  return (
    <section ref={ref} className="page-hero">
      <motion.div className="page-hero__media" style={{ y, scale }}>
        {slides ? <Slideshow slides={slides} /> : <Img k={image.k} alt={image.alt} sizes="100vw" eager cover />}
      </motion.div>
      <div className="page-hero__shade" />
      <Contours className="page-hero__contours" />
      <motion.div className="page-hero__content container" style={{ opacity: fade }}>
        {eyebrow && <motion.p className="eyebrow eyebrow--light" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.8, ease }}>{eyebrow}</motion.p>}
        <SplitText as="h2" text={title} className="page-hero__title" immediate delay={0.45} />
        {lead && (
          <motion.h2 className="page-hero__lead" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 1, ease }}>
            {lead}
          </motion.h2>
        )}
        {children}
      </motion.div>
      <div className="page-hero__ridge" aria-hidden="true"><Ridge /></div>
    </section>
  );
}

// Mountain-ridge silhouette used as a section divider.
export function Ridge({ className = '' }) {
  return (
    <svg className={`ridge ${className}`} viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 120V78l88-30 64 22 96-52 74 40 58-18 112 58 92-62 70 30 84-46 118 70 66-26 92 34 104-60 82 42 70-22 90 46 80-26v60z" />
    </svg>
  );
}

// Topographic contour lines (decorative).
export function Contours({ className = '' }) {
  return (
    <svg className={`contours ${className}`} viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {Array.from({ length: 9 }, (_, i) => (
        <path key={i} d={`M-50 ${120 + i * 48} C 120 ${60 + i * 52}, 260 ${200 + i * 40}, 420 ${130 + i * 46} S 700 ${70 + i * 50}, 860 ${150 + i * 44}`} />
      ))}
    </svg>
  );
}

// Animated northern-lights ribbons (pure CSS/SVG, paused for reduced-motion users).
export function Aurora({ className = '' }) {
  return (
    <div className={`aurora ${className}`} aria-hidden="true">
      <span /><span /><span />
    </div>
  );
}

// Star-rating animation from the original site (Lottie JSON from the media library), played when visible.
export function LottieStars({ k, className = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    let anim, io, cancelled = false;
    io = new IntersectionObserver(async ([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const lottie = (await import('lottie-web/build/player/lottie_light.js')).default;
      if (cancelled || !ref.current) return;
      anim = lottie.loadAnimation({ container: ref.current, renderer: 'svg', loop: false, autoplay: true, path: BASE + `/media/${k}` });
    }, { threshold: 0.4 });
    if (ref.current) io.observe(ref.current);
    return () => { cancelled = true; io?.disconnect(); anim?.destroy(); };
  }, [k]);
  return <div ref={ref} className={`lottie ${className}`} role="img" aria-label="5 out of 5 stars" />;
}

// lucide-react 1.x dropped brand icons, so the Facebook "f" is inlined.
export function Facebook({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4V10.5H7.8v3h2.6V21h3.1z" />
    </svg>
  );
}

export function Eyebrow({ children, light }) {
  return <p className={`eyebrow ${light ? 'eyebrow--light' : ''}`}>{children}</p>;
}

export { AnimatePresence };
