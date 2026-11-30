import React from 'react';
import { motion } from 'motion/react';
import { Expand } from 'lucide-react';
import { gallery } from '../data/content.js';
import Img from '../components/Img.jsx';
import { img } from '../lib/media.js';
import { useLightbox } from '../components/Lightbox.jsx';
import { ease } from '../components/Motion.jsx';
import { PageHero } from '../components/Bits.jsx';

export default function Gallery() {
  const items = gallery.items;
  const [lightbox, openAt] = useLightbox(items);
  return (
    <>
      <PageHero title={gallery.h2} lead={gallery.h2b} slides={gallery.slides} eyebrow={`${items.length} photos`} />
      <section className="gallery">
        <div className="container">
          <div className="masonry">
            {items.map((it, i) => (
              <motion.figure key={it.k} className="tile"
                initial={{ opacity: 0, y: 60, rotate: i % 2 ? 1.5 : -1.5 }} whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.9, ease, delay: (i % 3) * 0.08 }}>
                <a href={img(it.k).src} className="tile__btn" onClick={(e) => { e.preventDefault(); openAt(i); }} aria-label={`Open photo ${i + 1}${it.caption ? `: ${it.caption}` : ''}`}>
                  <Img k={it.k} alt={it.alt} sizes="(max-width: 600px) 92vw, (max-width: 1000px) 46vw, 31vw" />
                  <span className="tile__zoom"><Expand size={18} /></span>
                </a>
                {it.caption && <figcaption>{it.caption}</figcaption>}
              </motion.figure>
            ))}
          </div>
        </div>
      </section>
      {lightbox}
    </>
  );
}
