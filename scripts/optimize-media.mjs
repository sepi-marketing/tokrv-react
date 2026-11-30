// Step 4 of migration: build web-optimized copies of the archived originals into public/media and write
// src/data/media.json (original upload path -> local optimized files + dimensions).
// Usage: node scripts/optimize-media.mjs
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const SRC = path.resolve('_migration/originals');
const OUT = path.resolve('public/media');
const MAP = path.resolve('src/data/media.json');

async function walk(dir) {
  const out = [];
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else out.push(p);
  }
  return out;
}

const files = await walk(SRC);
const map = {};
for (const file of files) {
  const rel = path.relative(SRC, file).split(path.sep).join('/');
  const ext = path.extname(rel).toLowerCase();
  const base = rel.slice(0, -ext.length);
  if (['.jpg', '.jpeg', '.png', '.webp', '.gif'].includes(ext)) {
    const lg = path.join(OUT, `${base}.webp`);
    const sm = path.join(OUT, `${base}-sm.webp`);
    await fs.mkdir(path.dirname(lg), { recursive: true });
    if (!existsSync(lg)) await sharp(file).rotate().resize({ width: 2000, height: 2000, fit: 'inside', withoutEnlargement: true }).webp({ quality: 80 }).toFile(lg);
    if (!existsSync(sm)) await sharp(file).rotate().resize({ width: 760, height: 760, fit: 'inside', withoutEnlargement: true }).webp({ quality: 72 }).toFile(sm);
    const meta = await sharp(lg).metadata();
    map[rel] = { src: `/media/${base}.webp`, sm: `/media/${base}-sm.webp`, w: meta.width, h: meta.height };
    if (ext === '.png' && (await sharp(file).stats()).isOpaque === false) { // keep transparent PNGs too (logos)
      await fs.copyFile(file, path.join(OUT, rel));
      map[rel].png = `/media/${rel}`;
    }
  } else if (ext === '.mp4') {
    const b = `/media/${base}`;
    map[rel] = { src: `${b}.mp4`, sm: `${b}-sm.mp4`, poster: `${b}-poster.webp` };
    const poster = path.join(OUT, `${base}-poster.webp`);
    if (!existsSync(poster)) console.log('NOTE: run the ffmpeg poster/transcode step for', rel);
  } else {
    const dest = path.join(OUT, rel);
    await fs.mkdir(path.dirname(dest), { recursive: true });
    if (!existsSync(dest)) await fs.copyFile(file, dest);
    map[rel] = { src: `/media/${rel}` };
    if (ext === '.svg') {
      const svg = await fs.readFile(file, 'utf8');
      const vb = svg.match(/viewBox="[\d.\s-]+?\s([\d.]+)\s([\d.]+)"/);
      if (vb) Object.assign(map[rel], { w: Math.round(+vb[1]), h: Math.round(+vb[2]) });
    }
  }
}

// Aliases: pages referenced resized variants ("-300x300") and Elementor crops ("elementor/thumbs/<name>-<hash>.jpg").
// Point each one at the optimized copy of its full-size original so content checks and code can use either key.
const refs = JSON.parse(await fs.readFile('_migration/media.json', 'utf8')).map((u) => decodeURIComponent(u.split('/wp-content/uploads/')[1]));
const byName = {};
for (const k of Object.keys(map)) (byName[path.basename(k).replace(/\.[^.]+$/, '')] ||= []).push(k);
for (const ref of refs) {
  if (map[ref]) continue;
  let orig = ref.replace(/-\d+x\d+(?=\.\w+$)/, '');
  if (!map[orig] && ref.startsWith('elementor/thumbs/')) {
    const name = path.basename(ref).replace(/-[a-z0-9]{40,}\.\w+$/, '');
    const hits = (byName[name] || []).sort().reverse(); // prefer the newest upload of that name
    orig = hits[0];
  }
  if (orig && map[orig]) map[ref] = { ...map[orig], alias: orig };
  else console.log('NO ORIGINAL FOR', ref);
}

// Full-resolution originals offered as downloads (the Resort Map page says "Click on Resort Map to Download").
const DOWNLOADS = { '2025/04/Tok-RV-Village-Map-for-website-scaled.jpg': 'Tok-RV-Village-Map.jpg' };
await fs.mkdir(path.resolve('public/downloads'), { recursive: true });
for (const [rel, name] of Object.entries(DOWNLOADS)) {
  await fs.copyFile(path.join(SRC, rel), path.resolve('public/downloads', name));
  map[rel].download = `/downloads/${name}`;
}

await fs.mkdir(path.dirname(MAP), { recursive: true });
const sorted = Object.fromEntries(Object.keys(map).sort().map((k) => [k, map[k]]));
await fs.writeFile(MAP, JSON.stringify(sorted, null, 1));
console.log('done', Object.keys(map).length, 'entries');
