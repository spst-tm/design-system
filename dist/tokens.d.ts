/* Generated from tokens/tokens.json by scripts/build.mjs. Do not edit. */
export type Theme = "light" | "dark";
export type ColorToken = "bg-100" | "bg-200" | "surface" | "fill-subtle" | "fill-strong" | "fg" | "fg-muted" | "line" | "line-strong" | "primary" | "primary-hover" | "on-primary" | "primary-wash" | "inverse" | "on-inverse" | "danger" | "danger-wash" | "success" | "success-wash" | "warning" | "warning-wash" | "focus" | "ai-1" | "ai-2" | "ai-3";
export type ShadowToken = "shadow-1" | "shadow-2" | "shadow-3";
export type SpacingToken = "space-1" | "space-2" | "space-3" | "space-4" | "space-5" | "space-6" | "space-8" | "space-12" | "space-16";
export type RadiusToken = "radius-sm" | "radius-md" | "radius-lg" | "radius-xl" | "radius-full";
export type TypographyToken = "display" | "headline" | "title" | "heading" | "body" | "body-sm" | "label" | "caption" | "code";
export interface TextStyle { fontFamily: string; fontSize: string; lineHeight: string; fontWeight: number; letterSpacing?: string }
export declare const tokens: {
  themes: Theme[];
  color: Record<Theme, Record<ColorToken, string>>;
  shadow: Record<Theme, Record<ShadowToken, string>>;
  spacing: Record<SpacingToken, string>;
  radius: Record<RadiusToken, string>;
  fontFamily: Record<"sans" | "mono", string>;
  typography: Record<TypographyToken, TextStyle>;
};
export declare const cssVar: (name: ColorToken | ShadowToken | SpacingToken | RadiusToken) => string;
export default tokens;
