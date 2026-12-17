import React from "react";

import { ThemeToggle } from "./ui/theme-toggle";

function Header() {
  return (
    <div>
      <div className="flex justify-between items-center p-3 w-full z-20">
        <div className="flex items-center">
          <div className="text-base text-[var(--primary)]">Julius Caezar</div>
        </div>

        <div className="flex items-center gap-4">
          <ThemeToggle />
        </div>
      </div>

      <hr className="border-t border-dotted relative w-[100svw] left-[50%] right-[50%] -translate-x-[50%]" />
    </div>
  );
}

export default Header;
