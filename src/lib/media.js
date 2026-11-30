import media from '../data/media.json';

// Site base path without trailing slash ('' at a domain root, '/thelampcamp-react' on GitHub Pages).
export const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
const withBase = (u) => (u ? BASE + u : u);
const cache = {};

// Look up a migrated upload by its original WordPress path, e.g. '2023/01/Gallery-1.jpg'.
export function img(key) {
  if (cache[key]) return cache[key];
  const m = media[key];
  if (!m) {
    if (import.meta.env.DEV) console.warn('Missing media', key);
    return { src: '', sm: '', w: 1, h: 1 };
  }
  return (cache[key] = { ...m, src: withBase(m.src), sm: withBase(m.sm), png: withBase(m.png), poster: withBase(m.poster), download: withBase(m.download) });
}

export const asset = (key) => img(key).src;
