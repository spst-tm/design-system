# はじめに

SPICA は spst（Speedstar）のデザインシステムです。Web、iOS、グラフィックで同じ色・文字・余白・動きを使えるように、トークン（デザインの値）と部品をまとめています。

## 入れる

```bash
npm i github:spst-tm/design-system
```

## Web（HTML / CSS）

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/gen-interface-jp@0.8.1/cdn/400.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/gen-interface-jp@0.8.1/cdn/700.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/gen-interface-jp@0.8.1/cdn/800.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/gen-interface-jp@0.8.1/cdn/display-800.css">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;500&family=M+PLUS+1+Code:wght@400;700&display=swap">
<link rel="stylesheet" href="node_modules/@spst-tm/spica/dist/tokens.css">
<link rel="stylesheet" href="node_modules/@spst-tm/spica/dist/components.css">

<body class="sp-root">
  <button class="sp-button">保存</button>
</body>
```

- テーマは `<html data-theme="dark">`。指定しなければ OS の設定に従います。アプリ（Web・iOS）はダーク専用、サイトとグラフィックはライト基調です。
- 密度を詰めたい画面は `data-density="compact"`。

## Web（React + Tailwind CSS v4）

```css
@import "tailwindcss";
@import "@spst-tm/spica/tokens.css";
@import "@spst-tm/spica/tailwind.css";
@import "@spst-tm/spica/components.css";
```

```jsx
<button className="sp-button">保存</button>
<p className="text-fg-muted text-body-sm">あとから変えられます。</p>
<div className="bg-surface rounded-lg shadow-e1 p-4">…</div>
```

## iOS（SwiftUI）

1. `dist/ios/SpicaTokens.swift` をプロジェクトに入れます。
2. Gen Interface JP と Gen Interface JP Display の TTF（[GitHub のリリース](https://github.com/yamatoiizuka/gen-interface-jp)）と、そのライセンス文（SIL OFL 1.1）を同梱します。
3. アプリは `.preferredColorScheme(.dark)` で固定します。

```swift
Text("保存")
  .font(Spica.Typography.label)
  .foregroundStyle(Spica.Colors.onPrimary)
  .padding(.horizontal, Spica.Space.s4)
  .frame(height: 40)
  .background(Spica.Colors.primary, in: .rect(cornerRadius: Spica.Radius.rMd))
```

## JavaScript から値を使う

```js
import { tokens, cssVar } from '@spst-tm/spica';
tokens.color.dark.primary; // '#6f9bff'
cssVar('primary');         // 'var(--primary)'
```

## 中身

| ファイル | 中身 |
| --- | --- |
| `tokens/tokens.json` | すべての値の正。ここを変えて `npm run build` |
| `dist/tokens.css` | CSS 変数・テーマ・文字スタイル |
| `dist/components.css` | `.sp-` の部品 |
| `dist/tailwind.css` | Tailwind CSS v4 の `@theme` |
| `dist/ios/SpicaTokens.swift` | SwiftUI のトークン |
| `dist/figma-variables.json` | Figma の Variables に同期するための形式 |
