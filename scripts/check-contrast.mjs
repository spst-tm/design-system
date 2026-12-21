// 主要な前景/背景の組み合わせが WCAG 基準を満たすか、全テーマで確認する。
import { tokens } from '../dist/tokens.js';

// [前景, 背景, 必要コントラスト, 用途]
const PAIRS = [
  ['fg', 'bg-100', 4.5, '本文'],
  ['fg', 'bg-200', 4.5, '本文（サブ面）'],
  ['fg', 'surface', 4.5, '本文（カード上）'],
  ['fg', 'fill-strong', 4.5, '選択中の文字'],
  ['fg-muted', 'bg-100', 4.5, '補足テキスト'],
  ['fg-muted', 'bg-200', 4.5, '補足テキスト（サブ面）'],
  ['fg-muted', 'surface', 4.5, '補足テキスト（カード上）'],
  ['fg-muted', 'fill-subtle', 4.5, '補足テキスト（ニュートラル地）'],
  ['primary', 'bg-100', 4.5, 'リンク'],
  ['primary', 'surface', 4.5, 'リンク（カード上）'],
  ['on-primary', 'primary', 4.5, '主ボタンの文字'],
  ['on-primary', 'primary-hover', 4.5, '主ボタンの文字（ホバー）'],
  ['on-danger', 'danger', 4.5, '削除ボタンの文字'],
  ['fg-muted', 'fill-strong', 4.5, '補足テキスト（選択中の地）'],
  ['fg', 'primary-wash', 4.5, '情報バナーの文字'],
  ['primary', 'primary-wash', 4.5, '情報バナーのリンク'],
  ['on-inverse', 'inverse', 4.5, '反転ボタン・トースト'],
  ['danger', 'bg-100', 4.5, 'エラー文'],
  ['danger', 'danger-wash', 4.5, 'エラーバナー'],
  ['success', 'bg-100', 4.5, '成功メッセージ'],
  ['success', 'success-wash', 4.5, '成功バナー'],
  ['warning', 'bg-100', 4.5, '注意メッセージ'],
  ['warning', 'warning-wash', 4.5, '注意バナー'],
  ['line-strong', 'bg-100', 3, '操作要素の枠線'],
  ['line-strong', 'surface', 3, '操作要素の枠線（カード上）'],
  ['focus', 'bg-100', 3, 'フォーカスリング'],
  ['focus', 'surface', 3, 'フォーカスリング（カード上）'],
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
