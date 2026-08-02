"use client";

import { useEffect, useSyncExternalStore } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "motion/react";
import { rafThrottle } from "@/lib/rafThrottle";

const HOVER_QUERY = "(hover: hover) and (pointer: fine)";

function subscribeHoverCapable(callback: () => void) {
  const mql = window.matchMedia(HOVER_QUERY);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function useHoverCapable() {
  return useSyncExternalStore(
    subscribeHoverCapable,
    () => window.matchMedia(HOVER_QUERY).matches,
    () => false
  );
}

export function CursorGlow() {
  const shouldReduceMotion = useReducedMotion();
  const canHover = useHoverCapable();
  const enabled = canHover && !shouldReduceMotion;

  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const springX = useSpring(x, { damping: 30, stiffness: 200, mass: 0.5 });
  const springY = useSpring(y, { damping: 30, stiffness: 200, mass: 0.5 });

  useEffect(() => {
    if (!enabled) return;
    const handleMove = rafThrottle((e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    });
    window.addEventListener("pointermove", handleMove);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      handleMove.cancel();
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-30 h-[280px] w-[280px] rounded-full"
      style={{
        x: springX,
        y: springY,
        translateX: "-50%",
        translateY: "-50%",
        background:
          "radial-gradient(circle, var(--accent) 0%, transparent 70%)",
        opacity: 0.12,
      }}
    />
  );
}
