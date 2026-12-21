# SPICA design system — このリポジトリでの作業ルール

- 正は `tokens/tokens.json`。`dist/` は `npm run build` の生成物なので手で編集しない。変更したら `npm run check`（ビルド＋コントラスト検査）を通し、`dist/` もコミットする。
- トークンや部品を足すときは `docs/principles-to-spec.md` のどの原則に当たるかを PR に書く。大きな判断は `docs/decisions/` に ADR を足す。
- 部品のクラスは `.sp-` で始め、値はすべてトークン経由にする。ホバー・押下・フォーカス・処理中・無効・エラーの状態をそろえる。
- 文書は日本語。文言のルールは `docs/foundations/writing.md`。

- サイト（`site/`）は Astro。中身は docs/・tokens.json・`components/docs/<名前>/`（README.md と preview.html）から作るので、サイト側に文章を書かない。部品を足したら `components/docs/` にも足し、`site/src/lib/content.ts` の並びに加える。
