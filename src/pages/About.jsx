import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Play } from 'lucide-react';
import { about } from '../data/content.js';
import { img } from '../lib/media.js';
import Img from '../components/Img.jsx';
import { Reveal, ClipReveal, SplitText, Parallax, ease } from '../components/Motion.jsx';
import { PageHero, Rich, Button, Contours } from '../components/Bits.jsx';

const timeline = [
  ['1975', 'The Jernigans move from Portland to Alaska'],
  ['1986', 'The campground opens with 50 sites'],
  ['2007', 'Good Sam RV Club rates the park 9.5 out of 10'],
  ['Today', '142 sites, cabins, tent sites & glamping tents'],
];

function Tour() {
  const [playing, setPlaying] = useState(false);
  const ref = useRef(null);
  const m = img(about.tour);
  const start = () => {
    setPlaying(true);
    requestAnimationFrame(() => ref.current?.play().catch(() => {}));
  };
  return (
    <section className="tour">
      <div className="container">
        <Reveal className="tour__head">
          <p className="eyebrow">Take the tour</p>
          <p className="tour__title">See the park from the air.</p>
        </Reveal>
        <ClipReveal className="tour__frame" r={28}>
          <video ref={ref} className="tour__video" poster={m.poster} controls={playing} playsInline preload="none">
            <source src={m.sm} media="(max-width: 760px)" type="video/mp4" />
            <source src={m.src} type="video/mp4" />
          </video>
          {!playing && (
            <button className="tour__play" onClick={start} aria-label="Play the Tok RV Village video">
              <span className="tour__ring" /><Play size={34} fill="currentColor" />
            </button>
          )}
        </ClipReveal>
      </div>
    </section>
  );
}

export default function About() {
  const quoteRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: quoteRef, offset: ['start end', 'end start'] });
  const qx = useTransform(scrollYProgress, [0, 1], ['6%', '-6%']);
  const [lead, ...rest] = about.paragraphs;
  return (
    <>
      <PageHero title={about.h2} slides={about.slides} eyebrow="Our story" />

      <section className="story">
        <div className="container story__grid">
          <div className="story__aside">
            <div className="story__sticky">
              <ClipReveal className="story__portrait" r={24}>
                <Parallax speed={0.06}><Img k={about.image.k} alt={about.image.alt} sizes="(max-width: 900px) 90vw, 34vw" /></Parallax>
              </ClipReveal>
              <ol className="timeline">
                {timeline.map(([y, t], i) => (
                  <Reveal as="li" key={y} delay={i * 0.1} x={-20} y={0}><strong>{y}</strong><span>{t}</span></Reveal>
                ))}
              </ol>
            </div>
          </div>
          <div className="story__body">
            <SplitText as="h2" text={about.h2b} className="display" />
            <Reveal as="p" className="story__lead"><Rich text={lead} /></Reveal>
            {rest.map((p, i) => (
              <Reveal as="p" key={i} className={i === rest.length - 1 ? 'story__source' : ''} y={24}><Rich text={p} /></Reveal>
            ))}
            <Reveal className="story__cta"><Button href={about.cta.href}>{about.cta.label}</Button></Reveal>
          </div>
        </div>
      </section>

      <section ref={quoteRef} className="pullquote">
        <Contours className="pullquote__contours" />
        <motion.blockquote style={{ x: qx }} className="container">
          <motion.pre initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 1.1, ease }}>
            <i>{about.quote}</i>
          </motion.pre>
          <footer>— Jerry Jernigan</footer>
        </motion.blockquote>
      </section>

      <Tour />
    </>
  );
}
