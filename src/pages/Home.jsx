import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { ChevronDown, Quote } from 'lucide-react';
import { home } from '../data/content.js';
import { booking } from '../data/site.js';
import Img from '../components/Img.jsx';
import { Reveal, SplitText, ScrollWords, ClipReveal, CountUp, Stagger, StaggerItem, ease } from '../components/Motion.jsx';
import { Button, Milepost, Video, Contours, Aurora, LottieStars, SmartLink } from '../components/Bits.jsx';
import { scrollToId } from '../lib/lenis.js';

const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

function useMedia(q, initial = false) {
  const [m, setM] = useState(initial);
  useEffect(() => {
    const mq = window.matchMedia(q);
    const on = () => setM(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, [q]);
  return m;
}

function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.86]);
  const radius = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-40%']);
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  return (
    <section ref={ref} className="hero">
      <motion.div className="hero__frame" style={{ scale, borderRadius: radius }}>
        <motion.div className="hero__media" style={{ y }}>
          <Video k={home.hero.video} eager className="hero__video" />
        </motion.div>
        <div className="hero__shade" />
        <Aurora className="hero__aurora" />
      </motion.div>
      <motion.div className="hero__content container" style={{ y: textY, opacity: fade }}>
        <motion.div initial={{ opacity: 0, scale: 0.8, rotate: -6 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 1, ease, delay: 0.3 }}>
          <Milepost />
        </motion.div>
        <motion.p className="eyebrow eyebrow--light" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.8, ease }}>
          Tok, Alaska · Since 1986
        </motion.p>
        <SplitText as="h1" text={home.hero.h1} className="hero__title" immediate delay={0.55} stagger={0.06} />
        <motion.div className="hero__actions" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3, duration: 0.9, ease }}>
          <Button href={booking}>Book Now</Button>
          <Button to="/gallery-2/" variant="ghost">Explore the park</Button>
        </motion.div>
      </motion.div>
      <button className="hero__cue" onClick={() => scrollToId('season', -40)} aria-label="Scroll to content">
        <span>Scroll</span><ChevronDown size={18} />
      </button>
    </section>
  );
}

function Season() {
  const { season } = home;
  return (
    <section id="season" className="season">
      <div className="container">
        <Reveal className="season__card">
          <Contours className="season__contours" />
          <div className="season__badge">
            <CountUp value="40" className="season__num" />
            <span>seasons on the<br />Alaska Highway</span>
          </div>
          <div className="season__text">
            <p className="eyebrow eyebrow--light">Season notice</p>
            <h2>{season.h2}</h2>
            <p>{season.p}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const amenities = ['Full hookups', 'Big-rig pull-throughs', 'Cabins', 'Glamping tents', 'Tent sites', 'Wi-Fi & cable TV', 'Non-metered showers', 'Laundry', 'Gift shop', 'Car wash', 'BBQ & picnic area'];

function Marquee() {
  const row = [...amenities, ...amenities];
  return (
    <div className="marquee" aria-label="Amenities">
      <div className="marquee__track">
        {row.map((a, i) => <span key={i} aria-hidden={i >= amenities.length}>{a}<i>✦</i></span>)}
      </div>
    </div>
  );
}

function Intro() {
  const { intro } = home;
  return (
    <section className="intro">
      <div className="container intro__grid">
        <div className="intro__text">
          <p className="eyebrow">Welcome to Tok RV Village</p>
          <SplitText as="h2" text={intro.h2} className="display" />
          <ScrollWords text={intro.p} className="intro__lead" />
          <Stagger className="stats">
            {[['1986', 'Opened'], ['142', 'Sites'], ['9.5', 'Good Sam rating'], ['100+', 'Pull-throughs']].map(([n, l]) => (
              <StaggerItem key={l} className="stat">
                <span className="stat__num">{n === '1986' ? n : n.includes('+') ? <><CountUp value={n.replace('+', '')} />+</> : <CountUp value={n} />}</span>
                <span className="stat__label">{l}</span>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
        <div className="intro__media">
          <ClipReveal className="intro__img" r={28}>
            <SmartLink to={intro.image.to} aria-label="About us">
              <Img k={intro.image.k} alt={intro.image.alt} sizes="(max-width: 900px) 100vw, 45vw" cover />
            </SmartLink>
          </ClipReveal>
          <Reveal className="intro__tag" delay={0.4} y={20}>
            <span>Alaska’s Finest</span>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ f, i }) {
  return (
    <article className="feature">
      <div className="feature__media">
        {f.video ? <Video k={f.video} className="feature__video" /> : <Img k={f.image.k} alt={f.image.alt} sizes="(max-width: 900px) 90vw, 40vw" cover />}
        <span className="feature__num">0{i + 1}</span>
      </div>
      <div className="feature__body">
        <h2>{f.h2}</h2>
        <p>{f.p}</p>
        <Button to={f.cta.to} href={f.cta.href} variant="dark">{f.cta.label}</Button>
      </div>
    </article>
  );
}

// Desktop: the four cards ride a horizontal track while the section is pinned. Mobile: a normal stack.
function Features() {
  const wide = useMedia('(min-width: 1000px) and (prefers-reduced-motion: no-preference)');
  const section = useRef(null);
  const track = useRef(null);
  const [dist, setDist] = useState(0);
  useIsoLayoutEffect(() => {
    if (!wide) return;
    const measure = () => setDist(Math.max(0, track.current.scrollWidth - window.innerWidth + 64));
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [wide]);
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] });
  const raw = useTransform(scrollYProgress, [0.05, 0.95], [0, -dist]);
  const x = useSpring(raw, { stiffness: 120, damping: 30, mass: 0.4 });
  const bar = useTransform(scrollYProgress, [0.05, 0.95], [0, 1]);

  return (
    <section ref={section} className={`features ${wide ? 'features--pinned' : ''}`} style={wide ? { height: `calc(100vh + ${dist}px)` } : undefined}>
      <div className="features__sticky">
        <div className="container features__head">
          <p className="eyebrow eyebrow--light">Plan your stay</p>
          <p className="features__title">Everything you need at the gateway to Alaska.</p>
          {wide && <div className="features__progress"><motion.span style={{ scaleX: bar }} /></div>}
        </div>
        <motion.div ref={track} className="features__track" style={wide ? { x } : undefined}>
          {home.features.map((f, i) => (
            wide ? <FeatureCard key={f.h2} f={f} i={i} /> : <Reveal key={f.h2} y={50}><FeatureCard f={f} i={i} /></Reveal>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Reviews() {
  const { reviews } = home;
  return (
    <section className="reviews">
      <div className="container">
        <div className="reviews__head">
          <LottieStars k={reviews.lottie} className="reviews__stars" />
          <SplitText as="h2" text={reviews.h2} className="display display--center" />
        </div>
        <Stagger className="reviews__grid" gap={0.15}>
          {reviews.items.map((r) => (
            <StaggerItem key={r.name} className="review">
              <Quote className="review__mark" size={40} />
              <div className="review__text">{r.text}</div>
              <cite className="review__cite">
                <span className="review__avatar" aria-hidden="true">{r.name[0]}</span>
                <span>
                  <span className="review__name">{r.name}</span>
                  <span className="review__meta"><span className="review__rating" aria-label={`${r.stars} out of 5 stars`}>{'★'.repeat(r.stars)}</span> <span className="review__source">{r.source}</span></span>
                </span>
              </cite>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Season />
      <Intro />
      <Marquee />
      <Features />
      <Reviews />
    </>
  );
}
