// Downloads car photos from Wikimedia Commons into assets/welcome and generates index.ts
// Usage (from makhlouf-app): node scripts/fetch-welcome-images.js   (Node 18+)
const fs = require('fs'), path = require('path');
const UA = 'MakhloufApp/1.0 (https://github.com/oussema-tarhouni/flmi-k)';
const API = 'https://commons.wikimedia.org/w/api.php';
const OUT = path.join(__dirname, '..', 'assets', 'welcome');
const BAD = /interior|dashboard|engine|logo|badge|seat|wheel|detail|cockpit|rear light|headlight/i;

// [kind, value]: 't' = exact file title, 's' = search text
const SOURCES = [
  ['t', 'File:Renault Clio (V, Facelift) – f 02092025.jpg'],
  ['s', 'Dacia Sandero Stepway 2023 front'],
  ['s', 'Peugeot 208 II front'],
  ['s', 'Volkswagen Golf VIII front'],
  ['s', 'Hyundai i20 2021 front'],
  ['s', 'Kia Picanto 2021 front'],
];

const api = async (extra) => {
  const q = new URLSearchParams({ action: 'query', format: 'json', prop: 'imageinfo',
    iiprop: 'url|mime|size', iiurlwidth: '1280', ...extra });
  const r = await fetch(`${API}?${q}`, { headers: { 'User-Agent': UA } });
  if (!r.ok) throw new Error('API ' + r.status);
  return Object.values((await r.json()).query?.pages || {});
};

const pick = (pages) => pages
  .filter(p => p.imageinfo?.[0])
  .sort((a, b) => (a.index ?? 0) - (b.index ?? 0))
  .map(p => ({ title: p.title, i: p.imageinfo[0] }))
  .find(({ title, i }) => i.mime === 'image/jpeg' && i.width >= 1600 && i.width > i.height * 1.2 && !BAD.test(title));

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const files = [];
  for (const [kind, val] of SOURCES) {
    try {
      const pages = await api(kind === 't' ? { titles: val }
        : { generator: 'search', gsrsearch: val, gsrnamespace: '6', gsrlimit: '15' });
      const hit = pick(pages);
      if (!hit) { console.log('skip (no match):', val); continue; }
      const res = await fetch(hit.i.thumburl || hit.i.url, { headers: { 'User-Agent': UA } });
      if (!res.ok) throw new Error('download ' + res.status);
      const name = `${files.length + 1}.jpg`;
      fs.writeFileSync(path.join(OUT, name), Buffer.from(await res.arrayBuffer()));
      files.push(name);
      console.log('ok', name, '<-', hit.title);
    } catch (e) { console.log('fail:', val, e.message); }
  }
  if (!files.length) { console.error('No image downloaded. Check your connection.'); process.exit(1); }
  fs.writeFileSync(path.join(OUT, 'index.ts'),
    `export default [\n${files.map(f => `  require('./${f}'),`).join('\n')}\n];\n`);
  console.log(`Done: ${files.length} images + assets/welcome/index.ts`);
})();
