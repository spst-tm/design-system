# Field
ラベル・入力欄・補足・エラーの組。

- 枠は `line-strong`（3:1 以上）で、入力できることが見える。
- 必須ではなく **任意** を `.sp-field__optional` で示す。
- エラーは `aria-invalid="true"`＋アイコン＋直し方の文言。「不正な値です」ではなく、例を添えて直し方を書く。
- フォーカスは `primary` の枠と `primary-wash` の 3px のにじみ。
