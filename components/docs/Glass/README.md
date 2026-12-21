# Glass & Ambient
AI らしい軽さと奥行きは、半透明の面（ガラス）と、その後ろの光で出す。

- `glass`（浮く層）と `glass-strong`（文字の多い層）。`--glass-blur` の backdrop-filter と `shadow-glass`（上辺の光＋輪郭線＋影）を組み合わせる。
- 使うのはヘッダー、タブバー、メニュー、トースト、ダイアログなど「内容の上に浮く層」だけ。ガラスを重ねない。
- 後ろに `.sp-ambient`（環境光）や `.sp-orb`（光の玉）を置いたときに一番効く。
- グレーはクールグレー。線と面（`line` `fill-subtle` `fill-strong`）は半透明なので、どの面の上でも同じ強さに見える。
- backdrop-filter が使えない環境と「透明を減らす」設定では、自動で不透明な面に戻る。
