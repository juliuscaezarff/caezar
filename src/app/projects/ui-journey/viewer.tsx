"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { ThemeToggle } from "@/app/components/ui/theme-toggle";
import { useTheme } from "@/app/theme-provider";
import styles from "./viewer.module.css";

export default function JourneyViewer() {
  const container = useRef<HTMLDivElement>(null);
  const viewer = useRef<HTMLElement | null>(null);
  const currentTheme = useRef<string | undefined>(undefined);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    currentTheme.current = resolvedTheme;
    if (resolvedTheme === "light" || resolvedTheme === "dark") {
      viewer.current?.setAttribute("theme", resolvedTheme);
    }
  }, [resolvedTheme]);

  useEffect(() => {
    let cancelled = false;
    let element: HTMLElement | undefined;

    // Load the original viewer in the browser: it owns its canvas and Shadow DOM.
    import("@/lib/ui-journey-viewer/index.js").then(() => {
      if (cancelled || !container.current) return;
      element = document.createElement("ui-journey-review");
      element.setAttribute("src", "/ui-journey/journey.json");
      element.setAttribute("portfolio-header", "");
      element.setAttribute("sync-url", "");
      if (currentTheme.current === "light" || currentTheme.current === "dark") {
        element.setAttribute("theme", currentTheme.current);
      }
      viewer.current = element;
      container.current.appendChild(element);
    });

    return () => {
      cancelled = true;
      element?.remove();
      viewer.current = null;
    };
  }, []);

  return (
    <main className={styles.page}>
      <header className={styles.topbar}>
        <nav aria-label="Breadcrumb">
          <ol className={styles.breadcrumb}>
            <li><Link href="/">Home</Link></li>
            <li aria-hidden="true" className={styles.separator}><ChevronRight size={14} /></li>
            <li><Link href="/#projects">Projects</Link></li>
            <li aria-hidden="true" className={styles.separator}><ChevronRight size={14} /></li>
            <li aria-current="page" className={styles.current}>UI Journey</li>
          </ol>
        </nav>
        <ThemeToggle />
      </header>
      <div ref={container} className={styles.canvas} />
    </main>
  );
}
