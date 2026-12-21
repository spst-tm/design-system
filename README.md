# design-system（Sumi）

自分がつくるアプリやサービスの共通の土台となるデザインシステム。コードネーム **Sumi**。

**墨（モノクロ）を基調に、シグナルブルーで行動を示し、AI だけがグラデーションをまとう。**
Vercel Geist の白黒の潔さ、Coinbase の信頼感のある青、Shopify Polaris の輪郭のはっきりした部品、Google の AI 表現（グラデーションと流れ）を参考に、自分のプロダクト用に組み直しています。

> v0.2：トークン（色・文字・余白・角丸・影）と、CSS だけで使える基本コンポーネント（`components/`）。見本は `components/index.html` をブラウザで開いて確認できます。

## 原則

1. **白と黒で組む。** 画面のほとんどは `bg-*` `surface` `fg`。色は意味があるときだけ。
2. **青は「押せる・選ばれている」の合図。** `primary` は主アクション・リンク・選択に限る。主役のボタンは 1 画面に 1 つ。
3. **AI は見た目で区別する。** AI が生成・提案したものだけに `--gradient-ai`（`ai-1`→`ai-2`→`ai-3`）を使う。他の装飾には使わない。
4. **輪郭は 1px のリングで。** カードは `line` の枠か `shadow-1`（リング＋薄い影）。強い影は重なる要素（`shadow-2/3`）だけ。
5. **読みやすさは妥協しない。** 日本語本文は 16px・行間 1.75（`.text-body`）。テキストは全テーマで 4.5:1 以上、操作要素の枠は 3:1 以上を CI で検査。
6. **4px グリッド。** 余白は `space-*`、角丸は `radius-*` から選ぶ。

## 文章のトーン

- です・ます調、短く具体的に。ボタンは動詞で終える（「保存」「招待を送る」）。「OK」「はい」は使わない。
- エラーは原因と次の行動を書く：「通信できませんでした。接続を確認して、もう一度お試しください。」
- AI の出力には「AI が作成」と明示し、編集・取り消しの手段を必ず添える。

## トークン

| 種類 | トークン |
| --- | --- |
| 面 | `bg-100`（地） `bg-200`（サブ面） `surface`（カード） `fill-subtle` `fill-strong`（ニュートラルな部品の地） |
| 文字 | `fg` `fg-muted` |
| 線 | `line`（装飾） `line-strong`（操作要素の枠） |
| 主色 | `primary` `primary-hover` `on-primary` `primary-wash` |
| 反転 | `inverse` `on-inverse`（モノクロの強いボタン・トースト） |
| 状態 | `danger` `success` `warning` とそれぞれの `-wash` |
| フォーカス | `focus`（= `primary`） |
| AI | `ai-1` `ai-2` `ai-3`、`--gradient-ai` |
| 文字 | `.text-display` 56 / `.text-headline` 36 / `.text-title` 24 / `.text-heading` 18 / `.text-body` 16 / `.text-body-sm` 14 / `.text-label` 14 / `.text-caption` 12 / `.text-code` 13 |
| 余白 | `space-1` 4 / `2` 8 / `3` 12 / `4` 16 / `5` 20 / `6` 24 / `8` 32 / `12` 48 / `16` 64 |
| 角丸 | `radius-sm` 6 / `radius-md` 10 / `radius-lg` 14 / `radius-xl` 20 / `radius-full` |
| 影 | `shadow-1`（カード） `shadow-2`（ポップオーバー） `shadow-3`（モーダル） |

各トークンの用途は `tokens/tokens.json` の `usage` に書いてあります。

## 構成

```
tokens/tokens.json         ← 唯一の正（ここだけを編集する）
scripts/build.mjs          ← dist/ を生成
scripts/check-contrast.mjs ← 全テーマでコントラストを検査
dist/tokens.css            ← CSS 変数 + テキストスタイルのクラス
dist/tokens.js / .d.ts     ← JS/TS から値を参照
dist/figma-variables.json  ← Figma Variables 同期用
components/components.css  ← コンポーネント（.sm- で始まるクラス）→ dist/components.css
components/index.html      ← コンポーネントの見本ページ
```

値を変えるときは `tokens/tokens.json` を編集して `npm run check` を実行し、`dist/` ごとコミットします。CI でも同じ検査が走り、`dist/` の更新漏れやコントラスト不足があると失敗します。

## アプリでの使い方

```bash
npm i github:spst-tm/design-system
```

```css
@import "@spst-tm/design-system/tokens.css";

.card {
  background: var(--surface);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-1);
  padding: var(--space-5);
}
.ai-glow { border-image: var(--gradient-ai) 1; }
```

コンポーネントは `components.css` を追加で読み込み、クラスを付けるだけで使えます。

```css
@import "@spst-tm/design-system/components.css";
```

```html
<body class="sm-root">
  <button class="sm-button">保存する</button>
  <button class="sm-button sm-button--secondary">キャンセル</button>
  <span class="sm-badge sm-badge--ai">AI が作成</span>
</body>
```

| コンポーネント | クラス |
| --- | --- |
| Button | `.sm-button` + `--secondary` `--inverse` `--ghost` `--danger` / `--sm` `--lg` `--icon` |
| Field | `.sm-field` `.sm-field__label` `.sm-field__help` `.sm-field__error` / `.sm-input`（`aria-invalid="true"` でエラー） |
| Checkbox / Switch | `.sm-checkbox` + `.sm-checkbox__box`、`.sm-switch` + `.sm-switch__track` |
| Card | `.sm-card` + `--flat` `--interactive`、`.sm-card__title` `.sm-card__body` |
| Badge | `.sm-badge` + `--primary` `--success` `--warning` `--danger` `--ai` |
| Alert | `.sm-alert` + `--success` `--warning` `--danger` |
| Tabs | `.sm-tabs` + `.sm-tab[aria-selected]` |
| AI prompt | `.sm-ai-prompt` `.sm-ai-prompt__input` `.sm-ai-prompt__send` |

```ts
import { tokens, cssVar } from '@spst-tm/design-system';
tokens.color.light.primary; // '#1f5cff'
cssVar('primary');          // 'var(--primary)'
```

フォントは Geist と Noto Sans JP（どちらも Google Fonts）。

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=Geist+Mono&family=Noto+Sans+JP:wght@400;500;600&display=swap">
```

テーマは OS 設定に自動で追従し、`<html data-theme="light">` / `data-theme="dark"` で固定できます。

## Figma

[Sumi Design System](https://www.figma.com/design/Yz3kWTWMCW5PTWV9I4yvX5) に同じ値の Variables・Text styles・Effect styles があります。Figma の現プランでは 1 コレクション 1 モードのため、ダークは `Color (Dark)` コレクションに分けています。

## ロードマップ

- [x] 基本コンポーネント（CSS）：Button / Field / Checkbox / Switch / Card / Badge / Alert / Tabs / AI prompt
- [ ] 追加コンポーネント：Select / Dialog / Toast / Tooltip / Table
- [ ] React ラッパー
- [ ] Figma への同期スクリプト
- [ ] ドキュメントサイト
