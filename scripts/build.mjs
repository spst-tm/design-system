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
const flat = [...list('spacing'), ...list('radius'), ...list('size'), ...list('motion'), ...list('z'), ...list('effect')];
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
// 表現色（テーマで変えない）と、その上に載せる文字色
if (list('expressive').length) {
  css += `:root {\n${list('expressive').map((t) => `  --${t.name}: ${t.value};\n  --on-${t.name}: ${t.on};`).join('\n')}\n}\n\n`;
}
// グラデーション
if (list('gradient').length) css += `:root {\n${decls(list('gradient'))}\n}\n\n`;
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
  effect: plain('effect'),
  expressive: Object.fromEntries(list('expressive').map((t) => [t.name, { value: t.value, on: t.on }])),
  gradient: plain('gradient'),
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
export type ExpressiveToken = ${keys(data.expressive)};
export type GradientToken = ${keys(data.gradient)};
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
  expressive: Record<ExpressiveToken, { value: string; on: string }>;
  gradient: Record<GradientToken, string>;
  fontFamily: Record<${keys(src.type.families)}, string>;
  typography: Record<TypographyToken, TextStyle>;
};
export declare const cssVar: (name: ColorToken | PaletteToken | ShadowToken | SpacingToken | RadiusToken | SizeToken | MotionToken | ZToken | ExpressiveToken | GradientToken) => string;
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
    { name: 'Expressive', modes: ['Default'], variables: list('expressive').map((t) => ({ name: t.name, type: 'COLOR', description: t.usage, values: { Default: t.value } })) },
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

// ---------- tailwind.css（Tailwind CSS v4 の @theme） ----------
// tokens.css の変数を Tailwind のユーティリティ名に結びつける（bg-primary, text-fg-muted, p-4, rounded-md など）
// tokens.css と同じ名前になる変数（radius・ease・font）は、自己参照にならないよう値をそのまま書く
const tw = [
  ...list('color').map((t) => `  --color-${t.name}: var(--${t.name});`),
  ...list('expressive').map((t) => `  --color-${t.name}: var(--${t.name});\n  --color-on-${t.name}: var(--on-${t.name});`),
  ...list('radius').map((t) => `  --radius-${t.name.replace('radius-', '')}: ${t.value};`),
  ...list('shadow').map((t) => `  --shadow-${t.name.replace('shadow-', 'e')}: var(--${t.name});`),
  ...list('motion').filter((t) => t.name.startsWith('ease-')).map((t) => `  --ease-${t.name.replace('ease-', '')}: ${t.value};`),
  ...Object.entries(src.type.families).map(([k, v]) => `  --font-${k}: ${v};`),
  ...styles.map((s) => `  --text-${s.name}: ${s.fontSize};\n  --text-${s.name}--line-height: ${s.lineHeight};\n  --text-${s.name}--font-weight: ${s.fontWeight};${s.letterSpacing ? `\n  --text-${s.name}--letter-spacing: ${s.letterSpacing};` : ''}`),
];
writeFileSync(join(out, 'tailwind.css'), `${HEADER}/* 使い方: @import "tailwindcss"; @import "@spst-tm/spica/tokens.css"; @import "@spst-tm/spica/tailwind.css"; */\n@theme inline {\n  --spacing: 4px;\n${tw.join('\n')}\n}\n`);

// ---------- ios/SpicaTokens.swift（SwiftUI） ----------
const hex = (h) => `0x${h.replace('#', '').toUpperCase()}`;
const camel = (n) => n.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase());
const rgbaOf = (c) => c.startsWith('#')
  ? [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16), 1]
  : c.match(/rgba?\(([^)]+)\)/)[1].split(',').map((x) => parseFloat(x));
const swiftRGBA = (c) => { const [r, g, b, a] = rgbaOf(c); return `(${r}, ${g}, ${b}, ${a})`; };
const swiftColors = list('color').map((t) => {
  const l = colors.light[t.name], d = colors.dark[t.name];
  const both = l.startsWith('#') && d.startsWith('#');
  return `    /// ${t.usage}\n    static let ${camel(t.name)} = ${both ? `Color(light: ${hex(l)}, dark: ${hex(d)})` : `Color(light: ${swiftRGBA(l)}, dark: ${swiftRGBA(d)})`}`;
}).join('\n');
const swiftSpark = list('expressive').map((t) => `    static let ${camel(t.name)} = Color(hex: ${hex(t.value)})\n    static let on${camel(t.name).replace(/^./, (c) => c.toUpperCase())} = Color(hex: ${hex(t.on)})`).join('\n');
const pxNum = (v) => parseFloat(v);
const swiftDims = (sec) => list(sec).map((t) => `    static let ${camel(t.name.replace(/^(space|radius)-/, sec === 'spacing' ? 's' : 'r'))}: CGFloat = ${pxNum(valueFor(t, 'default', 'default'))}`).join('\n');
const swiftDur = list('motion').filter((t) => t.name.startsWith('duration-')).map((t) => `    static let ${camel(t.name.replace('duration-', ''))}: Double = ${pxNum(t.value) / 1000}`).join('\n');
const swiftType = styles.filter((s) => s.family === 'sans' || s.family === 'heading').map((s) => `    static let ${camel(s.name)} = Font.custom("${s.family === 'heading' ? 'Gen Interface JP Display' : 'Gen Interface JP'}", size: ${pxNum(s.fontSize)}).weight(${({ 400: '.regular', 700: '.bold', 800: '.heavy', 500: '.medium', 600: '.semibold' })[s.fontWeight]})`).join('\n');
const swift = `// ${src.name} — generated from tokens/tokens.json by scripts/build.mjs. Do not edit.
// アプリは基本ダーク専用（.preferredColorScheme(.dark)）。ライトの値も持っているので Web と揃えたいときに使える。
import SwiftUI
import UIKit

extension Color {
    init(hex: UInt32) {
        self.init(.sRGB, red: Double((hex >> 16) & 0xFF) / 255, green: Double((hex >> 8) & 0xFF) / 255, blue: Double(hex & 0xFF) / 255)
    }
    init(light: UInt32, dark: UInt32) {
        self.init(UIColor { $0.userInterfaceStyle == .dark ? UIColor(Color(hex: dark)) : UIColor(Color(hex: light)) })
    }
    /// 半透明の色（線・面・ガラス）。(r, g, b, alpha)
    init(light: (Double, Double, Double, Double), dark: (Double, Double, Double, Double)) {
        func ui(_ c: (Double, Double, Double, Double)) -> UIColor { UIColor(red: c.0 / 255, green: c.1 / 255, blue: c.2 / 255, alpha: c.3) }
        self.init(UIColor { $0.userInterfaceStyle == .dark ? ui(dark) : ui(light) })
    }
}

enum Spica {
  enum Colors {
${swiftColors.replace(/^ {4}/gm, '    ')}
  }
  enum Expressive {
${swiftSpark.replace(/^ {4}/gm, '    ')}
  }
  enum Space {
${swiftDims('spacing').replace(/^ {4}/gm, '    ')}
  }
  enum Radius {
${swiftDims('radius').replace(/^ {4}/gm, '    ')}
  }
  enum Duration {
${swiftDur.replace(/^ {4}/gm, '    ')}
      static let springResponse: Double = 0.35
      static let springDamping: Double = 0.62
  }
  enum Typography {
${swiftType.replace(/^ {4}/gm, '    ')}
  }
}
`;
mkdirSync(join(out, 'ios'), { recursive: true });
writeFileSync(join(out, 'ios/SpicaTokens.swift'), swift);

// ---------- components.css ----------
copyFileSync(join(root, 'components/components.css'), join(out, 'components.css'));

console.log('built: dist/tokens.css, tokens.js, tokens.d.ts, tailwind.css, ios/SpicaTokens.swift, figma-variables.json, components.css');
