// 主要な前景/背景の組み合わせが WCAG 基準を満たすか、全テーマで確認する。
import { tokens } from '../dist/tokens.js';

// [前景, 背景, 必要コントラスト, 用途]
const PAIRS = [
  ['ink', 'surface-100', 4.5, '本文'],
  ['ink', 'surface-200', 4.5, '本文（カード上）'],
  ['ink', 'surface-000', 4.5, '本文（沈んだ面）'],
  ['ink-muted', 'surface-100', 4.5, '補足テキスト'],
  ['ink-muted', 'surface-200', 4.5, '補足テキスト（カード上）'],
  ['brand', 'surface-100', 4.5, 'リンク'],
  ['brand', 'surface-200', 4.5, 'リンク（カード上）'],
  ['on-brand', 'brand', 4.5, '主ボタンの文字'],
  ['ink', 'brand-tint', 4.5, '選択行の文字'],
  ['accent', 'surface-100', 4.5, '差し色テキスト'],
  ['danger', 'surface-100', 4.5, 'エラー文'],
  ['danger', 'surface-200', 4.5, 'エラー文（カード上）'],
  ['success', 'surface-100', 4.5, '成功メッセージ'],
  ['line-strong', 'surface-100', 3, '操作要素の枠線'],
  ['line-strong', 'surface-200', 3, '操作要素の枠線（カード上）'],
  ['focus', 'surface-100', 3, 'フォーカスリング'],
];

const lum = (hex) => {
  const h = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
};

let failed = 0;
for (const theme of tokens.themes) {
  for (const [fg, bg, min, label] of PAIRS) {
    const r = ratio(tokens.color[theme][fg], tokens.color[theme][bg]);
    const ok = r >= min;
    if (!ok) failed++;
    console.log(`${ok ? 'ok  ' : 'FAIL'} ${theme.padEnd(5)} ${fg} on ${bg}: ${r.toFixed(2)} (>= ${min}) ${label}`);
  }
}
if (failed) {
  console.error(`\n${failed} pair(s) below the required contrast.`);
  process.exit(1);
}
