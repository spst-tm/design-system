# Typography

## 書体

| 役割 | 書体 | 理由 |
| --- | --- | --- |
| 和文・欧文 | [LINE Seed JP](https://fonts.google.com/specimen/LINE+Seed+JP) | 幾何学的で骨格が明快なのに、角が丸く親しみがある。Precise と Playful を 1 書体で両立できる。欧文（LINE Seed Sans）も同梱で、和欧の調子が揃う。SIL OFL |
| 等幅 | Geist Mono | コード・計器ラベル・ASCII 表現 |

ウェイトは 400 / 700 / 800 の 3 つだけ使う（100 は使わない）。500 と 600 は存在しないので書かない。

## スケール

本文 16px を基準に 1.5 倍（完全五度）で上がる。16 → 24 → 36 → 56。行送りはすべて 4 の倍数。

| スタイル | サイズ / 行送り | ウェイト | 字間 | 用途 |
| --- | --- | --- | --- | --- |
| display | 56 / 64 | 800 | −0.02em | ヒーロー・グラフィックの主題 |
| headline | 36 / 44 | 800 | −0.015em | ページ・スライドの見出し |
| title | 24 / 32 | 700 | −0.01em | 画面タイトル |
| heading | 18 / 28 | 700 | 0 | セクション・カードの見出し |
| body | 16 / 28 | 400 | 0 | 本文 |
| body-sm | 14 / 24 | 400 | 0 | UI の説明・表 |
| label | 14 / 20 | 700 | 0 | ボタン・ラベル |
| caption | 12 / 20 | 400 | 0 | メタ情報（最小サイズ） |
| code | 13 / 20 | 400 | 0 | コード |
| meta | 12 / 16 | 500 | 0.08em・大文字 | 計器ラベル |

## ルール

- **見出しは `palt` で詰める。** 本文は詰めない（読みやすさ優先）。
- **和欧間のスペースは打たない。** `text-autospace` に任せる。
- **数字は `tabular-nums`。** 表・金額・時間・カウンター。
- **改行は `text-wrap: balance`（見出し）と `pretty`（本文）。** 1 文字だけの最終行を作らない。
- **800 は大きな見出しだけ。** UI の中は 400 と 700 の 2 段で階層を作る。
- **iOS では Dynamic Type に追従させる。** `Font.custom("LINE Seed JP", size:, relativeTo:)` で、文字サイズの設定を大きくした人にも読めるようにする。
- **`meta` は SPICA の署名。** 章番号（`01 — Button`）、型番（`No.01`）、単位に使う。日本語には使わない。

## グラフィック用の書体

UI と文章は LINE Seed JP だけ。グラフィック（[graphics.md](graphics.md) の表現モード）では、表情を出すために下の書体を足す。どれも欧文と和文の組で、`font-family` は欧文を先に書く。

| トークン | 欧文 | 和文 | モード | 使い方 |
| --- | --- | --- | --- | --- |
| `--font-street` | Unbounded（800） | Dela Gothic One | Street | 幅広の極太。主題を大きく、傾けてもよい |
| `--font-pixel` | Silkscreen | DotGothic16 | Game | HUD・効果音・「LV.03」。8px の格子に合わせ、拡大は整数倍 |
| `--font-pop` | Mochiy Pop One | Mochiy Pop One | Game / Character | キャラクターのせりふ、ふきだし |
| `--font-outline` | Rampart One | Rampart One | Game / Anime | アニメのタイトルのような袋文字。72px 以上だけ |
| `--font-mono` | Geist Mono | M PLUS 1 Code | ASCII | 端末・罫線・ASCII アート。和文を混ぜて罫線を揃えるときは M PLUS 1 Code だけで組む（全角がちょうど半角 2 文字分になる） |
| `--font-editorial` | Instrument Serif | しっぽり明朝 | Gradient | エッセイ・キービジュアル。細く大きく、イタリックも可 |

ルール：

- **1 枚に使う書体は LINE Seed JP ＋ 1 書体まで。** 表情の書体は主題に、説明や署名は LINE Seed JP に。
- **グラフィック用の書体を UI に入れない。** 例外はアプリの中のイラスト・達成演出の画像だけ。
- 読み込みは `tokens.json` の `type.graphicFonts` の URL を使う（UI の読み込みとは分けて、使うページだけで読む）。

## ライセンス

すべて SIL Open Font License 1.1。商用利用・Web への埋め込み・アプリへの同梱・画像への使用ができる。書体ファイルそのものを単体で売ることと、改変した書体を元の名前で配ることはできない。アプリに同梱するときはライセンス文を一緒に入れる。

| 書体 | 権利者 | 入手先 |
| --- | --- | --- |
| LINE Seed JP | LY Corporation | [Google Fonts](https://fonts.google.com/specimen/LINE+Seed+JP)・[GitHub](https://github.com/line/seed)（OFL 1.1、予約フォント名なし） |
| Geist Mono | Vercel | Google Fonts |
| M PLUS 1 Code | M+ FONTS Project | Google Fonts |
| Unbounded / Dela Gothic One / Silkscreen / DotGothic16 / Mochiy Pop One / Rampart One / Instrument Serif / しっぽり明朝 | 各作者 | Google Fonts |
