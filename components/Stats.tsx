"use client";

import type { MouseEvent } from "react";
import confetti from "canvas-confetti";
import { useReducedMotion } from "motion/react";
import { stats } from "@/data/content";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { AnimatedCounter } from "./AnimatedCounter";

export function Stats() {
  const shouldReduceMotion = useReducedMotion();

  function handleCelebrate(e: MouseEvent<HTMLButtonElement>) {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    confetti({
      particleCount: 80,
      spread: 70,
      startVelocity: 35,
      origin: {
        x: (rect.left + rect.width / 2) / window.innerWidth,
        y: (rect.top + rect.height / 2) / window.innerHeight,
      },
      colors: ["#6d28d9", "#a78bfa", "#f4f4f5"],
    });
  }

  return (
    <section className="border-t border-border py-16">
      <Container wide>
        <div className="glass grid grid-cols-2 gap-6 rounded-3xl p-8 md:grid-cols-4">
          {stats.map((stat, i) => {
            const value = (
              <p className="text-3xl font-semibold text-foreground md:text-4xl">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </p>
            );
            const label = (
              <p className="mt-1 text-sm text-muted-foreground">
                {stat.label}
              </p>
            );

            return (
              <Reveal key={stat.label} delay={i * 60}>
                {stat.celebratory ? (
                  <button
                    type="button"
                    onClick={handleCelebrate}
                    className="w-full rounded-xl text-center transition-transform duration-200 ease-out hover:scale-105 active:scale-95"
                    aria-label={`${stat.label}: ${stat.value}${stat.suffix ?? ""}. Click to celebrate.`}
                  >
                    {value}
                    {label}
                  </button>
                ) : (
                  <div className="text-center">
                    {value}
                    {label}
                  </div>
                )}
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
