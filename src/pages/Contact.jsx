import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Phone, Navigation, Mail, Send, CircleCheck, LoaderCircle } from 'lucide-react';
import { contactPage } from '../data/content.js';
import { contact } from '../data/site.js';
import { submitForm, CONTACT_ENDPOINT } from '../lib/forms.js';
import { Reveal, Stagger, StaggerItem, SplitText, ease } from '../components/Motion.jsx';
import { PageHero, Facebook } from '../components/Bits.jsx';

// The five "get in touch" icon boxes from the original page (H3 each).
const boxes = [
  { icon: Phone, title: contact.tollFree, href: contact.tollFreeHref },
  { icon: Phone, title: contact.phone, href: contact.phoneHref },
  { icon: Navigation, title: 'Get Directions', href: contact.directions, external: true },
  { icon: Mail, title: contact.email, href: `mailto:${contact.email}` },
  { icon: Facebook, title: 'Follow Us', href: contact.facebook, external: true },
];

function ContactForm() {
  const f = contactPage.form.fields;
  const [state, setState] = useState('idle');
  const [error, setError] = useState('');
  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    if (fd.get('company')) return; // honeypot
    setState('sending'); setError('');
    try {
      const result = await submitForm({ subject: 'Website message – Tok RV Village', data: { Name: fd.get('name'), Email: fd.get('email'), Message: fd.get('message') } });
      setState(result.via === 'mailto' ? 'idle' : 'sent');
      if (result.via !== 'mailto') form.reset();
    } catch (err) { setError(err.message); setState('idle'); }
  };
  return (
    <form className="form" onSubmit={onSubmit} noValidate={false}>
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
      <div className="field">
        <input maxLength={200} id="cf-name" name="name" type="text" placeholder=" " required autoComplete="name" />
        <label htmlFor="cf-name">{f.name}</label>
      </div>
      <div className="field">
        <input maxLength={254} id="cf-email" name="email" type="email" placeholder=" " required autoComplete="email" />
        <label htmlFor="cf-email">{f.email}</label>
      </div>
      <div className="field">
        <textarea maxLength={10000} id="cf-message" name="message" rows={5} placeholder=" " required />
        <label htmlFor="cf-message">{f.message}</label>
      </div>
      <button type="submit" className="btn btn--primary" disabled={state === 'sending'}>
        <span className="btn__label">{contactPage.form.submit}</span>
        <span className="btn__icon">{state === 'sending' ? <LoaderCircle size={18} className="spin" /> : <Send size={18} />}</span>
      </button>
      {!CONTACT_ENDPOINT && <p className="form__note">Sending opens your email app with the message ready to go to {contact.email}.</p>}
      {error && <p className="form__error" role="alert">{error}</p>}
      <AnimatePresence>
        {state === 'sent' && (
          <motion.p className="form__ok" role="status" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ ease }}>
            <CircleCheck size={18} /> Thank you — we’ll be in touch soon.
          </motion.p>
        )}
      </AnimatePresence>
    </form>
  );
}

export default function Contact() {
  const [mapOn, setMapOn] = useState(false);
  return (
    <>
      <PageHero title={contactPage.h2} lead={contactPage.h2b} slides={contactPage.slides} eyebrow="We’re here to help" />

      <section className="contact">
        <div className="container contact__grid">
          <Reveal className="contact__form-card">
            <SplitText as="h2" text={contactPage.form.h2} className="display" />
            <ContactForm />
          </Reveal>
          <div className="contact__touch">
            <SplitText as="h2" text={contactPage.touch.h2} className="display display--caps" />
            <Stagger className="iconboxes" gap={0.08}>
              {boxes.map(({ icon: Icon, title, href, external }) => (
                <StaggerItem key={title}>
                  <a className="iconbox" href={href} {...(external ? { target: '_blank', rel: 'noopener' } : {})}>
                    <span className="iconbox__icon"><Icon size={22} /></span>
                    <h3>{title}</h3>
                  </a>
                </StaggerItem>
              ))}
            </Stagger>
            <Reveal className="contact__address"><p>{contact.address}</p></Reveal>
          </div>
        </div>
      </section>

      <section className="directions">
        <div className="container">
          <SplitText as="h2" text={contactPage.directions.h2} className="display display--center" />
          <Reveal className="directions__map">
            {mapOn ? (
              <iframe src={contact.mapEmbed} title="1313.4 Alaska Hwy, Tok, AK 99780, USA" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            ) : (
              <button className="directions__placeholder" onClick={() => setMapOn(true)}>
                <span className="directions__pin"><Navigation size={26} /></span>
                <span>Show interactive map</span>
                <small>Loads Google Maps</small>
              </button>
            )}
          </Reveal>
        </div>
      </section>
    </>
  );
}
