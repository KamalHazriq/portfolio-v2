"use client";

import { useEffect, useRef, type MouseEvent, type ReactNode } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "motion/react";
import { rafThrottle } from "@/lib/rafThrottle";

const SPRING = { type: "spring" as const, bounce: 0, duration: 0.4 };

export function Magnetic({
  children,
  className = "",
  strength = 0.25,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, SPRING);
  const springY = useSpring(y, SPRING);

  const throttled = useRef<ReturnType<typeof rafThrottle<[MouseEvent<HTMLDivElement>]>> | null>(null);

  useEffect(() => {
    const fn = rafThrottle((e: MouseEvent<HTMLDivElement>) => {
      const rect = ref.current?.getBoundingClientRect();
      if (!rect) return;
      x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
      y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
    });
    throttled.current = fn;
    return () => fn.cancel();
  }, [strength, x, y]);

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    throttled.current?.(e);
  }

  function handleMouseLeave() {
    throttled.current?.cancel();
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={shouldReduceMotion ? undefined : handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}
