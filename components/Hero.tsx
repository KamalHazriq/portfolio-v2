"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import { about, site } from "@/data/content";
import { Container } from "./Container";
import { Magnetic } from "./Magnetic";
import { useLiquidGlass } from "@/lib/useLiquidGlass";

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.05 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

export function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const glassRef = useLiquidGlass<HTMLDivElement>({
    scale: -60,
    chroma: 4,
    blur: 3,
    saturate: 1.6,
  });

  return (
    <section id="about" className="pt-20 pb-16 md:pt-28 md:pb-24">
      <Container>
        <motion.div
          variants={shouldReduceMotion ? undefined : container}
          initial={shouldReduceMotion ? undefined : "hidden"}
          animate={shouldReduceMotion ? undefined : "show"}
        >
          <motion.p
            variants={item}
            className="glass mb-4 inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm text-muted-foreground"
          >
            {site.role}
            <span className="text-border">·</span>
            {site.subRole}
          </motion.p>

          <motion.h1
            variants={item}
            className="balance font-serif text-4xl font-medium tracking-tight text-foreground md:text-6xl"
          >
            Hi, I&rsquo;m Kamal
          </motion.h1>

          <motion.p
            variants={item}
            aria-hidden="true"
            className="mt-4 flex gap-3 text-xl md:text-2xl"
          >
            {["👋", "💻", "📊", "🎮", "📈", "🏆"].map((emoji) => (
              <span
                key={emoji}
                className="inline-block transition-transform duration-200 ease-out hover:scale-125"
              >
                {emoji}
              </span>
            ))}
          </motion.p>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground"
          >
            {about.intro}
          </motion.p>

          <motion.p
            variants={item}
            className="mt-4 max-w-xl leading-relaxed text-muted-foreground"
          >
            {about.body}
          </motion.p>

          <motion.p
            variants={item}
            className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground/80"
          >
            {about.aside}
          </motion.p>

          <motion.div
            ref={glassRef}
            variants={item}
            className="glass glass-thick mt-8 inline-flex flex-wrap items-center gap-4 rounded-2xl p-4"
          >
            <Magnetic>
              <a
                href={site.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground transition-[opacity,transform] duration-150 ease-out hover:opacity-90 active:scale-[0.97]"
              >
                View résumé
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-[background-color,transform] duration-150 ease-out hover:bg-muted active:scale-[0.97]"
              >
                GitHub
              </a>
            </Magnetic>
          </motion.div>

          <motion.p variants={item} className="mt-8 text-sm text-muted-foreground">
            {site.location}
          </motion.p>
        </motion.div>
      </Container>
    </section>
  );
}
