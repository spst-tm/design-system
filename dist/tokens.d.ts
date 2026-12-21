/* SPICA — generated from tokens/tokens.json by scripts/build.mjs. Do not edit. */
export type Theme = "light" | "dark";
export type ColorToken = "bg-100" | "bg-200" | "surface" | "fill-subtle" | "fill-strong" | "fg" | "fg-muted" | "line" | "line-strong" | "primary" | "primary-hover" | "on-primary" | "primary-wash" | "inverse" | "on-inverse" | "danger" | "on-danger" | "danger-wash" | "success" | "success-wash" | "warning" | "warning-wash" | "focus" | "glass" | "glass-strong" | "glass-edge" | "glass-line" | "scrim" | "glow-1" | "glow-2" | "glow-3";
export type PaletteToken = "gray-1" | "gray-2" | "gray-3" | "gray-4" | "gray-5" | "gray-6" | "gray-7" | "gray-8" | "gray-9" | "gray-10" | "gray-11" | "gray-12" | "spica-1" | "spica-2" | "spica-3" | "spica-4" | "spica-5" | "spica-6" | "spica-7" | "spica-8" | "spica-9" | "spica-10" | "spica-11" | "spica-12" | "red-3" | "red-9" | "green-3" | "green-9" | "amber-3" | "amber-9";
export type ShadowToken = "shadow-1" | "shadow-2" | "shadow-3" | "bevel" | "bevel-pressed" | "shadow-glass";
export type SpacingToken = "space-1" | "space-2" | "space-3" | "space-4" | "space-5" | "space-6" | "space-8" | "space-12" | "space-16" | "space-24";
export type RadiusToken = "radius-xs" | "radius-sm" | "radius-md" | "radius-lg" | "radius-xl" | "radius-full";
export type SizeToken = "control-sm" | "control-md" | "control-lg" | "target-min" | "icon-sm" | "icon-md" | "icon-lg";
export type MotionToken = "duration-instant" | "duration-fast" | "duration-base" | "duration-slow" | "duration-slower" | "ease-standard" | "ease-enter" | "ease-exit" | "ease-spring";
export type ZToken = "z-base" | "z-raised" | "z-sticky" | "z-dropdown" | "z-overlay" | "z-modal" | "z-toast" | "z-tooltip";
export type ExpressiveToken = "spark-red" | "spark-orange" | "spark-yellow" | "spark-lime" | "spark-green" | "spark-cyan" | "spark-blue" | "spark-violet" | "spark-pink";
export type GradientToken = "gradient-glow" | "gradient-ambient" | "gradient-aurora" | "gradient-sunset" | "gradient-pop";
export type TypographyToken = "display" | "headline" | "title" | "heading" | "body" | "body-sm" | "label" | "caption" | "code" | "meta";
export interface TextStyle { fontFamily: string; fontSize: string; lineHeight: string; fontWeight: number; letterSpacing?: string; fontFeatureSettings?: string; textTransform?: string }
export declare const tokens: {
  name: string;
  themes: Theme[];
  color: Record<Theme, Record<ColorToken, string>>;
  palette: Record<Theme, Record<PaletteToken, string>>;
  shadow: Record<Theme, Record<ShadowToken, string>>;
  spacing: Record<SpacingToken, string>;
  radius: Record<RadiusToken, string>;
  size: Record<SizeToken, string | { default: string; compact?: string }>;
  motion: Record<MotionToken, string>;
  z: Record<ZToken, string>;
  expressive: Record<ExpressiveToken, { value: string; on: string }>;
  gradient: Record<GradientToken, string>;
  fontFamily: Record<"sans" | "heading" | "mono" | "display" | "editorial", string>;
  typography: Record<TypographyToken, TextStyle>;
};
export declare const cssVar: (name: ColorToken | PaletteToken | ShadowToken | SpacingToken | RadiusToken | SizeToken | MotionToken | ZToken | ExpressiveToken | GradientToken) => string;
export default tokens;
