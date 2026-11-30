import React from 'react';
import { Link } from 'react-router';
import { Phone, Mail, MapPin } from 'lucide-react';
import { site, nav, contact, badges, copyright, booking } from '../data/site.js';
import { Reveal, Stagger, StaggerItem } from './Motion.jsx';
import { Button, Ridge, Aurora, Milepost, Facebook } from './Bits.jsx';
import Img from './Img.jsx';

export default function Footer() {
  return (
    <footer className="site-footer">
      <Ridge className="site-footer__ridge" />
      <Aurora className="site-footer__aurora" />
      <div className="container">
        <Reveal className="footer-cta">
          <p className="eyebrow eyebrow--light">The first Alaskan RV park on the Alaska Highway</p>
          <p className="footer-cta__title">See you down the road.</p>
          <Button href={booking}>Book Now</Button>
        </Reveal>

        <Stagger className="footer-grid">
          <StaggerItem className="footer-col footer-col--brand">
            <Link to="/" className="footer-brand" aria-label={`${site.name} – home`}>
              <span className="brand__logo"><Img k={site.logo} alt="Tok RV Park Logo" sizes="64px" /></span>
              <span><strong>Tok RV Village</strong><small>Campground &amp; Cabins</small></span>
            </Link>
            <Milepost className="milepost--sm" />
          </StaggerItem>

          <StaggerItem className="footer-col">
            <h3>Contact Us</h3>
            <ul className="footer-list">
              <li><a href={contact.phoneHref}><Phone size={16} /> {contact.phone}</a> <a href={contact.tollFreeHref}>{contact.tollFree}</a></li>
              <li><a href={`mailto:${contact.email}`}><Mail size={16} /> {contact.email}</a></li>
              <li><a href={contact.directions} target="_blank" rel="noopener"><MapPin size={16} /> Get Directions</a></li>
              <li><a href={contact.facebook} target="_blank" rel="noopener"><Facebook size={16} /> Follow Us</a></li>
            </ul>
          </StaggerItem>

          <StaggerItem className="footer-col">
            <p className="footer-col__title">Explore</p>
            <ul className="footer-list footer-list--nav">
              {nav.map((n) => <li key={n.to}><Link to={n.to}>{n.label}</Link></li>)}
            </ul>
          </StaggerItem>

          <StaggerItem className="footer-col">
            <p className="footer-col__title">Proud member</p>
            <div className="badges">
              {badges.map((b) => <span key={b.k} className="badge"><Img k={b.k} alt={b.alt} sizes="96px" /></span>)}
            </div>
          </StaggerItem>
        </Stagger>

        <div className="footer-bottom">
          <p>{copyright}</p>
          <p>{contact.address}</p>
        </div>
      </div>
    </footer>
  );
}
