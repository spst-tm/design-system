# design-system（Sumi）

自分がつくるアプリやサービスの共通の土台となるデザインシステム。コードネーム **Sumi**、コンセプトは「墨と藍と和紙」。静かで読みやすく、長く使っても疲れない道具感を目指します。

> v0.1 はトークン（色・文字・余白・角丸・影）のみ。コンポーネントはこれから。

## 構成

```
tokens/tokens.json        ← 唯一の正（ここだけを編集する）
scripts/build.mjs         ← dist/ を生成
scripts/check-contrast.mjs← 全テーマでコントラストを検査
dist/tokens.css           ← CSS 変数 + テキストスタイルのクラス
dist/tokens.js / .d.ts    ← JS/TS から値を参照
dist/figma-variables.json ← Figma Variables 同期用
```

値を変えるときは `tokens/tokens.json` を編集して `npm run check` を実行し、`dist/` ごとコミットします。CI でも同じ検査が走り、`dist/` の更新漏れやコントラスト不足があると失敗します。

## アプリでの使い方

```bash
npm i github:spst-tm/design-system
```

```css
@import "@spst-tm/design-system/tokens.css";

.card {
  background: var(--surface-200);
  border: 1px solid var(--line);
  border-radius: var(--radius-md);
  padding: var(--space-4);
}
```

```ts
import { tokens, cssVar } from '@spst-tm/design-system';
tokens.color.light.brand; // '#24507a'
cssVar('brand');          // 'var(--brand)'
```

フォントは Google Fonts から読み込みます。

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Noto+Sans+JP:wght@400;500;600;700&family=JetBrains+Mono:wght@400&display=swap">
```

テーマは OS 設定に自動で追従し、`<html data-theme="light">` / `data-theme="dark"` で固定できます。

## 原則

1. **静けさ優先。** 画面のほとんどは `surface-*` と `ink`。色は意味があるときだけ。
2. **主役は 1 つ。** `brand`（藍）を地にした主ボタンは 1 画面に 1 つまで。
3. **読みやすさは妥協しない。** 日本語本文は 16px・行間 1.75（`.text-body`）。テキストは全テーマで 4.5:1 以上。
4. **線で区切り、影は控えめ。** 区切りは `line`。影は重なる要素だけ。
5. **4px グリッド。** 余白は `space-*`、角丸は `radius-*` から選ぶ。

## トークン

| 種類 | トークン |
| --- | --- |
| 面 | `surface-100`（地） `surface-200`（カード） `surface-000`（沈んだ面） |
| 文字 | `ink` `ink-muted` |
| 線 | `line`（装飾） `line-strong`（操作要素の枠、3:1 以上） |
| ブランド | `brand`（藍） `on-brand` `brand-tint` |
| 差し色 | `accent`（朱。状態表現には使わない） |
| 状態 | `danger` `success`（色だけで伝えず、文言かアイコンを添える） |
| フォーカス | `focus` |
| 文字 | `.text-display` 40 / `.text-title` 28 / `.text-heading` 20 / `.text-body` 16 / `.text-body-sm` 14 / `.text-caption` 12 / `.text-code` 14 |
| 余白 | `space-1` 4 / `space-2` 8 / `space-3` 12 / `space-4` 16 / `space-6` 24 / `space-8` 32 / `space-12` 48 |
| 角丸 | `radius-sm` 4 / `radius-md` 8 / `radius-lg` 16 / `radius-full` |
| 影 | `shadow-1`（カード） `shadow-2`（モーダル） |

各トークンの用途は `tokens/tokens.json` の `usage` に書いてあります。

## ロードマップ

- [ ] Figma ライブラリ（Variables / Text styles）との同期
- [ ] 基本コンポーネント：Button / Input / Select / Checkbox / Card / Dialog / Toast / Tabs
- [ ] ドキュメントサイト
