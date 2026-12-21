// サイトの中身はすべてリポジトリから読む（docs/・components/docs/・tokens/）。ここで手書きしない。
import { docRoute } from './rehype-doc-links.mjs';

type MdModule = {
  Content: any;
  getHeadings: () => { depth: number; slug: string; text: string }[];
  rawContent: () => string;
  file: string;
};

const docModules = import.meta.glob<MdModule>('../../../docs/**/*.md', { eager: true });
const compReadmes = import.meta.glob<MdModule>('../../../components/docs/*/README.md', { eager: true });
const compPreviews = import.meta.glob<string>('../../../components/docs/*/preview.html', {
  eager: true, query: '?raw', import: 'default',
});

export type Doc = { id: string; route: string; title: string; mod: MdModule };

export const docs: Doc[] = Object.entries(docModules).map(([p, mod]) => {
  const id = p.split('/docs/')[1].replace(/\.md$/, '');
  const h1 = mod.getHeadings().find((h) => h.depth === 1);
  return { id, route: docRoute(id + '.md'), title: h1?.text ?? id, mod };
});

export const docById = (id: string) => docs.find((d) => d.id === id)!;

/** コンポーネントの並び（artifact と同じ順）と、サイドバーに出す名前 */
const COMPONENT_ORDER: [string, string, string][] = [
  ['Button', 'ボタン', 'Actions'],
  ['Field', '入力欄', 'Forms'],
  ['Toggle', 'チェック・スイッチ', 'Forms'],
  ['Inputs', '選択・検索', 'Forms'],
  ['Card', 'カード', 'Surfaces'],
  ['Glass', 'ガラスと光', 'Surfaces'],
  ['Badge', 'バッジ', 'Feedback'],
  ['Alert', 'アラート', 'Feedback'],
  ['Toast', 'トースト', 'Feedback'],
  ['Feedback', '進み・待ち・重なり', 'Feedback'],
  ['Tabs', 'タブ', 'Navigation'],
  ['Identity', 'アバター・タグ・チップ', 'Identity'],
  ['Data', '価格・リスト・表', 'Data'],
  ['Commerce', '商品・残高', 'Data'],
  ['GlowPrompt', 'AI プロンプト', 'AI'],
  ['Expressive', '表現色', 'Graphics'],
];

export type Component = {
  slug: string; name: string; label: string; group: string;
  readme: MdModule; summary: string; preview: string; code: string;
};

function cleanPreview(html: string) {
  return html
    .replace(/<!--\s*@dsCard[^>]*-->\s*/g, '')
    .replace(/<link[^>]*>\s*/g, '')
    .replace(/body\{[^}]*\}/g, '');
}
const BLOCK = 'div|button|label|form|ul|ol|li|p|input|select|section|table|thead|tbody|tr|nav|header|footer|a|h[1-6]|dialog|aside|article|figure';
/** 見本のマークアップを、ブロックの要素ごとに改行して字下げする */
function pretty(html: string) {
  const lines = html.replace(new RegExp(`>\\s*<(?=/?(${BLOCK})\\b)`, 'g'), '>\n<').split('\n');
  let depth = 0;
  return lines.map((l) => {
    const t = l.trim();
    const opens = (t.match(/<(div|ul|ol|form|section|table|thead|tbody|tr|nav|header|footer|dialog|aside|article|figure|label|li|select)\b/g) || []).length;
    const closes = (t.match(/<\/(div|ul|ol|form|section|table|thead|tbody|tr|nav|header|footer|dialog|aside|article|figure|label|li|select)>/g) || []).length;
    if (t.startsWith('</')) depth = Math.max(0, depth - 1);
    const out = '  '.repeat(depth) + t;
    depth = Math.max(0, depth + opens - closes + (t.startsWith('</') ? 1 : 0));
    return out;
  }).join('\n');
}
function codeOf(html: string) {
  return pretty(cleanPreview(html).replace(/<style>[\s\S]*?<\/style>\s*/g, '').trim());
}

export const components: Component[] = COMPONENT_ORDER.map(([name, label, group]) => {
  const readme = compReadmes[`../../../components/docs/${name}/README.md`];
  const raw = compPreviews[`../../../components/docs/${name}/preview.html`];
  const lines = readme.rawContent().split('\n').filter((l) => l.trim() && !l.startsWith('#'));
  return {
    slug: name.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase(),
    name, label, group, readme,
    summary: lines[0]?.replace(/^[-*]\s+/, '').replace(/[`*]/g, '') ?? '',
    preview: cleanPreview(raw),
    code: codeOf(raw),
  };
});

export type NavItem = { label: string; href: string };
export type NavSection = { title: string; items: NavItem[] };

const d = (id: string, label?: string): NavItem => ({ label: label ?? docById(id).title, href: docById(id).route });

export const nav: NavSection[] = [
  { title: 'はじめに', items: [d('getting-started', '使いはじめる'), d('ai-guide', 'AI で使う'), { label: 'llms.txt', href: '/llms.txt' }] },
  { title: 'ブランド', items: [d('brand', 'ブランドと思想'), d('principles-to-spec', '原則から仕様へ')] },
  {
    title: '基礎',
    items: [
      d('foundations/color', '色'), d('foundations/typography', '文字'), d('foundations/space-layout', '余白とレイアウト'),
      d('foundations/shape-elevation', '形と高さ'), d('foundations/motion', '動き'), d('foundations/interaction', '操作と状態'),
      d('foundations/iconography', 'アイコン'), d('foundations/writing', '文言'), d('foundations/graphics', 'グラフィック'),
    ],
  },
  { title: 'トークン', items: [{ label: 'すべてのトークン', href: '/tokens/' }] },
  { title: 'コンポーネント', items: [{ label: '一覧', href: '/components/' }, ...components.map((c) => ({ label: c.label, href: `/components/${c.slug}/` }))] },
  { title: '画面', items: [{ label: 'サンプル画面', href: '/screens/' }] },
  { title: '決定の記録', items: docs.filter((x) => x.id.startsWith('decisions/')).sort((a, b) => a.id.localeCompare(b.id)).map((x) => ({ label: x.title, href: x.route })) },
];

export const withBase = (href: string) => (href.startsWith('http') ? href : import.meta.env.BASE_URL.replace(/\/$/, '') + href);
