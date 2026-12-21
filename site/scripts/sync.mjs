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

// 書体 Gen Interface JP：サイトでは npm のパッケージから自前で配る（使うウェイトだけ）
const gen = path.join(site, 'node_modules', 'gen-interface-jp');
const fontsOut = path.join(pub, 'fonts', 'gen-interface-jp');
rmSync(fontsOut, { recursive: true, force: true });
for (const [css, dir] of [['400.css', 'normal/400'], ['700.css', 'normal/700'], ['800.css', 'normal/800'], ['display-800.css', 'display/800']]) {
  cpSync(path.join(gen, css), path.join(fontsOut, css));
  cpSync(path.join(gen, 'w', dir), path.join(fontsOut, 'w', dir), { recursive: true });
}
cpSync(path.join(gen, 'OFL.txt'), path.join(fontsOut, 'OFL.txt'));
console.log('synced dist/, samples/, showcase, tokens.json, fonts → site/public/');
