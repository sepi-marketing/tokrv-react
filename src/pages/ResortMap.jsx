import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Download, ZoomIn, CalendarCheck } from 'lucide-react';
import { resortMap } from '../data/content.js';
import { img } from '../lib/media.js';
import Img from '../components/Img.jsx';
import { useLightbox } from '../components/Lightbox.jsx';
import { Reveal, ClipReveal } from '../components/Motion.jsx';
import { PageHero, Button } from '../components/Bits.jsx';

export default function ResortMap() {
  const [lightbox, openAt] = useLightbox([resortMap.map]);
  const [loaded, setLoaded] = useState(false);
  const file = img(resortMap.map.k);
  return (
    <>
      <PageHero title={resortMap.h2} lead={resortMap.h2b} slides={resortMap.slides} eyebrow="Find your site" />

      <section className="map">
        <div className="container map__grid">
          <ClipReveal className="map__frame" r={26}>
            <a href={file.download} download className="map__img" aria-label="Download the resort map">
              <Img k={resortMap.map.k} alt={resortMap.map.alt} sizes="(max-width: 900px) 94vw, 60vw" />
            </a>
          </ClipReveal>
          <Reveal className="map__side" delay={0.15}>
            <p className="eyebrow">Resort map</p>
            <p className="map__title">142 sites, cabins &amp; glamping tents — all in one view.</p>
            <div className="map__actions">
              <Button href={file.download} download icon={false}><Download size={18} /> Download map</Button>
              <button className="btn btn--ghost-dark" onClick={() => openAt(0)}><span className="btn__label"><ZoomIn size={18} /> Zoom in</span></button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="availability">
        <div className="container">
          <Reveal className="availability__head">
            <CalendarCheck size={28} />
            <p className="availability__title">Live site availability</p>
          </Reveal>
          <Reveal className="availability__frame">
            {!loaded && <div className="availability__skeleton"><span /></div>}
            <motion.iframe src={resortMap.widget} title="Tok RV Village site availability map" loading="lazy" onLoad={() => setLoaded(true)}
              initial={{ opacity: 0 }} animate={{ opacity: loaded ? 1 : 0 }} />
          </Reveal>
        </div>
      </section>
      {lightbox}
    </>
  );
}
