// Helpers for turning Obsidian-style references (e.g. "[[photo.jpg]]" or
// "photos/photo.jpg") into URLs. Everything in vault/media is served at the
// site root, so vault/media/photos/a.jpg -> /photos/a.jpg
import fs from 'node:fs';
import path from 'node:path';

const MEDIA_DIR = path.resolve('vault/media');
let index = null;

function buildIndex() {
  const map = new Map();
  const walk = (dir) => {
    if (!fs.existsSync(dir)) return;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else {
        const rel = path.relative(MEDIA_DIR, full).split(path.sep).join('/');
        const key = entry.name.toLowerCase();
        if (!map.has(key)) map.set(key, rel);
      }
    }
  };
  walk(MEDIA_DIR);
  return map;
}

export function joinBase(base, p) {
  const b = (base || '/').replace(/\/+$/, '');
  const clean = String(p || '').replace(/^\/+/, '');
  return `${b}/${clean}`;
}

/** Resolve a media reference to a site URL (base-aware). Returns null if empty. */
export function mediaUrl(ref, base = '/') {
  if (!ref) return null;
  let r = String(ref).trim();
  if (/^https?:\/\//i.test(r)) return r;
  // Obsidian property links: "[[file.jpg]]" or "![[file.jpg|alt]]"
  r = r.replace(/^!?\[\[/, '').replace(/\]\]$/, '').split('|')[0].trim();
  r = r.replace(/^\/?(vault\/)?media\//, '');
  if (!index) index = buildIndex();
  const hit = index.get(path.posix.basename(r).toLowerCase());
  const exists = fs.existsSync(path.join(MEDIA_DIR, r));
  return joinBase(base, exists ? r : hit || r);
}

/** List image files in a media sub-folder (for galleries). */
export function listImages(sub) {
  const dir = path.join(MEDIA_DIR, sub);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => /\.(jpe?g|png|webp|avif|gif)$/i.test(f))
    .sort()
    .map((f) => `${sub}/${f}`);
}
