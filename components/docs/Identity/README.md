# Avatar / Tag / Chip
- **Avatar**：人や作り手。`--sm` 24・既定 32・`--lg` 48・`--xl` 72。重ねるときは `.sp-avatar-group`。
- **Tag**：分類の色分け。表現色（`--red` 〜 `--pink`）を使ってよい唯一の UI 部品。文字色は自動で `on-spark-*`。
- **Chip**：絞り込み・期間の切り替え。選択中は `inverse` で反転（`aria-pressed="true"`）。押すと 0.96 に縮む。
