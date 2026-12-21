// docs/ の Markdown 同士の相対リンク（foo.md）をサイトの URL に書き換える。
// docs/ の外（tokens/ や components/）を指すリンクは GitHub の該当ファイルへ。
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const BASE = '/design-system';
const REPO = 'https://github.com/spst-tm/design-system/blob/main';

/** docs/ からの相対パス（拡張子なし）→ サイトのルート */
export function docRoute(rel) {
  const id = rel.replace(/\.md$/, '');
  if (id === 'ai-guide') return '/ai/';
  if (id === 'getting-started') return '/getting-started/';
  return `/${id}/`;
}

export function rehypeDocLinks() {
  return (tree, file) => {
    const from = file.path ? path.dirname(file.path) : path.join(ROOT, 'docs');
    const walk = (node) => {
      if (node.type === 'element' && node.tagName === 'a' && typeof node.properties?.href === 'string') {
        const href = node.properties.href;
        if (!/^[a-z]+:|^#|^\//i.test(href)) {
          const [p, hash] = href.split('#');
          const abs = path.resolve(from, p);
          const relDocs = path.relative(path.join(ROOT, 'docs'), abs);
          if (p.endsWith('.md') && !relDocs.startsWith('..')) {
            node.properties.href = BASE + docRoute(relDocs.split(path.sep).join('/')) + (hash ? `#${hash}` : '');
          } else {
            node.properties.href = `${REPO}/${path.relative(ROOT, abs).split(path.sep).join('/')}${hash ? `#${hash}` : ''}`;
          }
        }
      }
      node.children?.forEach(walk);
    };
    walk(tree);
  };
}
