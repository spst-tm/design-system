# SPICA

**Playfully Precise. 精緻に、遊び心を。**

spst（Speedstar）のデザインシステム。アプリ・Web サービス・サイト・スライド・ポートフォリオ・サムネイル・SNS 画像まで、spst ブランドの見た目と言葉を 1 つの土台でつくる。
名前はおとめ座の一等星スピカ（和名：真珠星）から。

> 新しいものを、難しくなく。便利なものを、退屈にせず。美しいものを、特別な人だけのものにしない。
> 未来を、誰にとっても身近なものに。

## 原則

| | 原則 | 実装の例 |
| --- | --- | --- |
| 01 | Be Precise. | 4px 格子、1.5 倍の文字スケール、12 段パレットの段ごとの役割 |
| 02 | Make It Intuitive. | 塗りボタンの bevel、操作要素の枠は 3:1 以上 |
| 03 | Think One Step Ahead. | 取り消せる操作は確認せず「元に戻す」、処理中は aria-busy |
| 04 | Design for Everyone. | CI でコントラスト検査、押せる範囲 44px、動きを減らす設定 |
| 05 | Add a Little Magic. | 喜びの瞬間だけ ease-spring と Spica Glow |
| 06 | Never Stand Still. | text-autospace などの新しい CSS、ADR で決定を記録 |

全文は [docs/brand.md](docs/brand.md)、原則と実装の対応は [docs/principles-to-spec.md](docs/principles-to-spec.md)。

## ドキュメントサイト

**https://spst-tm.github.io/design-system/** （main に入ると GitHub Actions が公開）

- `site/` に Astro で作っています。中身は `docs/`・`tokens/tokens.json`・`components/docs/` から自動で作るので、サイト側で文章を書き直しません。
- AI 向けに `/llms.txt`・`/llms-full.txt`・`/tokens.json` を出しています。
- 写真は `site/public/photos/` に jpg / png / webp を置くと、トップのコラージュと写真の帯に名前順で入ります（自分で撮ったもの・権利のあるものだけ）。いまは Unsplash の写真（Unsplash License）を入れていて、出典は `site/public/photos/CREDITS.txt`。
- 手元で見る：`npm run build && npm run site:dev`

## ドキュメント

| 領域 | ファイル |
| --- | --- |
| ブランドの基礎思想 | [docs/brand.md](docs/brand.md) |
| 原則 → 仕様 | [docs/principles-to-spec.md](docs/principles-to-spec.md) |
| Color | [docs/foundations/color.md](docs/foundations/color.md) |
| Typography | [docs/foundations/typography.md](docs/foundations/typography.md) |
| Space & Layout | [docs/foundations/space-layout.md](docs/foundations/space-layout.md) |
| Shape & Elevation | [docs/foundations/shape-elevation.md](docs/foundations/shape-elevation.md) |
| Motion | [docs/foundations/motion.md](docs/foundations/motion.md) |
| Interaction | [docs/foundations/interaction.md](docs/foundations/interaction.md) |
| Iconography | [docs/foundations/iconography.md](docs/foundations/iconography.md) |
| UX Writing | [docs/foundations/writing.md](docs/foundations/writing.md) |
| Graphics（スライド・サムネ・SNS） | [docs/foundations/graphics.md](docs/foundations/graphics.md) |
| AI と使う（CLAUDE.md に貼るブロック） | [docs/ai-guide.md](docs/ai-guide.md) |
| 決定の記録 | [docs/decisions/](docs/decisions/) |

## トークン

`tokens/tokens.json` が唯一の正。`npm run build` で `dist/` に書き出す。

| 種類 | 中身 |
| --- | --- |
| palette | クールグレー・spica 各 12 段、red・green・amber の 3 と 9（ライト／ダーク） |
| color | 意味トークン 24 個（パレットへの参照）と Spica Glow 3 色 |
| type | Gen Interface JP（見出しは Display）+ Geist Mono、10 スタイル（16 → 24 → 36 → 56）。グラフィック用に英和の書体 2 組（display・editorial） |
| expressive | パキッとした表現色 9 色（文字色つき） |
| gradient | glow・aurora・sunset・pop |
| spacing | 4px 格子 10 段 |
| radius | 6 段（入れ子のルールつき） |
| size | 操作要素の高さ・押せる範囲・アイコン（標準／compact） |
| shadow | 高さ 3 段＋ bevel |
| motion | 時間 5 段＋イージング 4 種 |
| z | 重なり順 8 段 |

```
tokens/tokens.json        正
scripts/build.mjs         → dist/tokens.css, tokens.js, tokens.d.ts, tailwind.css, ios/SpicaTokens.swift, figma-variables.json
scripts/check-contrast.mjs  WCAG コントラストを全テーマで検査（CI）
components/components.css  .sp- の CSS コンポーネント → dist/components.css
components/index.html      見本ページ
docs/                      ブランド・設計方針・決定の記録
```

## 使い方

```bash
npm i github:spst-tm/design-system
```

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/gen-interface-jp@0.8.1/cdn/400.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/gen-interface-jp@0.8.1/cdn/700.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/gen-interface-jp@0.8.1/cdn/800.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/gen-interface-jp@0.8.1/cdn/display-800.css">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;500&family=M+PLUS+1+Code:wght@400;700&display=swap">
<link rel="stylesheet" href="node_modules/@spst-tm/spica/dist/tokens.css">
<link rel="stylesheet" href="node_modules/@spst-tm/spica/dist/components.css">

<body class="sp-root">
  <button class="sp-button">保存</button>
</body>
```

テーマは `<html data-theme="dark">`（未指定なら OS に従う）、密度は `data-density="compact"`。アプリ（Web・iOS）はダーク専用、サイトとグラフィックはライト基調。

Tailwind CSS v4 では `@import "@spst-tm/spica/tailwind.css";` を足すと `bg-primary` `text-fg-muted` `rounded-md` などが使える。iOS は `dist/ios/SpicaTokens.swift`（SwiftUI）を使う。

```js
import { tokens, cssVar } from '@spst-tm/spica';
tokens.color.dark.primary; // '#6f9bff'
cssVar('primary');         // 'var(--primary)'
```

## コンポーネント

| 部品 | クラス |
| --- | --- |
| Button | `.sp-button`（`--secondary` `--inverse` `--ghost` `--danger` / `--sm` `--lg` `--icon` / `aria-busy`） |
| Field | `.sp-field` `.sp-input`（`aria-invalid`）、`.sp-field__optional` |
| Checkbox / Switch | `.sp-check` `.sp-switch` |
| Card | `.sp-card`（`--flat` `--interactive`）、`.sp-card__meta` |
| Badge | `.sp-badge`（`--primary` `--success` `--warning` `--danger` `--glow`） |
| Alert | `.sp-alert`（`--success` `--warning` `--danger`）、`.sp-alert__action` |
| Toast | `.sp-toast`、`.sp-toast__action`（元に戻す） |
| Tabs | `.sp-tabs` `.sp-tab[aria-selected]` |
| Glow prompt | `.sp-glow-prompt`（AI への入力） |
| Avatar / Tag / Chip | `.sp-avatar`（`--sm` `--lg` `--xl`、`.sp-avatar-group`）、`.sp-tag--{表現色}`、`.sp-chip[aria-pressed]` |
| Select / Search / Radio / Segmented | `.sp-select` `.sp-search` `.sp-radio` `.sp-segmented` |
| Progress / Spinner / Skeleton | `.sp-progress`（`--glow`）、`.sp-spinner`、`.sp-skeleton` |
| Tooltip / Menu / Dialog | `.sp-tooltip`、`.sp-menu`、`.sp-scrim` `.sp-dialog` |
| List / Table / Stat / Empty | `.sp-list`（`--divided`）、`.sp-table`、`.sp-stat`、`.sp-empty` |
| Price / Item / Balance | `.sp-price-tag` `.sp-change` `.sp-sparkline`、`.sp-item`（作品・商品）、`.sp-balance` `.sp-actions-row` |
| サイト | `.sp-site-header` `.sp-hero` `.sp-feature-grid` `.sp-price` `.sp-site-footer` |
| アプリ | `.sp-app` `.sp-sidebar` `.sp-topbar` `.sp-page`、iOS は `.sp-tabbar` `.sp-ios-nav` `.sp-ios-group` |
| Glass | `.sp-glass`（`--strong`）、`.sp-card--glass`、`.sp-toast--glass`、`.sp-ambient`、`.sp-orb` |
| その他 | `.sp-icon` `.sp-kbd` `.sp-num` `.sp-spark` `.sp-link` `.sp-breadcrumb` `.sp-divider` |

サンプル画面は [samples/](samples/index.html)：部品の一覧、サイトのトップ（ライト）、Web アプリのホームと設定（ダーク）、iOS アプリ 4 画面（ダーク）。

## ロードマップ

- [x] v0.3 SPICA の基礎思想、2 層のトークン、モーション・密度・手触り、設計方針ドキュメント
- [ ] ロゴ・シンボル（スピカの星）
- [ ] グラフィックのテンプレート（スライド・note サムネ・SNS）
- [ ] Figma ライブラリの SPICA 化
- [x] Tailwind プリセット・iOS（SwiftUI）トークン
- [ ] React／SwiftUI コンポーネント
- [ ] SPICA を紹介するサイト

## ライセンス

コードとトークンは [MIT](LICENSE)。書体はそれぞれの SIL Open Font License 1.1（[typography.md](docs/foundations/typography.md#ライセンス)）。
