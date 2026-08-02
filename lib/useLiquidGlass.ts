"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { liquidGlass, type LiquidGlassOptions } from "./liquid-glass";

const TRANSPARENCY_QUERY = "(prefers-reduced-transparency: reduce)";

function subscribe(callback: () => void) {
  const mql = window.matchMedia(TRANSPARENCY_QUERY);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function usePrefersReducedTransparency() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(TRANSPARENCY_QUERY).matches,
    () => false
  );
}

/**
 * Applies real SVG-refraction liquid glass (Chromium) to the returned ref's
 * element. Falls back to the library's own frosted blur on Safari/Firefox,
 * and skips entirely under prefers-reduced-transparency — the element keeps
 * whatever CSS .glass treatment it already has in that case.
 */
export function useLiquidGlass<T extends HTMLElement>(options?: LiquidGlassOptions) {
  const ref = useRef<T>(null);
  const reducedTransparency = usePrefersReducedTransparency();

  useEffect(() => {
    if (reducedTransparency || !ref.current) return;
    const glass = liquidGlass(ref.current, options);
    return () => glass.destroy();
    // options is expected to be a stable literal per call site
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reducedTransparency]);

  return ref;
}
