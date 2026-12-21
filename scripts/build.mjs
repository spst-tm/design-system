// tokens/tokens.json から dist/ の各フォーマットを生成する（依存なし）。
// 使い方: node scripts/build.mjs
import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = JSON.parse(readFileSync(join(root, 'tokens/tokens.json'), 'utf8'));
const out = join(root, 'dist');
mkdirSync(out, { recursive: true });

const themes = src.color.themes.map((t) => t.id);
const first = themes[0];
const HEADER = '/* Generated from tokens/tokens.json by scripts/build.mjs. Do not edit. */\n';

// 値の解決: {alias} は var(--alias) に、テーマ欠落は第1テーマを継承
const valueFor = (tok, theme) =>
  typeof tok.value === 'string' ? tok.value : tok.value[theme] ?? tok.value[first];
const cssValue = (v) => v.replace(/^\{(.+)\}$/, 'var(--$1)');
const resolve = (v, theme, seen = new Set()) => {
  const m = /^\{(.+)\}$/.exec(v);
  if (!m) return v;
  if (seen.has(m[1])) throw new Error(`alias cycle: ${m[1]}`);
  seen.add(m[1]);
  const t = src.color.tokens.find((x) => x.name === m[1]);
  if (!t) throw new Error(`missing alias target: ${m[1]}`);
  return resolve(valueFor(t, theme), theme, seen);
};

const themed = [...src.color.tokens, ...(src.shadow?.tokens ?? [])];
const block = (theme) =>
  themed.map((t) => `  --${t.name}: ${cssValue(valueFor(t, theme))};`).join('\n');

// ---------- tokens.css ----------
let css = HEADER;
css += `:root,\n[data-theme="${first}"] {\n  color-scheme: ${first};\n${block(first)}\n}\n\n`;
for (const th of themes.slice(1)) {
  css += `[data-theme="${th}"] {\n  color-scheme: ${th};\n${block(th)}\n}\n\n`;
  css += `@media (prefers-color-scheme: ${th}) {\n  :root:not([data-theme]) {\n    color-scheme: ${th};\n${block(th).replace(/^/gm, '  ')}\n  }\n}\n\n`;
}
const flat = [...src.spacing.tokens, ...src.radius.tokens];
css += `:root {\n${flat.map((t) => `  --${t.name}: ${t.value};`).join('\n')}\n`;
css += Object.entries(src.type.families).map(([k, v]) => `  --font-${k}: ${v};`).join('\n') + '\n}\n\n';
// AI グラデーション（ai-1..ai-3 があるときだけ）
if (['ai-1', 'ai-2', 'ai-3'].every((n) => src.color.tokens.some((t) => t.name === n))) {
  css += `:root {\n  --gradient-ai: linear-gradient(120deg, var(--ai-1), var(--ai-2) 55%, var(--ai-3));\n}\n\n`;
}
for (const g of src.type.groups) {
  for (const s of g.styles) {
    css += `.text-${s.name} {\n  font-family: var(--font-${s.family ?? g.family});\n  font-size: ${s.fontSize};\n  line-height: ${s.lineHeight};\n  font-weight: ${s.fontWeight};\n`;
    if (s.letterSpacing) css += `  letter-spacing: ${s.letterSpacing};\n`;
    css += '}\n\n';
  }
}
writeFileSync(join(out, 'tokens.css'), css.trimEnd() + '\n');

// ---------- tokens.js / tokens.d.ts ----------
const colors = Object.fromEntries(
  themes.map((th) => [th, Object.fromEntries(src.color.tokens.map((t) => [t.name, resolve(valueFor(t, th), th)]))]),
);
const shadows = Object.fromEntries(
  themes.map((th) => [th, Object.fromEntries((src.shadow?.tokens ?? []).map((t) => [t.name, valueFor(t, th)]))]),
);
const typography = Object.fromEntries(
  src.type.groups.flatMap((g) =>
    g.styles.map((s) => [s.name, { fontFamily: src.type.families[s.family ?? g.family], fontSize: s.fontSize, lineHeight: s.lineHeight, fontWeight: s.fontWeight, ...(s.letterSpacing && { letterSpacing: s.letterSpacing }) }]),
  ),
);
const data = {
  themes,
  color: colors,
  shadow: shadows,
  spacing: Object.fromEntries(src.spacing.tokens.map((t) => [t.name, t.value])),
  radius: Object.fromEntries(src.radius.tokens.map((t) => [t.name, t.value])),
  fontFamily: src.type.families,
  typography,
};
const js = `${HEADER}export const tokens = ${JSON.stringify(data, null, 2)};\n\n/** CSS 変数参照を返す: cssVar('brand') -> 'var(--brand)' */\nexport const cssVar = (name) => \`var(--\${name})\`;\n\nexport default tokens;\n`;
writeFileSync(join(out, 'tokens.js'), js);

const keys = (o) => Object.keys(o).map((k) => JSON.stringify(k)).join(' | ');
const dts = `${HEADER}export type Theme = ${themes.map((t) => JSON.stringify(t)).join(' | ')};
export type ColorToken = ${keys(colors[first])};
export type ShadowToken = ${keys(shadows[first]) || 'never'};
export type SpacingToken = ${keys(data.spacing)};
export type RadiusToken = ${keys(data.radius)};
export type TypographyToken = ${keys(typography)};
export interface TextStyle { fontFamily: string; fontSize: string; lineHeight: string; fontWeight: number; letterSpacing?: string }
export declare const tokens: {
  themes: Theme[];
  color: Record<Theme, Record<ColorToken, string>>;
  shadow: Record<Theme, Record<ShadowToken, string>>;
  spacing: Record<SpacingToken, string>;
  radius: Record<RadiusToken, string>;
  fontFamily: Record<${keys(src.type.families)}, string>;
  typography: Record<TypographyToken, TextStyle>;
};
export declare const cssVar: (name: ColorToken | ShadowToken | SpacingToken | RadiusToken) => string;
export default tokens;
`;
writeFileSync(join(out, 'tokens.d.ts'), dts);

// ---------- figma-variables.json ----------
// Figma の Variables に同期するための中間形式（コレクション → モード → 変数）
const figma = {
  generatedFrom: 'tokens/tokens.json',
  collections: [
    {
      name: 'Color',
      modes: src.color.themes.map((t) => t.name),
      variables: src.color.tokens.map((t) => ({
        name: t.name,
        type: 'COLOR',
        description: t.usage,
        values: Object.fromEntries(src.color.themes.map((th) => {
          const v = valueFor(t, th.id);
          const m = /^\{(.+)\}$/.exec(v);
          return [th.name, m ? { alias: m[1] } : v];
        })),
      })),
    },
    {
      name: 'Dimension',
      modes: ['Default'],
      variables: flat.map((t) => ({
        name: `${t.name.startsWith('space') ? 'spacing' : 'radius'}/${t.name}`,
        type: 'FLOAT',
        description: t.usage,
        values: { Default: parseFloat(t.value) },
      })),
    },
  ],
  textStyles: Object.entries(typography).map(([name, s]) => ({ name, ...s })),
  effectStyles: (src.shadow?.tokens ?? []).map((t) => ({ name: t.name, values: Object.fromEntries(themes.map((th) => [th, valueFor(t, th)])) })),
};
writeFileSync(join(out, 'figma-variables.json'), JSON.stringify(figma, null, 2) + '\n');

// ---------- components.css ----------
copyFileSync(join(root, 'components/components.css'), join(out, 'components.css'));

console.log('built: dist/tokens.css, dist/tokens.js, dist/tokens.d.ts, dist/figma-variables.json, dist/components.css');
