# AI と一緒に SPICA を使う

Claude Code などで spst のアプリ・サイト・グラフィックを作るとき、使う側のリポジトリの `CLAUDE.md`（または `AGENTS.md`）に下のブロックを貼る。

````markdown
## Design system: SPICA

このプロジェクトの見た目と文言は SPICA（https://github.com/spst-tm/design-system）に従う。
コンセプトは「Playfully Precise.／精緻に、遊び心を。」通常は静かで合理的、達成の瞬間だけ表情を出す。

### 必ず守ること
- 色・余白・角丸・影・時間・重なり順は CSS 変数（`var(--primary)` など）だけを使う。hex や px を直書きしない（1px の線は例外）。
- 色は意味トークン（`bg-100` `surface` `fg` `fg-muted` `line` `line-strong` `primary` `danger` `success` `warning` と各 `-wash`）を使う。`gray-*` `spica-*` などのパレットを UI で直接使わない。
- `primary` の塗りボタンは 1 画面に 1 つ。ほかは `.sp-button--secondary` か `--ghost`。
- 部品は `.sp-` のクラス（components.css）を先に探し、なければ同じトークンで作る。
- 文字は `.text-display` `headline` `title` `heading` `body` `body-sm` `label` `caption` `code` `meta` のどれか。12px 未満は使わない。見出しは palt、数字は `.sp-num`。
- 操作要素はホバー・押下・フォーカス（2px リング）・処理中（aria-busy）・無効・エラーの状態を全部持たせる。押せる範囲は 44px 以上。
- 動きは `--duration-*` と `--ease-*`。`--ease-spring` は完了・達成の瞬間だけ。`prefers-reduced-motion` を尊重する。
- Spica Glow（`--gradient-glow`）は AI 関連と達成の瞬間だけ。紫のグラデーションは使わない。
- 文言は です・ます。ボタンは結果を言う（「OK」ではなく「削除」）。エラーは「何が起きたか＋どうすればよいか＋入力は残っているか」。取り消せる操作は確認せず、トーストで「元に戻す」を出す。
- アイコンは Lucide、線 1.5px、`currentColor`。アイコンだけのボタンには aria-label。

### 読み込み
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500&family=Noto+Sans+JP:wght@400;500;700&display=swap">
<link rel="stylesheet" href="node_modules/@spst-tm/spica/dist/tokens.css">
<link rel="stylesheet" href="node_modules/@spst-tm/spica/dist/components.css">
<body class="sp-root">
```

### 迷ったとき
docs/principles-to-spec.md（原則と実装の対応表）と docs/foundations/*.md を読む。グラフィック（スライド・サムネ・SNS）は docs/foundations/graphics.md のフォーマットと型に従う。
````

## AI に頼むときのコツ

- 「SPICA の Statement 型で、note サムネ（1280 × 670）を」のように、**型とフォーマットの名前**で頼むとぶれない。
- 仕上がったら「principles-to-spec.md の表に照らしてセルフレビューして」と頼む。
