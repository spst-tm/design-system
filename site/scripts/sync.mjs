// リポジトリの dist/・samples/・showcase を public/ に写す（生成物なのでコミットしない）。
import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const site = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const root = path.resolve(site, '..');
const pub = path.join(site, 'public');

for (const dir of ['dist', 'samples', 'showcase', 'components']) rmSync(path.join(pub, dir), { recursive: true, force: true });
cpSync(path.join(root, 'dist'), path.join(pub, 'dist'), { recursive: true });
cpSync(path.join(root, 'samples'), path.join(pub, 'samples'), { recursive: true });
mkdirSync(path.join(pub, 'showcase'), { recursive: true });
for (const f of readdirSync(path.join(root, 'components'))) {
  if (f.endsWith('.html')) cpSync(path.join(root, 'components', f), path.join(pub, 'showcase', f));
}
// components/ はサイトの /components/ と重なるので /showcase/ に置き、サンプルからのリンクも合わせる
const idx = path.join(pub, 'samples', 'index.html');
writeFileSync(idx, readFileSync(idx, 'utf8').replaceAll('../components/', '../showcase/'));
cpSync(path.join(root, 'tokens', 'tokens.json'), path.join(pub, 'tokens.json'));
console.log('synced dist/, samples/, showcase, tokens.json → site/public/');
