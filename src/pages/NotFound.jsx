import React from 'react';
import { Button, Contours } from '../components/Bits.jsx';

export default function NotFound() {
  return (
    <section className="notfound">
      <Contours className="notfound__contours" />
      <div className="container notfound__inner">
        <p className="eyebrow eyebrow--light">Error 404</p>
        <h1>Off the map.</h1>
        <p>That page took a wrong turn somewhere past Mile 1313.4. Let’s get you back on the highway.</p>
        <Button to="/">Back to the homepage</Button>
      </div>
    </section>
  );
}
