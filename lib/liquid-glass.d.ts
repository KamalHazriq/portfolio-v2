export interface LiquidGlassOptions {
  /** Displacement strength (negative = magnifying bulge). Default -112. */
  scale?: number;
  /** Per-channel scale stagger (prism fringe); 0 disables it. Default 6. */
  chroma?: number;
  /** Neutral interior inset, fraction of the smaller side. Default 0.07. */
  border?: number;
  /** Curvature of the bulge (px): small = hard rim, large = dome. Default 12. */
  mapBlur?: number;
  /** Backdrop blur inside the glass (px). Default 3. */
  blur?: number;
  /** Backdrop saturation boost. Default 1.5. */
  saturate?: number;
  /** Corner radius override (px); defaults to the element's border-radius. */
  radius?: number | null;
  /** Frosted blur (px) on Safari/Firefox, where refraction isn't supported. Default 16. */
  fallbackBlur?: number;
}

export interface LiquidGlassInstance {
  supported: boolean;
  refresh: () => void;
  destroy: () => void;
}

export function liquidGlass(
  el: HTMLElement,
  opts?: LiquidGlassOptions
): LiquidGlassInstance;
