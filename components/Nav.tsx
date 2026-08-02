"use client";

import Link from "next/link";
import { nav, site } from "@/data/content";
import { ThemeToggle } from "./ThemeToggle";
import { Container } from "./Container";
import { Magnetic } from "./Magnetic";
import { useLiquidGlass } from "@/lib/useLiquidGlass";

export function Nav() {
  const glassRef = useLiquidGlass<HTMLDivElement>({
    scale: -60,
    chroma: 4,
    blur: 3,
    saturate: 1.6,
  });

  return (
    <header className="sticky top-4 z-40 px-4">
      <Container
        ref={glassRef}
        wide
        className="glass flex h-14 items-center justify-between rounded-full"
      >
        <Link
          href="/"
          className="text-sm font-semibold tracking-tight text-foreground"
        >
          {site.name}
        </Link>
        <nav className="flex items-center gap-6">
          <ul className="hidden items-center gap-6 text-sm text-muted-foreground sm:flex">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="transition-colors hover:text-foreground"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Magnetic strength={0.35}>
            <ThemeToggle />
          </Magnetic>
        </nav>
      </Container>
    </header>
  );
}
