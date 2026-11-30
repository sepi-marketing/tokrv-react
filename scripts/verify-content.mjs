// Checks that every heading (H1–H6, at its original level), paragraph, list item, form label and image of each
// original WordPress page is present on the matching prerendered page in dist/. Run after `npm run build`.
// The originals are snapshotted from the crawl (_migration/raw, local only) into _migration/expected-content.json,
// which is committed so CI can run the same check. Exits 1 on any miss.
import fs from 'node:fs';
import path from 'node:path';
import * as cheerio from 'cheerio';

const SNAP = '_migration/expected-content.json';
// Whitespace-insensitive: <br> vs space differences are presentational.
const norm = (s) => (s || '').replace(/[ \s​]+/g, '').toLowerCase();
// Cloudflare hides emails as "[email protected]"; decode them back to the real address before comparing.
const decodeCf = (h) => { const k = parseInt(h.slice(0, 2), 16); let s = ''; for (let i = 2; i < h.length; i += 2) s += String.fromCharCode(parseInt(h.slice(i, i + 2), 16) ^ k); return s; };
const SKIP = /sample-page|hello-world|category|author/; // WordPress leftovers -> redirected to home

function snapshot() {
  const urls = JSON.parse(fs.readFileSync('_migration/raw/_urls.json', 'utf8'));
  const out = {};
  for (const { url, slug } of urls) {
    const route = new URL(url).pathname;
    if (SKIP.test(route)) continue;
    const $o = cheerio.load(fs.readFileSync(`_migration/raw/${slug}.html`, 'utf8'));
    const page = $o('[data-elementor-type="wp-page"]').first();
    page.find('[data-cfemail]').each((_, e) => { $o(e).replaceWith(decodeCf($o(e).attr('data-cfemail'))); });
    page.find('a[href*="email-protection#"]').each((_, e) => { $o(e).text(decodeCf($o(e).attr('href').split('#')[1])); });
    const items = [];
    page.find('h1,h2,h3,h4,h5,h6').each((_, h) => { const t = norm($o(h).text()); if (t) items.push({ kind: 'heading', tag: h.tagName, t }); });
    page.find('p, li, pre, blockquote, .elementor-testimonial__text, .elementor-testimonial__name, .elementor-testimonial__title, .elementor-icon-box-title, label, legend, button[type=submit]').each((_, el) => {
      if ($o(el).find('p, li, pre').length) return;
      if ($o(el).closest('select, .wpforms-recaptcha-container').length) return;
      const t = norm($o(el).text()).replace(/\*$/, '');
      if (!t || t.length < 2) return;
      items.push({ kind: 'text', t });
    });
    page.find('img').each((_, i) => {
      const src = $o(i).attr('data-src') || $o(i).attr('src') || '';
      const m = src.match(/uploads\/(.+)$/);
      if (m) items.push({ kind: 'image', key: m[1] });
    });
    page.find('.elementor-widget-gallery a[href*="/uploads/"]').each((_, a) => items.push({ kind: 'image', key: $o(a).attr('href').split('/uploads/')[1] }));
    out[route] = items;
  }
  fs.writeFileSync(SNAP, JSON.stringify(out, null, 1));
  return out;
}

const expected = fs.existsSync('_migration/raw/_urls.json') ? snapshot() : JSON.parse(fs.readFileSync(SNAP, 'utf8'));
const media = JSON.parse(fs.readFileSync('src/data/media.json', 'utf8'));
let misses = 0, checked = 0;

for (const [route, items] of Object.entries(expected)) {
  const newHtml = fs.readFileSync(path.join('dist', route, 'index.html'), 'utf8');
  const $n = cheerio.load(newHtml);
  const newText = norm($n('body').text());
  const newHeadings = $n('h1,h2,h3,h4,h5,h6').map((_, h) => `${h.tagName}:${norm($n(h).text())}`).get();
  const report = [];
  for (const it of items) {
    checked++;
    if (it.kind === 'heading') {
      if (!newText.includes(it.t)) report.push(`MISSING ${it.tag}: ${it.t}`);
      else if (!newHeadings.some((x) => x.startsWith(it.tag + ':') && x.includes(it.t))) report.push(`LEVEL   ${it.tag} not kept for: ${it.t}`);
    } else if (it.kind === 'text') {
      if (!newText.includes(it.t)) report.push(`MISSING text: ${it.t.slice(0, 120)}`);
    } else {
      const local = media[it.key]?.src?.split('/').pop();
      if (!local || !newHtml.includes(local.replace(/\.webp$/, ''))) report.push(`MISSING image: ${it.key}`);
    }
  }
  misses += report.length;
  if (!items.length) report.push('NOTHING CHECKED — original content container not found');
  console.log(`${report.length ? '✗' : '✓'} ${route} (${items.length} items)${report.length ? '\n   ' + report.join('\n   ') : ''}`);
}
console.log(`\n${checked} original items checked, ${misses} problems`);
process.exit(misses ? 1 : 0);
