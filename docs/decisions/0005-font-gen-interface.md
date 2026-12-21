# 0005. UI の書体を Gen Interface JP にする

- 状態：決定（2026-12-21）

## 背景

これまでの UI 書体は 400 / 700 / 800 の 3 ウェイトしかなく、欧文と和文の調子にも差があった。画面のための書体として、和欧の大きさ・太さ・字間を最初からそろえた混植書体を使いたい。

## 決定

- UI と文章の書体を **Gen Interface JP**（欧文 Inter＋和文 Noto Sans JP、SIL OFL 1.1）にする。`--font-sans`。
- 大きな見出し（`display`・`headline`）だけ **Gen Interface JP Display** にする。`--font-heading` を新しく足した。
- 8 ウェイトあるが、使うのは 400 / 700 / 800 のまま。段を増やさない（Be Precise）。
- Web は jsDelivr の CSS（Google Fonts と同じサブセット分割）を読む。ドキュメントサイトは npm のパッケージから自前で配る。iOS は GitHub のリリースの TTF を同梱する。
- グラフィック用の 2 組（display・editorial）と等幅（Geist Mono・M PLUS 1 Code）は変えない。

## 結果

- 和欧が混ざる UI でも、文字の大きさと太さがそろう。
- 予約フォント名（Source）を含むので、書体を改変して配るときは名前を変える。そのまま使う分には関係ない。
