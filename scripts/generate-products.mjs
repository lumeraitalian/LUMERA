// Scans img/<category>/ for .jpg/.jpeg and writes data/products.json.
// Filename convention:  "LUMERA <Product Name> - <Price in USD>.jpg"
//   e.g. "LUMERA Hyaluronic Acid 1% - 74.40.jpg"
// Name and price are read from the filename. No manual registration needed.
import { readdir, writeFile, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const CATEGORIES = ['meso-serum', 'peeling'];
const natural = new Intl.Collator('en', { numeric: true, sensitivity: 'base' });

function pretty(n) {
  return n.replace(/\b([A-Za-z])_/g, '$1-').replace(/_/g, ' ').split(' ')
    .map(w => /^[A-Z]{4,}$/.test(w) ? w[0] + w.slice(1).toLowerCase() : w).join(' ');
}

function parse(file) {
  const base = file.replace(/\.jpe?g$/i, '').trim().replace(/\s+/g, ' ');
  // Split on the LAST " - " (spaces around the dash), so names like "GHK-Cu" stay intact.
  const m = base.match(/^(.+?)\s+-\s+\$?\s*(\d+(?:[.,]\d{1,2})?)\s*(?:\$|USD)?$/i);
  let title = base, price = null;
  if (m) { title = m[1].trim(); price = Number(m[2].replace(',', '.')); }
  let brand = null, name = title;
  const b = title.match(/^lumera\s*®?\s+(.+)$/i);
  if (b) { brand = 'LUMERA'; name = b[1].trim(); }
  return { brand, name: pretty(name), title, price, currency: price === null ? null : 'USD' };
}

const categories = {};
for (const cat of CATEGORIES) {
  let files = [];
  try {
    files = (await readdir(resolve(root, 'img', cat), { withFileTypes: true }))
      .filter(e => e.isFile() && /\.jpe?g$/i.test(e.name))
      .map(e => e.name)
      .sort(natural.compare);
  } catch { /* folder missing -> empty category */ }
  // Relative paths (no leading slash) so GitHub Pages repo subpaths work.
  categories[cat] = files.map(f => ({
    file: f,
    src: `img/${cat}/${encodeURIComponent(f)}`,
    ...parse(f)
  }));
}

await mkdir(resolve(root, 'data'), { recursive: true });
await writeFile(resolve(root, 'data/products.json'), JSON.stringify({ categories }, null, 2) + '\n');
console.log(CATEGORIES.map(c => `${c}: ${categories[c].length}`).join(' | '));
