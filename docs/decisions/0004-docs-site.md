# 0004. 説明サイトを Astro で作り、GitHub Pages に出す

## 背景

SPICA の思想・値・部品を、人にも AI にも一か所で見せたい。参考は Coinbase Design System のドキュメント（左のナビ・本文・右の目次、AI 向けの入口）と、shopify.design の大きな文字と色の塊のグラフィック。

## 決定

- サイトは `site/` に Astro で作り、GitHub Pages（`https://spst-tm.github.io/design-system/`）に出す。main に入ると Actions が公開する。
- 中身はリポジトリから読む。`docs/` の Markdown はそのまま 1 ページずつ、トークンのページは `tokens/tokens.json` から、部品のページは `components/docs/<名前>/`（README.md と preview.html）から作る。サイトの側で同じ文章を書き直さない。
- 見本は `dist/tokens.css` と `dist/components.css` をそのまま読み込んで描く。値が変われば見本も変わる。
- AI 向けに `/llms.txt`（目次）、`/llms-full.txt`（全文）、`/tokens.json` を出す。
- 検索は Pagefind（ビルド時に索引を作る。サーバー不要）。
- トップだけはグラフィックの面として、表現色（`--spark-*`）とグラフィック用の書体を思いきり使う。ドキュメントのページは UI のルールどおり静かにする。

## 結果

- 文章や値を直すと、サイトも次の公開で自動で変わる。
- Pages の設定で「Source: GitHub Actions」にしておく必要がある。
