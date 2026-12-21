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
const HEADER = `/* ${src.name} — generated from tokens/tokens.json by scripts/build.mjs. Do not edit. */\n`;
const list = (section) => src[section]?.tokens ?? [];

// 値の解決: {alias} は var(--alias) に、テーマ欠落は第1テーマを継承
const valueFor = (tok, key, fallback = first) =>
  typeof tok.value === 'string' ? tok.value : tok.value[key] ?? tok.value[fallback];
const cssValue = (v) => v.replace(/^\{(.+)\}$/, 'var(--$1)');
const colorLike = [...list('palette'), ...list('color')];
const resolve = (v, theme, seen = new Set()) => {
  const m = /^\{(.+)\}$/.exec(v);
  if (!m) return v;
  if (seen.has(m[1])) throw new Error(`alias cycle: ${m[1]}`);
  seen.add(m[1]);
  const t = colorLike.find((x) => x.name === m[1]);
  if (!t) throw new Error(`missing alias target: ${m[1]}`);
  return resolve(valueFor(t, theme), theme, seen);
};
// 全エイリアスが解決できることを先に確かめる
for (const th of themes) for (const t of colorLike) resolve(valueFor(t, th), th);

const themed = [...list('palette'), ...list('color'), ...list('shadow')];
const block = (theme, indent = '  ') =>
  themed.map((t) => `${indent}--${t.name}: ${cssValue(valueFor(t, theme))};`).join('\n');
const decls = (tokens, key = 'default', indent = '  ') =>
  tokens.map((t) => `${indent}--${t.name}: ${valueFor(t, key, 'default')};`).join('\n');

// ---------- tokens.css ----------
let css = HEADER;
css += `:root,\n[data-theme="${first}"] {\n  color-scheme: ${first};\n${block(first)}\n}\n\n`;
for (const th of themes.slice(1)) {
  css += `[data-theme="${th}"] {\n  color-scheme: ${th};\n${block(th)}\n}\n\n`;
  css += `@media (prefers-color-scheme: ${th}) {\n  :root:not([data-theme]) {\n    color-scheme: ${th};\n${block(th, '    ')}\n  }\n}\n\n`;
}
const flat = [...list('spacing'), ...list('radius'), ...list('size'), ...list('motion'), ...list('z')];
css += `:root {\n${decls(flat)}\n`;
css += Object.entries(src.type.families).map(([k, v]) => `  --font-${k}: ${v};`).join('\n') + '\n}\n\n';
// 密度: 値に compact を持つトークンだけ上書き
const dense = flat.filter((t) => typeof t.value === 'object' && t.value.compact);
if (dense.length) css += `[data-density="compact"] {\n${decls(dense, 'compact')}\n}\n\n`;
// 動きを減らす設定: 時間を 0 に近づけ、バネを標準に戻す（状態の変化そのものは残す）
const durations = list('motion').filter((t) => t.name.startsWith('duration-'));
if (durations.length) {
  css += `@media (prefers-reduced-motion: reduce) {\n  :root {\n${durations.map((t) => `    --${t.name}: 1ms;`).join('\n')}\n    --ease-spring: var(--ease-standard);\n  }\n}\n\n`;
}
// Spica Glow（glow-1..3 があるときだけ）
if (['glow-1', 'glow-2', 'glow-3'].every((n) => list('color').some((t) => t.name === n))) {
  css += `:root {\n  --gradient-glow: linear-gradient(120deg, var(--glow-1), var(--glow-2) 55%, var(--glow-3));\n}\n\n`;
}
const styles = src.type.groups.flatMap((g) => g.styles.map((s) => ({ ...s, family: s.family ?? g.family })));
for (const s of styles) {
  css += `.text-${s.name} {\n  font-family: var(--font-${s.family});\n  font-size: ${s.fontSize};\n  line-height: ${s.lineHeight};\n  font-weight: ${s.fontWeight};\n`;
  if (s.letterSpacing) css += `  letter-spacing: ${s.letterSpacing};\n`;
  if (s.fontFeatureSettings) css += `  font-feature-settings: ${s.fontFeatureSettings};\n`;
  if (s.textTransform) css += `  text-transform: ${s.textTransform};\n`;
  css += '}\n\n';
}
writeFileSync(join(out, 'tokens.css'), css.trimEnd() + '\n');

// ---------- tokens.js / tokens.d.ts ----------
const byTheme = (tokens, fn) => Object.fromEntries(themes.map((th) => [th, Object.fromEntries(tokens.map((t) => [t.name, fn(t, th)]))]));
const colors = byTheme(list('color'), (t, th) => resolve(valueFor(t, th), th));
const palette = byTheme(list('palette'), (t, th) => valueFor(t, th));
const shadows = byTheme(list('shadow'), (t, th) => valueFor(t, th));
const plain = (section) => Object.fromEntries(list(section).map((t) => [t.name, t.value]));
const typography = Object.fromEntries(styles.map((s) => [s.name, {
  fontFamily: src.type.families[s.family], fontSize: s.fontSize, lineHeight: s.lineHeight, fontWeight: s.fontWeight,
  ...(s.letterSpacing && { letterSpacing: s.letterSpacing }),
  ...(s.fontFeatureSettings && { fontFeatureSettings: s.fontFeatureSettings }),
  ...(s.textTransform && { textTransform: s.textTransform }),
}]));
const data = {
  name: src.name,
  themes,
  color: colors,
  palette,
  shadow: shadows,
  spacing: plain('spacing'),
  radius: plain('radius'),
  size: plain('size'),
  motion: plain('motion'),
  z: plain('z'),
  fontFamily: src.type.families,
  typography,
};
const js = `${HEADER}export const tokens = ${JSON.stringify(data, null, 2)};\n\n/** CSS 変数参照を返す: cssVar('primary') -> 'var(--primary)' */\nexport const cssVar = (name) => \`var(--\${name})\`;\n\nexport default tokens;\n`;
writeFileSync(join(out, 'tokens.js'), js);

const keys = (o) => Object.keys(o).map((k) => JSON.stringify(k)).join(' | ') || 'never';
const dts = `${HEADER}export type Theme = ${themes.map((t) => JSON.stringify(t)).join(' | ')};
export type ColorToken = ${keys(colors[first])};
export type PaletteToken = ${keys(palette[first])};
export type ShadowToken = ${keys(shadows[first])};
export type SpacingToken = ${keys(data.spacing)};
export type RadiusToken = ${keys(data.radius)};
export type SizeToken = ${keys(data.size)};
export type MotionToken = ${keys(data.motion)};
export type ZToken = ${keys(data.z)};
export type TypographyToken = ${keys(typography)};
export interface TextStyle { fontFamily: string; fontSize: string; lineHeight: string; fontWeight: number; letterSpacing?: string; fontFeatureSettings?: string; textTransform?: string }
export declare const tokens: {
  name: string;
  themes: Theme[];
  color: Record<Theme, Record<ColorToken, string>>;
  palette: Record<Theme, Record<PaletteToken, string>>;
  shadow: Record<Theme, Record<ShadowToken, string>>;
  spacing: Record<SpacingToken, string>;
  radius: Record<RadiusToken, string>;
  size: Record<SizeToken, string | { default: string; compact?: string }>;
  motion: Record<MotionToken, string>;
  z: Record<ZToken, string>;
  fontFamily: Record<${keys(src.type.families)}, string>;
  typography: Record<TypographyToken, TextStyle>;
};
export declare const cssVar: (name: ColorToken | PaletteToken | ShadowToken | SpacingToken | RadiusToken | SizeToken | MotionToken | ZToken) => string;
export default tokens;
`;
writeFileSync(join(out, 'tokens.d.ts'), dts);

// ---------- figma-variables.json ----------
// Figma の Variables に同期するための中間形式（コレクション → モード → 変数）
const figmaColor = (name, tokens) => ({
  name,
  modes: src.color.themes.map((t) => t.name),
  variables: tokens.map((t) => ({
    name: t.name,
    type: 'COLOR',
    description: t.usage,
    values: Object.fromEntries(src.color.themes.map((th) => {
      const v = valueFor(t, th.id);
      const m = /^\{(.+)\}$/.exec(v);
      return [th.name, m ? { alias: m[1] } : v];
    })),
  })),
});
const figma = {
  generatedFrom: 'tokens/tokens.json',
  collections: [
    figmaColor('Palette', list('palette')),
    figmaColor('Color', list('color')),
    {
      name: 'Dimension',
      modes: ['Default', 'Compact'],
      variables: [...list('spacing'), ...list('radius'), ...list('size')].map((t) => ({
        name: `${t.name.split('-')[0]}/${t.name}`,
        type: 'FLOAT',
        description: t.usage,
        values: { Default: parseFloat(valueFor(t, 'default', 'default')), Compact: parseFloat(valueFor(t, 'compact', 'default')) },
      })),
    },
  ],
  textStyles: Object.entries(typography).map(([name, s]) => ({ name, ...s })),
  effectStyles: list('shadow').map((t) => ({ name: t.name, values: Object.fromEntries(themes.map((th) => [th, valueFor(t, th)])) })),
};
writeFileSync(join(out, 'figma-variables.json'), JSON.stringify(figma, null, 2) + '\n');

// ---------- components.css ----------
copyFileSync(join(root, 'components/components.css'), join(out, 'components.css'));

console.log('built: dist/tokens.css, dist/tokens.js, dist/tokens.d.ts, dist/figma-variables.json, dist/components.css');
