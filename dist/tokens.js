/* Generated from tokens/tokens.json by scripts/build.mjs. Do not edit. */
export const tokens = {
  "themes": [
    "light",
    "dark"
  ],
  "color": {
    "light": {
      "bg-100": "#ffffff",
      "bg-200": "#fafafa",
      "surface": "#ffffff",
      "fill-subtle": "#f4f4f5",
      "fill-strong": "#e9e9eb",
      "fg": "#0a0a0b",
      "fg-muted": "#62626a",
      "line": "#e9e9eb",
      "line-strong": "#8f8f96",
      "primary": "#1f5cff",
      "primary-hover": "#1a4fd9",
      "on-primary": "#ffffff",
      "primary-wash": "#eef3ff",
      "inverse": "#0a0a0b",
      "on-inverse": "#ffffff",
      "danger": "#c42b1c",
      "danger-wash": "#fdf0ee",
      "success": "#16794a",
      "success-wash": "#ecf7f1",
      "warning": "#9a5b00",
      "warning-wash": "#fdf5e6",
      "focus": "#1f5cff",
      "ai-1": "#3d6bff",
      "ai-2": "#12a8d8",
      "ai-3": "#2fc48a"
    },
    "dark": {
      "bg-100": "#0a0a0b",
      "bg-200": "#111113",
      "surface": "#18181b",
      "fill-subtle": "#1f1f23",
      "fill-strong": "#2a2a2f",
      "fg": "#ededee",
      "fg-muted": "#a0a0a8",
      "line": "#232327",
      "line-strong": "#6b6b73",
      "primary": "#6f9bff",
      "primary-hover": "#8fb1ff",
      "on-primary": "#0a0a0b",
      "primary-wash": "#101a33",
      "inverse": "#ededee",
      "on-inverse": "#0a0a0b",
      "danger": "#ff7a6e",
      "danger-wash": "#2a1210",
      "success": "#4cc38a",
      "success-wash": "#0f2219",
      "warning": "#f0b54a",
      "warning-wash": "#261c09",
      "focus": "#6f9bff",
      "ai-1": "#5c86ff",
      "ai-2": "#3cc4ee",
      "ai-3": "#4fd9a0"
    }
  },
  "shadow": {
    "light": {
      "shadow-1": "0 0 0 1px rgba(10,10,11,0.06), 0 1px 2px rgba(10,10,11,0.06)",
      "shadow-2": "0 0 0 1px rgba(10,10,11,0.06), 0 4px 12px rgba(10,10,11,0.08)",
      "shadow-3": "0 0 0 1px rgba(10,10,11,0.06), 0 16px 40px rgba(10,10,11,0.16)"
    },
    "dark": {
      "shadow-1": "0 0 0 1px rgba(255,255,255,0.08), 0 1px 2px rgba(0,0,0,0.5)",
      "shadow-2": "0 0 0 1px rgba(255,255,255,0.08), 0 4px 12px rgba(0,0,0,0.5)",
      "shadow-3": "0 0 0 1px rgba(255,255,255,0.08), 0 16px 40px rgba(0,0,0,0.6)"
    }
  },
  "spacing": {
    "space-1": "4px",
    "space-2": "8px",
    "space-3": "12px",
    "space-4": "16px",
    "space-5": "20px",
    "space-6": "24px",
    "space-8": "32px",
    "space-12": "48px",
    "space-16": "64px"
  },
  "radius": {
    "radius-sm": "6px",
    "radius-md": "10px",
    "radius-lg": "14px",
    "radius-xl": "20px",
    "radius-full": "9999px"
  },
  "fontFamily": {
    "sans": "Geist, \"Noto Sans JP\", system-ui, sans-serif",
    "mono": "\"Geist Mono\", ui-monospace, monospace"
  },
  "typography": {
    "display": {
      "fontFamily": "Geist, \"Noto Sans JP\", system-ui, sans-serif",
      "fontSize": "56px",
      "lineHeight": "64px",
      "fontWeight": 600,
      "letterSpacing": "-0.03em"
    },
    "headline": {
      "fontFamily": "Geist, \"Noto Sans JP\", system-ui, sans-serif",
      "fontSize": "36px",
      "lineHeight": "44px",
      "fontWeight": 600,
      "letterSpacing": "-0.02em"
    },
    "title": {
      "fontFamily": "Geist, \"Noto Sans JP\", system-ui, sans-serif",
      "fontSize": "24px",
      "lineHeight": "32px",
      "fontWeight": 600,
      "letterSpacing": "-0.01em"
    },
    "heading": {
      "fontFamily": "Geist, \"Noto Sans JP\", system-ui, sans-serif",
      "fontSize": "18px",
      "lineHeight": "28px",
      "fontWeight": 600
    },
    "body": {
      "fontFamily": "Geist, \"Noto Sans JP\", system-ui, sans-serif",
      "fontSize": "16px",
      "lineHeight": "28px",
      "fontWeight": 400
    },
    "body-sm": {
      "fontFamily": "Geist, \"Noto Sans JP\", system-ui, sans-serif",
      "fontSize": "14px",
      "lineHeight": "22px",
      "fontWeight": 400
    },
    "label": {
      "fontFamily": "Geist, \"Noto Sans JP\", system-ui, sans-serif",
      "fontSize": "14px",
      "lineHeight": "20px",
      "fontWeight": 500
    },
    "caption": {
      "fontFamily": "Geist, \"Noto Sans JP\", system-ui, sans-serif",
      "fontSize": "12px",
      "lineHeight": "18px",
      "fontWeight": 400
    },
    "code": {
      "fontFamily": "\"Geist Mono\", ui-monospace, monospace",
      "fontSize": "13px",
      "lineHeight": "20px",
      "fontWeight": 400
    }
  }
};

/** CSS 変数参照を返す: cssVar('brand') -> 'var(--brand)' */
export const cssVar = (name) => `var(--${name})`;

export default tokens;
