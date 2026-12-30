// Tiny remark plugin so notes written in Obsidian render correctly:
//   ![[photo.jpg]]        -> <img src="/photos/photo.jpg">
//   ![[photo.jpg|Caption]] -> image with alt text "Caption"
//   [[Some Note]] / [[Some Note|label]] -> plain text (no broken links)
import { mediaUrl } from './media.mjs';

const EMBED = /!\[\[([^\]]+)\]\]|\[\[([^\]]+)\]\]/g;

function transform(node, base) {
  if (!node.children) return;
  const out = [];
  for (const child of node.children) {
    if (child.type === 'text' && EMBED.test(child.value)) {
      EMBED.lastIndex = 0;
      let last = 0;
      let m;
      while ((m = EMBED.exec(child.value))) {
        if (m.index > last) out.push({ type: 'text', value: child.value.slice(last, m.index) });
        if (m[1]) {
          const [file, alt] = m[1].split('|');
          out.push({ type: 'image', url: mediaUrl(file, base), alt: (alt || '').trim(), title: null });
        } else {
          const [note, label] = m[2].split('|');
          out.push({ type: 'text', value: (label || note).trim() });
        }
        last = EMBED.lastIndex;
      }
      if (last < child.value.length) out.push({ type: 'text', value: child.value.slice(last) });
    } else {
      // Site-relative links like [Book us](/booking) must respect the base path.
      if (child.type === 'link' && /^\/(?!\/)/.test(child.url || '') && base !== '/') {
        child.url = base.replace(/\/+$/, '') + child.url;
      }
      transform(child, base);
      out.push(child);
    }
  }
  node.children = out;
}

export default function remarkObsidian(options = {}) {
  const base = options.base || '/';
  return (tree) => transform(tree, base);
}
