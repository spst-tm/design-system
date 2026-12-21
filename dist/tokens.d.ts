/* Generated from tokens/tokens.json by scripts/build.mjs. Do not edit. */
export type Theme = "light" | "dark";
export type ColorToken = "surface-100" | "surface-200" | "surface-000" | "ink" | "ink-muted" | "line" | "line-strong" | "brand" | "on-brand" | "brand-tint" | "accent" | "danger" | "success" | "focus";
export type ShadowToken = "shadow-1" | "shadow-2";
export type SpacingToken = "space-1" | "space-2" | "space-3" | "space-4" | "space-6" | "space-8" | "space-12";
export type RadiusToken = "radius-sm" | "radius-md" | "radius-lg" | "radius-full";
export type TypographyToken = "display" | "title" | "heading" | "body" | "body-sm" | "caption" | "code";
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
