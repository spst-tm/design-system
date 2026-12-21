# Typography

## 書体

| 役割 | 書体 | 理由 |
| --- | --- | --- |
| 和文・欧文 | [Gen Interface JP](https://gen.typesetting.jp/) | 画面のために作られた混植書体。欧文は UI 向けに明快な Inter、和文は Noto Sans JP を合わせ、大きさ・太さ・字間を和欧でそろえてある。細部まで整っていて（Precise）、だれにでも読みやすい（Design for Everyone）。SIL OFL |
| 大きな見出し | Gen Interface JP Display | 同じ書体の見出し用。大きいサイズで字間が締まり、`display` と `headline` だけに使う（`--font-heading`） |
| 等幅 | Geist Mono | コード・計器ラベル・ASCII 表現 |

8 ウェイト（100〜800）あるが、使うのは 400 / 700 / 800 の 3 つだけ。段が増えると階層がぼやけるので、500・600・300 以下は使わない。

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
- **iOS では Dynamic Type に追従させる。** `Font.custom("Gen Interface JP", size:, relativeTo:)` で、文字サイズの設定を大きくした人にも読めるようにする。
- **`meta` は SPICA の署名。** 章番号（`01 — Button`）、型番（`No.01`）、単位に使う。日本語には使わない。

## グラフィック用の書体

UI と文章は Gen Interface JP だけ。グラフィックでは表情を出すために、下の 2 組だけを足す。どちらも欧文と和文の組で、`font-family` は欧文を先に書く。

| トークン | 欧文 | 和文 | モード | 使い方 |
| --- | --- | --- | --- | --- |
| `--font-display` | Unbounded（400 / 800） | Dela Gothic One | Street・Game / Anime | 幅広の極太。主題を大きく、傾けてもよい。HUD 風の数字（「LV.03」）にも |
| `--font-editorial` | Instrument Serif（イタリックあり） | しっぽり明朝 | Gradient | エッセイ・キービジュアル。細く大きく |

ASCII モードは UI と同じ等幅（Geist Mono、和文を混ぜて罫線を揃えるときは M PLUS 1 Code だけ）で組む。

ルール：

- **1 枚に使う書体は Gen Interface JP ＋ 1 組まで。** 表情の書体は主題に、説明や署名は Gen Interface JP に。
- **display と editorial を 1 枚に混ぜない。** 熱（display）と静けさ（editorial）は別の絵にする。
- **グラフィック用の書体を UI に入れない。** 例外はアプリの中のイラスト・達成演出の画像だけ。
- 読み込みは `tokens.json` の `type.graphicFonts` の URL を使う（使うページだけで読む）。

## ライセンス

すべて SIL Open Font License 1.1。商用利用・Web への埋め込み・アプリへの同梱・画像への使用ができる。書体ファイルそのものを単体で売ることと、改変した書体を元の名前で配ることはできない。アプリに同梱するときはライセンス文を一緒に入れる。

| 書体 | 権利者 | 入手先 |
| --- | --- | --- |
| Gen Interface JP / Display | Gen Interface JP Project Authors（Inter・Noto Sans JP をもとに制作） | [サイト](https://gen.typesetting.jp/)・[GitHub](https://github.com/yamatoiizuka/gen-interface-jp)・npm `gen-interface-jp`（OFL 1.1。Web は jsDelivr の CSS、iOS は GitHub の TTF） |
| Geist Mono | Vercel | Google Fonts |
| M PLUS 1 Code | M+ FONTS Project | Google Fonts |
| Unbounded / Dela Gothic One / Instrument Serif / しっぽり明朝 | 各作者 | Google Fonts |
