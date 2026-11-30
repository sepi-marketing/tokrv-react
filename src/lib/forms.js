import { contact } from '../data/site.js';

// On WordPress the contact form was an Elementor Pro form. On the static site it posts to a form endpoint
// (Formspree, Web3Forms, Basin, a serverless function, ...) configured in .env — see .env.example.
// With no endpoint configured, the visitor's email app opens pre-filled to camp@tokrv.net instead.
export const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_FORM_ENDPOINT || '';

export async function submitForm({ endpoint = CONTACT_ENDPOINT, subject, data }) {
  if (endpoint) {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify({ _subject: subject, ...data }),
    });
    const accepted = endpoint !== '/api/contact' || (await res.json().catch(() => null))?.ok === true;
    if (!res.ok || !accepted) throw new Error(`Something went wrong sending the form. Please call us at ${contact.tollFree}.`);
    return { via: 'endpoint' };
  }
  const text = Object.entries(data).map(([k, v]) => `${k}: ${v}`).join('\n');
  window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
  return { via: 'mailto' };
}
