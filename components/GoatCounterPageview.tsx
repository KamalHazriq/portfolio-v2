"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

declare global {
  interface Window {
    goatcounter?: {
      count: (vars?: { path?: string; title?: string; referrer?: string }) => void;
    };
  }
}

/**
 * The GoatCounter script's own automatic on-load tracking already counts
 * the very first page a visitor lands on. This just catches subsequent
 * client-side route changes (e.g. clicking "Projects" in the nav), which
 * the automatic tracking never sees since no full page reload happens.
 */
export function GoatCounterPageview() {
  const pathname = usePathname();
  const hasMounted = useRef(false);

  useEffect(() => {
    if (!hasMounted.current) {
      hasMounted.current = true;
      return;
    }
    window.goatcounter?.count({ path: pathname });
  }, [pathname]);

  return null;
}
