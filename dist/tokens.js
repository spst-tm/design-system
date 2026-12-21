/* Generated from tokens/tokens.json by scripts/build.mjs. Do not edit. */
export const tokens = {
  "themes": [
    "light",
    "dark"
  ],
  "color": {
    "light": {
      "surface-100": "#f7f5f0",
      "surface-200": "#ffffff",
      "surface-000": "#eeebe4",
      "ink": "#1c1d1f",
      "ink-muted": "#5c5f66",
      "line": "#e2ded5",
      "line-strong": "#8a8d94",
      "brand": "#24507a",
      "on-brand": "#ffffff",
      "brand-tint": "#e3ebf3",
      "accent": "#c2410c",
      "danger": "#b42318",
      "success": "#1e7a46",
      "focus": "#24507a"
    },
    "dark": {
      "surface-100": "#17181a",
      "surface-200": "#202225",
      "surface-000": "#111214",
      "ink": "#ecebe7",
      "ink-muted": "#a3a6ad",
      "line": "#2e3135",
      "line-strong": "#74787f",
      "brand": "#7fb0dd",
      "on-brand": "#0e1824",
      "brand-tint": "#1d2a37",
      "accent": "#ff8a5c",
      "danger": "#f97066",
      "success": "#5cc98a",
      "focus": "#7fb0dd"
    }
  },
  "shadow": {
    "light": {
      "shadow-1": "0 1px 2px rgba(28,29,31,0.06), 0 1px 3px rgba(28,29,31,0.08)",
      "shadow-2": "0 8px 24px rgba(28,29,31,0.12)"
    },
    "dark": {
      "shadow-1": "0 1px 2px rgba(0,0,0,0.4)",
      "shadow-2": "0 8px 24px rgba(0,0,0,0.5)"
    }
  },
  "spacing": {
    "space-1": "4px",
    "space-2": "8px",
    "space-3": "12px",
    "space-4": "16px",
    "space-6": "24px",
    "space-8": "32px",
    "space-12": "48px"
  },
  "radius": {
    "radius-sm": "4px",
    "radius-md": "8px",
    "radius-lg": "16px",
    "radius-full": "9999px"
  },
  "fontFamily": {
    "sans": "Inter, \"Noto Sans JP\", system-ui, sans-serif",
    "mono": "\"JetBrains Mono\", ui-monospace, monospace"
  },
  "typography": {
    "display": {
      "fontFamily": "Inter, \"Noto Sans JP\", system-ui, sans-serif",
      "fontSize": "40px",
      "lineHeight": "52px",
      "fontWeight": 700,
      "letterSpacing": "-0.01em"
    },
    "title": {
      "fontFamily": "Inter, \"Noto Sans JP\", system-ui, sans-serif",
      "fontSize": "28px",
      "lineHeight": "40px",
      "fontWeight": 700
    },
    "heading": {
      "fontFamily": "Inter, \"Noto Sans JP\", system-ui, sans-serif",
      "fontSize": "20px",
      "lineHeight": "30px",
      "fontWeight": 600
    },
    "body": {
      "fontFamily": "Inter, \"Noto Sans JP\", system-ui, sans-serif",
      "fontSize": "16px",
      "lineHeight": "28px",
      "fontWeight": 400
    },
    "body-sm": {
      "fontFamily": "Inter, \"Noto Sans JP\", system-ui, sans-serif",
      "fontSize": "14px",
      "lineHeight": "22px",
      "fontWeight": 400
    },
    "caption": {
      "fontFamily": "Inter, \"Noto Sans JP\", system-ui, sans-serif",
      "fontSize": "12px",
      "lineHeight": "18px",
      "fontWeight": 500
    },
    "code": {
      "fontFamily": "\"JetBrains Mono\", ui-monospace, monospace",
      "fontSize": "14px",
      "lineHeight": "22px",
      "fontWeight": 400
    }
  }
};

/** CSS 変数参照を返す: cssVar('brand') -> 'var(--brand)' */
export const cssVar = (name) => `var(--${name})`;

export default tokens;
