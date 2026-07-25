"use client";

import { useRef, type MouseEvent } from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useReducedMotion } from "motion/react";
import type { Project } from "@/data/content";

const SPRING = { type: "spring" as const, stiffness: 200, damping: 20, mass: 0.5 };

export function ProjectCard({ project }: { project: Project }) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springRotateX = useSpring(rotateX, SPRING);
  const springRotateY = useSpring(rotateY, SPRING);

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    if (shouldReduceMotion) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * 10);
    rotateX.set(py * -10);
  }

  function handleMouseLeave() {
    rotateX.set(0);
    rotateY.set(0);
  }

  const isInternal = project.link?.href.startsWith("/");

  const cardClass =
    "glass block h-full rounded-2xl p-6 transition-[border-color,box-shadow] duration-300 ease-out hover:border-accent/40 hover:shadow-[0_12px_40px_rgba(0,0,0,0.1)]";

  const content = (
    <>
      <p className="text-sm text-muted-foreground">{project.tag}</p>
      <h3 className="mt-2 text-lg font-semibold text-foreground">
        {project.title}
      </h3>
      <p className="mt-2 leading-relaxed text-muted-foreground">
        {project.summary}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {project.tech.map((t) => (
          <span
            key={t}
            className="rounded-full border border-border px-2.5 py-1 text-xs text-muted-foreground"
          >
            {t}
          </span>
        ))}
      </div>
      {project.link ? (
        <p className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent">
          {project.link.label}
          <span aria-hidden="true">&rarr;</span>
        </p>
      ) : null}
    </>
  );

  const cardEl = !project.link ? (
    <div className={cardClass}>{content}</div>
  ) : isInternal ? (
    <Link href={project.link.href} className={cardClass}>
      {content}
    </Link>
  ) : (
    <a
      href={project.link.href}
      target="_blank"
      rel="noopener noreferrer"
      className={cardClass}
    >
      {content}
    </a>
  );

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: springRotateX,
        rotateY: springRotateY,
        transformPerspective: 800,
      }}
      className="h-full"
    >
      {cardEl}
    </motion.div>
  );
}
