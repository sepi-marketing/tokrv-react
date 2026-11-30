import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { activities } from '../data/content.js';
import Img from '../components/Img.jsx';
import { Reveal, ClipReveal, Parallax, Stagger, StaggerItem } from '../components/Motion.jsx';
import { PageHero, Rich, Button } from '../components/Bits.jsx';

// A "road trip" layout: a route line draws itself down the page as you scroll past each stop.
export default function Activities() {
  const route = useRef(null);
  const { scrollYProgress } = useScroll({ target: route, offset: ['start 0.7', 'end 0.6'] });
  const draw = useSpring(scrollYProgress, { stiffness: 90, damping: 25 });
  return (
    <>
      <PageHero title={activities.h2} lead={activities.h2b} image={activities.hero} eyebrow="Things to do around Tok" />

      <section className="route" ref={route}>
        <div className="route__line" aria-hidden="true"><motion.span style={{ scaleY: draw }} /></div>
        <div className="container">
          {activities.stops.map((s, i) => (
            <article key={s.image.k} className={`stop ${i % 2 ? 'stop--flip' : ''}`}>
              <div className="stop__media">
                <ClipReveal r={26} from={i % 2 ? 'right' : 'left'}>
                  <Parallax speed={0.08}><Img k={s.image.k} alt={s.image.alt} sizes="(max-width: 900px) 92vw, 44vw" cover /></Parallax>
                </ClipReveal>
              </div>
              <motion.div className="stop__pin" aria-hidden="true" initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true, amount: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 18 }}>
                <span>{i + 1}</span>
              </motion.div>
              <div className="stop__body">
                <Reveal className="stop__label">{s.label}</Reveal>
                <Stagger as="ul" className="stop__list" gap={0.12}>
                  {s.items.map((t, n) => <StaggerItem as="li" key={n}><Rich text={t} /></StaggerItem>)}
                </Stagger>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-band__inner">
          <Reveal><p className="cta-band__title">Leave the rig with us — the road is yours.</p></Reveal>
          <Reveal delay={0.15} className="cta-band__actions">
            <Button to="/resort-map/">Resort Map</Button>
            <Button to="/contact-us/" variant="ghost">Ask us for travel tips</Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
