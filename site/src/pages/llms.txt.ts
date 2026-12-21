// AI 向けの目次（https://llmstxt.org の形）。
import { docs, components, nav } from '../lib/content';

const SITE = 'https://spst-tm.github.io/design-system';

export function GET() {
  const lines = [
    '# SPICA',
    '',
    '> spst（Speedstar）のデザインシステム。Playfully Precise. 精緻に、遊び心を。Web・iOS・グラフィックで同じトークンと部品を使う。MIT License。',
    '',
    '- リポジトリ: https://github.com/spst-tm/design-system',
    `- すべての値: ${SITE}/tokens.json`,
    `- 全文: ${SITE}/llms-full.txt`,
    '',
  ];
  for (const s of nav) {
    if (s.title === 'コンポーネント') continue;
    lines.push(`## ${s.title}`, '');
    for (const i of s.items) if (!i.href.endsWith('.txt')) lines.push(`- [${i.label}](${i.href.startsWith('http') ? i.href : SITE + i.href})`);
    lines.push('');
  }
  lines.push('## コンポーネント', '');
  for (const c of components) lines.push(`- [${c.label}（${c.name}）](${SITE}/components/${c.slug}/): ${c.summary}`);
  lines.push('');
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
