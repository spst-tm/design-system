# Card
- `shadow-1`（1px のリング＋薄い影）。`--flat` は線だけ、`--interactive` はホバーで `shadow-2` に上がる。
- `.sp-card__meta` は計器ラベル（Geist Mono・大文字）。番号・分類を置き、精密さとシリーズ感を出す。
- 入れ子の角丸は「内側 = 外側 − 余白」（`.sp-card__media`）。
- 数字は `.sp-num` で桁を揃える。
