// Renders every route to static HTML (dist/<path>/index.html) so each original WordPress URL exists as a
// real page: fast first paint, SEO-friendly, and works on any static host (GitHub Pages, Netlify, S3, ...).
import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const DIST = path.resolve('dist');
const SITE_URL = (process.env.SITE_URL || 'https://tokrv.net').replace(/\/$/, '');
const template = await fs.readFile(path.join(DIST, 'index.html'), 'utf8');
const { render, routes, BASE } = await import(pathToFileURL(path.resolve('dist-ssr/entry-server.js')).href);
const ROOT = SITE_URL + BASE;

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const OG_IMAGE = `${ROOT}/media/2022/07/Front-of-RV-park.webp`;

function head(route) {
  const canonical = `${ROOT}${route.page === 'redirect' ? route.to : route.path}`;
  const tags = [
    `<title>${esc(route.title)}</title>`,
    route.description && `<meta name="description" content="${esc(route.description)}" />`,
    `<link rel="canonical" href="${canonical}" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="TOK AK RV VILLAGE CAMPGROUND &amp; CABINS" />`,
    `<meta property="og:title" content="${esc(route.title)}" />`,
    route.description && `<meta property="og:description" content="${esc(route.description)}" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:image" content="${OG_IMAGE}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ].filter(Boolean);
  if (route.page === 'redirect') tags.push(`<meta name="robots" content="noindex" />`, `<meta http-equiv="refresh" content="0; url=${BASE}${route.to}" />`);
  if (route.path === '/') {
    tags.push(`<script type="application/ld+json">${JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Campground',
      name: 'Tok RV Village Campground & Cabins',
      alternateName: 'TOK AK RV VILLAGE CAMPGROUND & CABINS',
      url: ROOT + '/',
      telephone: ['+1-800-478-5878', '+1-907-883-5877'],
      email: 'camp@tokrv.net',
      image: OG_IMAGE,
      logo: `${ROOT}/media/2022/06/Tok-RV-Park-Logo.webp`,
      sameAs: ['https://www.facebook.com/tokrvvillage/'],
      address: { '@type': 'PostalAddress', streetAddress: '1313.4 Alaska Hwy', addressLocality: 'Tok', addressRegion: 'AK', postalCode: '99780', addressCountry: 'US' },
      geo: { '@type': 'GeoCoordinates', latitude: 63.3348772, longitude: -142.9640128 },
      foundingDate: '1986',
      amenityFeature: ['Full hookups', 'Big-rig pull-through sites', 'Cabins', 'Tent sites', 'Glamping tents', 'Wi-Fi', 'Cable TV', 'Non-metered showers', 'Laundry', 'Gift shop', 'Car wash', 'BBQ & picnic area']
        .map((name) => ({ '@type': 'LocationFeatureSpecification', name, value: true })),
      review: [['Mark Smith'], ['Terri Lindhorst'], ['Carolyn Bain']].map(([author]) => ({ '@type': 'Review', author: { '@type': 'Person', name: author }, reviewRating: { '@type': 'Rating', ratingValue: 5, bestRating: 5 } })),
    })}</script>`);
  }
  return tags.join('\n    ');
}

const strip = (html) => html.replace(/<title>.*?<\/title>\s*/s, '');
let ok = 0;
const failures = [];
for (const route of routes) {
  try {
    const app = route.page === 'redirect' ? '' : render(route.path);
    const html = strip(template).replace('<!--head-->', head(route)).replace('<!--app-->', app);
    const out = path.join(DIST, route.path, 'index.html');
    await fs.mkdir(path.dirname(out), { recursive: true });
    await fs.writeFile(out, html);
    ok++;
  } catch (e) {
    failures.push(`${route.path}: ${e.stack || e.message}`);
  }
}

const notFound = strip(template).replace('<!--head-->', `<title>Page not found – TOK AK RV VILLAGE CAMPGROUND &amp; CABINS</title>\n    <meta name="robots" content="noindex" />`).replace('<!--app-->', render('/__not-found__/'));
await fs.writeFile(path.join(DIST, '404.html'), notFound);

const urls = routes.filter((r) => r.page !== 'redirect').map((r) => `  <url><loc>${ROOT}${r.path}</loc></url>`).join('\n');
await fs.writeFile(path.join(DIST, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
await fs.writeFile(path.join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${ROOT}/sitemap.xml\n`);
await fs.writeFile(path.join(DIST, '.nojekyll'), '');

await fs.rm(path.resolve('dist-ssr'), { recursive: true, force: true });
console.log(`Prerendered ${ok}/${routes.length} routes + 404.html, sitemap.xml, robots.txt`);
if (failures.length) { console.error('FAILED:\n' + failures.join('\n\n')); process.exit(1); }
