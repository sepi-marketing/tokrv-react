// Step 1 of migration: download the rendered HTML of every page/post in the WordPress sitemaps,
// the REST JSON for pages/posts, and the full WP media library listing (including uploads not used on any page).
// The origin is slow (~30-40 s per request, robots.txt Crawl-delay 30), so requests run 2 at a time with retries.
// Usage: node scripts/crawl.mjs
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';

const ROOT = 'https://tokrv.net';
const OUT = path.resolve('_migration/raw');
const UA = { 'User-Agent': 'Mozilla/5.0 (site-migration)' };
await fs.mkdir(OUT, { recursive: true });

async function get(url, tries = 3) {
  for (let i = 1; ; i++) {
    try {
      const r = await fetch(url, { headers: UA, signal: AbortSignal.timeout(120000) });
      return { status: r.status, ok: r.ok, text: await r.text(), headers: r.headers };
    } catch (e) {
      if (i >= tries) throw e;
      console.log('retry', i, url, e.message);
    }
  }
}
async function pool(items, n, fn) {
  const q = [...items];
  await Promise.all(Array.from({ length: n }, async () => { while (q.length) await fn(q.shift()); }));
}
const slugOf = (u) => new URL(u).pathname.replace(/^\/|\/$/g, '').replace(/\//g, '__') || 'home';

// Sitemaps
const index = (await get(`${ROOT}/wp-sitemap.xml`)).text;
const maps = [...index.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
const urls = new Set([`${ROOT}/`]);
await pool(maps, 2, async (m) => {
  const xml = (await get(m)).text;
  await fs.writeFile(path.join(OUT, `_sitemap-${path.basename(m)}`), xml);
  for (const x of xml.matchAll(/<loc>(.*?)<\/loc>/g)) urls.add(x[1]);
});

// REST: pages, posts, media library (paged)
const rest = {};
await pool(['pages', 'posts', 'categories', 'users'], 2, async (t) => {
  const r = await get(`${ROOT}/wp-json/wp/v2/${t}?per_page=100`);
  rest[t] = r.ok ? JSON.parse(r.text) : { status: r.status };
  await fs.writeFile(path.join(OUT, `_rest-${t}.json`), JSON.stringify(rest[t], null, 2));
});
for (const p of [...(rest.pages || []), ...(rest.posts || [])]) if (p.link) urls.add(p.link);

const media = [];
for (let page = 1; ; page++) {
  const r = await get(`${ROOT}/wp-json/wp/v2/media?per_page=100&page=${page}&_fields=id,source_url,mime_type,alt_text,title,media_details,post`);
  if (!r.ok) break;
  const batch = JSON.parse(r.text);
  if (!batch.length) break;
  media.push(...batch.map((m) => ({ id: m.id, post: m.post, url: m.source_url, mime: m.mime_type, alt: m.alt_text, title: m.title?.rendered, w: m.media_details?.width, h: m.media_details?.height })));
  if (batch.length < 100) break;
}
await fs.writeFile(path.resolve('_migration/media-library.json'), JSON.stringify(media, null, 2));
console.log('media library items:', media.length);

// Rendered HTML of each URL
const list = [...urls].filter((u) => u.startsWith(ROOT));
const meta = [];
await pool(list, 2, async (url) => {
  const slug = slugOf(url);
  const file = path.join(OUT, `${slug}.html`);
  if (!existsSync(file)) {
    const r = await get(url);
    await fs.writeFile(file, r.text);
    console.log(r.status, url);
    meta.push({ url, slug, status: r.status });
  } else meta.push({ url, slug, status: 'cached' });
});
await fs.writeFile(path.join(OUT, '_urls.json'), JSON.stringify(meta.sort((a, b) => a.url.localeCompare(b.url)), null, 2));
console.log('pages:', meta.length);
