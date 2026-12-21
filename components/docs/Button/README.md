# Button
操作を実行する基本部品。`.sp-button` に種類とサイズのクラスを足す。

- 既定（primary）は 1 画面の主役に 1 つだけ。ほかは `--secondary` か `--ghost`。
- 塗りのボタンは `bevel`（上 1px の光と下 1px の影）で「押せる物体」に見せ、押下で `bevel-pressed` に切り替わって 1px 沈む（Make It Intuitive）。
- 処理中は `aria-busy="true"`。幅を保ったままスピナーになり、二重送信できない（Think One Step Ahead）。
- 見た目が小さくても当たり判定は `target-min`（44px）まで広がる（Design for Everyone）。
- ラベルは結果を言う（「OK」ではなく「削除」「公開する」）。
- 高さは `control-sm / md / lg`（32 / 40 / 48、compact では 28 / 32 / 40）。アイコンだけのときは `--icon` と `aria-label`。
