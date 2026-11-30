// Step 3 of migration: download every upload (referenced on pages, in Elementor CSS backgrounds, and the full
// WP media library) at full size into _migration/originals, mirroring /wp-content/uploads/YYYY/MM/.
// Resized "-300x225" style variants are mapped back to their original; when no original exists the
// variant the page used is kept. The Elementor Pro plugin zip in the library is not site media -> skipped.
// Usage: node scripts/download-media.mjs
import fs from 'node:fs/promises';
import { createWriteStream, existsSync } from 'node:fs';
import path from 'node:path';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';

const OUT = path.resolve('_migration/originals');
const read = async (f) => JSON.parse(await fs.readFile(f, 'utf8'));
const refs = await read('_migration/media.json');
const cssRefs = await read('_migration/css-media.json');
const library = (await read('_migration/media-library.json')).map((m) => m.url);

const toOriginal = (u) => u.replace(/-\d+x\d+(?=\.(jpe?g|png|gif|webp)$)/i, '');
const all = [...new Set([...refs, ...cssRefs, ...library])].filter((u) => !/\/(elementor|wpforms)\//.test(u) && !/\.zip$/i.test(u));
// Library items are already originals (some legitimately end in "-1024x768-1"); only strip size suffixes from page refs.
const libSet = new Set(library);
const urls = [...new Set(all.map((u) => (libSet.has(u) ? u : libSet.has(toOriginal(u)) ? toOriginal(u) : u)))].filter((u) => libSet.has(u) || !all.some((x) => x !== u && libSet.has(x) && toOriginal(u) === x));

const failed = [];
let bytes = 0, done = 0;
async function get(url) {
  const rel = decodeURIComponent(url.split('/wp-content/uploads/')[1]);
  const dest = path.join(OUT, rel);
  if (existsSync(dest)) { done++; return; }
  await fs.mkdir(path.dirname(dest), { recursive: true });
  for (let i = 1; i <= 3; i++) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (site-migration)' }, signal: AbortSignal.timeout(180000) });
      if (!res.ok) { failed.push(`${res.status} ${url}`); return; }
      await pipeline(Readable.fromWeb(res.body), createWriteStream(dest));
      bytes += (await fs.stat(dest)).size;
      done++;
      return;
    } catch (e) { if (i === 3) failed.push(`ERR ${url} ${e.message}`); }
  }
}

const queue = [...urls];
await Promise.all(Array.from({ length: 4 }, async () => { while (queue.length) await get(queue.shift()); }));
console.log(`downloaded/present: ${done} / ${urls.length}  (${(bytes / 1e6).toFixed(1)} MB new)`);
if (failed.length) console.log('FAILED:\n' + failed.join('\n'));
await fs.writeFile('_migration/media-manifest.json', JSON.stringify({ urls, failed }, null, 2));
