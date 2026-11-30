import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Caravan, Home, Tent, BadgePercent, ShieldCheck } from 'lucide-react';
import { policy } from '../data/content.js';
import { booking } from '../data/site.js';
import Img from '../components/Img.jsx';
import { Reveal, ClipReveal, Stagger, StaggerItem, SplitText } from '../components/Motion.jsx';
import { PageHero, Rich, Button } from '../components/Bits.jsx';
import { scrollToId } from '../lib/lenis.js';

const icons = { 'rv-sites': Caravan, cabins: Home, 'glamping-tents': Tent };

function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
    }, { rootMargin: '-45% 0px -50% 0px' });
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [ids]);
  return active;
}

const ids = [...policy.stays.map((s) => s.id), 'lodging-policies'];

export default function Policy() {
  const active = useActiveSection(ids);
  return (
    <>
      <PageHero title={policy.h2} lead={policy.h2b} image={policy.hero} eyebrow="Before you book" />

      <nav className="tabs" aria-label="Policy sections">
        <div className="container tabs__inner">
          {[...policy.stays.map((s) => [s.id, s.h2]), ['lodging-policies', policy.lodging.h2]].map(([id, label]) => (
            <a key={id} href={`#${id}`} className={`tabs__tab ${active === id ? 'is-active' : ''}`} onClick={(e) => { e.preventDefault(); scrollToId(id, -150); }}>
              {active === id && <motion.span layoutId="tab-pill" className="tabs__pill" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
              <span className="tabs__label">{label}</span>
            </a>
          ))}
        </div>
      </nav>

      <div className="stays">
        {policy.stays.map((s, i) => {
          const Icon = icons[s.id];
          return (
            <section key={s.id} id={s.id} className={`stay ${i % 2 ? 'stay--flip' : ''}`}>
              <div className="container stay__grid">
                <div className="stay__media">
                  <ClipReveal r={26}><Img k={s.image.k} alt={s.image.alt} sizes="(max-width: 900px) 92vw, 40vw" cover /></ClipReveal>
                  <Reveal className="stay__times" delay={0.2}>
                    <h2>
                      <span className="stay__time"><small>Check-in </small><br />{s.checkIn} </span><br />
                      <span className="stay__time"><small> Check-out </small><br />{s.checkOut} </span><br />
                    </h2>
                  </Reveal>
                </div>
                <div className="stay__body">
                  <Reveal className="stay__icon"><Icon size={30} /></Reveal>
                  <SplitText as="h2" text={s.h2} className="display" />
                  {s.alert && <Reveal className="stay__alert"><p>**** <strong>{s.alert}</strong> ****</p></Reveal>}
                  {s.blocks.map((b, n) => (
                    <Stagger key={n} className="stay__block" gap={0.07}>
                      {b.map((p, k) => <StaggerItem as="p" key={k} y={16}><Rich text={p} /></StaggerItem>)}
                    </Stagger>
                  ))}
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <section id="lodging-policies" className="lodging">
        <div className="container">
          <SplitText as="h2" text={policy.lodging.h2} className="display display--light display--center" />
          <div className="lodging__grid">
            <Reveal className="lodging__card">
              <div className="lodging__icon"><BadgePercent size={26} /></div>
              {policy.lodging.refunds.map((p, i) => <p key={i}><Rich text={p} /></p>)}
            </Reveal>
            <Reveal className="lodging__card" delay={0.12}>
              <div className="lodging__icon"><ShieldCheck size={26} /></div>
              {policy.lodging.rules.map((p, i) => <p key={i}><Rich text={p} /></p>)}
            </Reveal>
          </div>
          <Reveal className="lodging__cta"><Button href={booking}>Book Now</Button></Reveal>
        </div>
      </section>
    </>
  );
}
