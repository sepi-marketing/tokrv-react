// Prints a compact, human-readable outline of the dumped content (_migration/content/<slug>.json).
// Usage: node scripts/outline.mjs [slug ...]
import fs from 'node:fs';
const U = 'https://tokrv.net/wp-content/uploads/';
const slugs = process.argv.slice(2);
for (const s of slugs) {
  const j = JSON.parse(fs.readFileSync(`_migration/content/${s}.json`, 'utf8'));
  console.log(`\n######## ${s}  | ${j.title.split('Accessibility Tools')[0]} | desc: ${j.description}`);
  for (const i of j.items) {
    const out = [`-- [${i.type}]`];
    if (i.bg) out.push(`   BG: ${JSON.stringify(i.bg)}`);
    for (const h of i.headings || []) out.push(`   ${h}`);
    for (const t of i.text || []) out.push(`   T: ${t}`);
    for (const m of i.images || []) out.push(`   IMG: ${m.src.replace(U, '')} [${m.alt}]`);
    for (const v of i.videos || []) out.push(`   VID: ${v}`);
    for (const a of i.links || []) out.push(`   A: ${a.text} -> ${a.href}`);
    for (const f of i.form || []) out.push(`   F: ${f}`);
    if (i.html) out.push(`   HTML: ${i.html.slice(0, 500)}`);
    if (i.videoSettings) out.push(`   VS: ${i.videoSettings.slice(0, 300)}`);
    console.log(out.join('\n'));
  }
}
