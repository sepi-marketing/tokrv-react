// Step 2 of migration: walk each page's Elementor/content markup in document order and write a readable
// outline (headings, text, images, videos, buttons, links, forms) to _migration/content/<slug>.json,
// plus every referenced media URL to _migration/media.json.
// Usage: node scripts/dump.mjs
import fs from 'node:fs/promises';
import path from 'node:path';
import * as cheerio from 'cheerio';

const RAW = path.resolve('_migration/raw');
const OUT = path.resolve('_migration/content');
await fs.mkdir(OUT, { recursive: true });
const urls = JSON.parse(await fs.readFile(path.join(RAW, '_urls.json'), 'utf8'));
const allMedia = new Set();
const clean = (s) => (s || '').replace(/\s+/g, ' ').trim();

function addMedia(u) {
  if (!u) return;
  for (const part of u.split(',')) {
    const url = part.trim().split(/\s+/)[0];
    if (/tokrv\.net\/wp-content\/uploads\//.test(url)) allMedia.add(url.split('?')[0]);
  }
}

for (const { url, slug } of urls) {
  const html = await fs.readFile(path.join(RAW, `${slug}.html`), 'utf8');
  const $ = cheerio.load(html);
  // Collect all upload URLs anywhere in the HTML (incl. inline CSS backgrounds, data-settings JSON).
  for (const m of html.matchAll(/https?:\\?\/\\?\/tokrv\.net\\?\/wp-content\\?\/uploads\\?\/[^"'()\s<>]+?\.(?:jpe?g|png|gif|webp|svg|mp4|mov|webm|pdf|json|mp3)/gi)) addMedia(m[0].replace(/\\\//g, '/'));

  const items = [];
  const scope = $('[data-elementor-type="wp-page"], [data-elementor-type="wp-post"], .elementor-location-single, main, article').first();
  const root = scope.length ? scope : $('body');
  root.find('.elementor-widget, .elementor-element[data-element_type="container"], .e-con, section.elementor-section').each((_, el) => {
    const $el = $(el);
    const type = $el.attr('data-widget_type') || ($el.attr('data-element_type') === 'container' || $el.hasClass('e-con') ? 'container' : $el.is('section') ? 'section' : 'widget');
    const settings = $el.attr('data-settings');
    let bg;
    if (settings) {
      try { const s = JSON.parse(settings); bg = s.background_slideshow_gallery || s.background_video_link || undefined; } catch {}
    }
    if (type === 'container' || type === 'section') {
      if (bg) items.push({ type, id: $el.attr('data-id'), bg });
      return;
    }
    const entry = { type, id: $el.attr('data-id') };
    const headings = $el.find('h1,h2,h3,h4,h5,h6').map((_, h) => `${h.tagName.toUpperCase()}: ${clean($(h).text())}`).get();
    if (headings.length) entry.headings = headings;
    const text = $el.find('p, li, .elementor-icon-list-text, .elementor-testimonial-content, .elementor-counter-number-wrapper, .elementor-counter-title, blockquote').map((_, p) => clean($(p).text())).get().filter(Boolean);
    if (text.length) entry.text = [...new Set(text)];
    const imgs = $el.find('img').map((_, i) => ({ src: $(i).attr('data-src') || $(i).attr('src'), alt: $(i).attr('alt') || '', srcset: undefined })).get().filter((i) => i.src && !i.src.startsWith('data:'));
    if (imgs.length) entry.images = imgs;
    const vids = $el.find('video, iframe, source').map((_, v) => $(v).attr('src') || $(v).attr('data-src') || $(v).attr('data-lazy-load')).get().filter(Boolean);
    const vs = $el.attr('data-settings');
    if (vs && /youtube|vimeo|hosted_url|video/.test(vs)) entry.videoSettings = vs;
    if (vids.length) entry.videos = vids;
    const links = $el.find('a').map((_, a) => ({ text: clean($(a).text()), href: $(a).attr('href') })).get().filter((a) => a.href);
    if (links.length) entry.links = links;
    if ($el.find('form').length) entry.form = $el.find('input, textarea, select, label').map((_, f) => `${f.tagName}${$(f).attr('type') ? '[' + $(f).attr('type') + ']' : ''} ${$(f).attr('name') || ''} ${clean($(f).text()) || $(f).attr('placeholder') || ''}`).get();
    if (type.startsWith('html') || type.startsWith('shortcode')) entry.html = clean($el.html()).slice(0, 4000);
    if (Object.keys(entry).length > 2) items.push(entry);
  });

  const out = {
    url,
    title: clean($('title').text()),
    description: $('meta[name="description"]').attr('content') || $('meta[property="og:description"]').attr('content') || '',
    ogImage: $('meta[property="og:image"]').attr('content') || '',
    items,
  };
  await fs.writeFile(path.join(OUT, `${slug}.json`), JSON.stringify(out, null, 2));
  console.log(slug, items.length, 'items');
}

// Header / footer (from home page)
{
  const $ = cheerio.load(await fs.readFile(path.join(RAW, 'home.html'), 'utf8'));
  const part = (sel) => {
    const $p = $(sel).first();
    return {
      text: $p.find('h1,h2,h3,h4,h5,h6,p,li,span.elementor-icon-list-text,.elementor-heading-title').map((_, e) => clean($(e).text())).get().filter(Boolean),
      links: $p.find('a').map((_, a) => ({ text: clean($(a).text()), href: $(a).attr('href') })).get(),
      images: $p.find('img').map((_, i) => ({ src: $(i).attr('src'), alt: $(i).attr('alt') })).get(),
    };
  };
  await fs.writeFile(path.join(OUT, '_header.json'), JSON.stringify(part('[data-elementor-type="header"], header'), null, 2));
  await fs.writeFile(path.join(OUT, '_footer.json'), JSON.stringify(part('[data-elementor-type="footer"], footer'), null, 2));
  const scripts = $('script[src], link[rel="stylesheet"]').map((_, s) => $(s).attr('src') || $(s).attr('href')).get();
  await fs.writeFile(path.join(OUT, '_assets.json'), JSON.stringify(scripts, null, 2));
  const head = $('head').html();
  await fs.writeFile(path.join(OUT, '_head.html'), head);
}

await fs.writeFile(path.resolve('_migration/media.json'), JSON.stringify([...allMedia].sort(), null, 2));
console.log('media refs', allMedia.size);
