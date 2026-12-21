// AI に丸ごと渡すための全文：docs/ と部品の説明をつなげる。
import { docs, components } from '../lib/content';

const ORDER = ['ai-guide', 'getting-started', 'brand', 'principles-to-spec'];

export function GET() {
  const sorted = [...docs].sort((a, b) => {
    const ia = ORDER.indexOf(a.id), ib = ORDER.indexOf(b.id);
    return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib) || a.id.localeCompare(b.id);
  });
  const parts = sorted.map((d) => `<!-- docs/${d.id}.md -->\n${d.mod.rawContent().trim()}`);
  for (const c of components) parts.push(`<!-- components/docs/${c.name}/README.md -->\n${c.readme.rawContent().trim()}\n\n\`\`\`html\n${c.code}\n\`\`\``);
  return new Response(`# SPICA — 全文\n\n${parts.join('\n\n---\n\n')}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
