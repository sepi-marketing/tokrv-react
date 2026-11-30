// Step 1b of migration: Elementor puts section background images in per-page CSS files
// (/wp-content/uploads/elementor/css/post-<id>.css). Download those and list every upload they reference,
// so background-only images are migrated too. Writes _migration/css/* and _migration/css-media.json.
// Usage: node scripts/crawl-css.mjs
import fs from 'node:fs/promises';
import path from 'node:path';

const RAW = path.resolve('_migration/raw');
const OUT = path.resolve('_migration/css');
await fs.mkdir(OUT, { recursive: true });
const css = new Set();
for (const f of await fs.readdir(RAW)) {
  if (!f.endsWith('.html')) continue;
  const html = await fs.readFile(path.join(RAW, f), 'utf8');
  for (const m of html.matchAll(/https:\/\/tokrv\.net\/wp-content\/uploads\/elementor\/css\/[^"'?\s]+\.css/g)) css.add(m[0]);
}
const media = new Set();
const q = [...css];
await Promise.all([0, 1].map(async () => {
  while (q.length) {
    const url = q.shift();
    const r = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (site-migration)' }, signal: AbortSignal.timeout(120000) });
    const text = await r.text();
    await fs.writeFile(path.join(OUT, path.basename(url)), text);
    for (const m of text.matchAll(/url\(["']?(https?:\/\/tokrv\.net\/wp-content\/uploads\/[^"')]+)["']?\)/g)) media.add(m[1]);
    console.log(r.status, url);
  }
}));
await fs.writeFile(path.resolve('_migration/css-media.json'), JSON.stringify([...media].sort(), null, 2));
console.log('css files', css.size, 'background images', media.size);
