"use client";

import { useEffect, useState } from "react";
import { useTheme } from "@/app/theme-provider";
import { MoonIcon } from "./icons/moon";
import { SunIcon } from "./icons/sun";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  return (
    <button
      onClick={() => setTheme(resolvedTheme === "light" ? "dark" : "light")}
      className="p-2 rounded-md bg-transparent hover:bg-[var(--accent)] transition-colors"
      aria-label="Toggle theme"
    >
      {mounted && resolvedTheme === "light" ? (
        <MoonIcon className="text-[var(--muted-foreground)]" />
      ) : (
        <SunIcon className="text-[var(--muted-foreground)]" />
      )}
    </button>
  );
}
