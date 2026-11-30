// Step 4b of migration: web versions of the original videos -> public/media (same YYYY/MM path as the upload).
//   <name>.mp4     1080p H.264, faststart (hero/background clips have no audio track)
//   <name>-sm.mp4  720p for phones / slow connections
//   <name>-poster.webp  first-frame poster
// MAX_0037.mp4 (104 MB) is over GitHub's 100 MB file limit, so a visually lossless CRF-18 archival copy is also
// written to _migration/video-archive/ (committed); the untouched original stays local in _migration/originals.
// Needs ffmpeg: set FFMPEG or install ffmpeg-static. Usage: node scripts/transcode-video.mjs
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync } from 'node:fs';
import path from 'node:path';

const FF = process.env.FFMPEG || 'C:/Users/Apex-10/tools/ffmpeg/node_modules/ffmpeg-static/ffmpeg.exe';
const SRC = path.resolve('_migration/originals');
const OUT = path.resolve('public/media');
const videos = [
  { rel: '2024/11/MAX_0037.mp4', audio: false, archive: true },
  { rel: '2022/08/tok-rv-2.mp4-1080p-2.mp4', audio: true },
  { rel: '2022/06/Time-Lapse-Video-Of-Aurora-Borealis.mp4', audio: false },
];
const run = (args) => execFileSync(FF, ['-hide_banner', '-loglevel', 'error', '-y', ...args], { stdio: 'inherit' });

for (const v of videos) {
  const input = path.join(SRC, v.rel);
  const base = path.join(OUT, v.rel.replace(/\.mp4$/, ''));
  mkdirSync(path.dirname(base), { recursive: true });
  const a = v.audio ? ['-c:a', 'aac', '-b:a', '128k'] : ['-an'];
  const common = ['-c:v', 'libx264', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-movflags', '+faststart'];
  if (!existsSync(`${base}.mp4`)) run(['-i', input, '-vf', 'scale=-2:1080', ...common, '-crf', '25', ...a, `${base}.mp4`]);
  if (!existsSync(`${base}-sm.mp4`)) run(['-i', input, '-vf', 'scale=-2:720', ...common, '-crf', '28', ...a, `${base}-sm.mp4`]);
  if (!existsSync(`${base}-poster.webp`)) run(['-ss', '0.5', '-i', input, '-frames:v', '1', '-vf', 'scale=1600:-2', '-quality', '78', `${base}-poster.webp`]);
  if (v.archive) {
    const arch = path.resolve('_migration/video-archive', v.rel.replace(/\.mp4$/, '-archival-crf18.mp4'));
    mkdirSync(path.dirname(arch), { recursive: true });
    if (!existsSync(arch)) run(['-i', input, '-c:v', 'libx264', '-preset', 'slow', '-crf', '18', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '256k', '-movflags', '+faststart', arch]);
  }
  console.log('done', v.rel);
}
