"use client";

import Image from "next/image";
import { SocialLink } from "./ui/SocialLinks";
import { CustomTooltip } from "./ui/Tooltip";
import styles from "./Hero.module.css";

const inlineLink = "inline-flex items-baseline gap-1 text-[var(--foreground)] underline decoration-dotted underline-offset-4 decoration-[var(--muted-foreground)]";

export default function Hero() {
  return (
    <div className="px-4 py-8 sm:py-10">
      <div className="max-w-2xl lg:max-w-[55%] text-base leading-relaxed text-[var(--muted-foreground)] space-y-5">
        <h1 className="sr-only">Julius Caezar</h1>
        <p>
          hey, i’m Julius, a founding engineer at{" "}
          <a href="https://courtline.io/" target="_blank" rel="noopener noreferrer" className={inlineLink}>
            <Image src="/companies/courtline.jpeg" alt="" width={16} height={16} className="size-4 rounded-sm self-center object-cover" />
            Courtline
          </a>. i’m a software engineer who enjoys building thoughtful digital products,
          from full-stack applications to the small details that make an interface feel right.
        </p>
        <p>
          i launched <a className={inlineLink} href="https://helpmind.com.br" target="_blank" rel="noopener noreferrer">HelpMind</a>.
          i’ve also won <CustomTooltip text="hackathons" imageUrl="/hackhaton-preview.png" emphasized /> and written about what i learn.
          from time to time, i build small components at{" "}
          <a className={inlineLink} href="https://github.com/caezarff" target="_blank" rel="noopener noreferrer">caezarLabs</a>.
        </p>
        <p>
          offline, you’ll probably find me{" "}
          <span className={styles.climbing}>
            climbing
            <svg className={styles.holds} aria-hidden="true" viewBox="0 0 76 30" fill="none">
              <path className={styles.holdOrange} d="M3 13c-1-3 1-6 4-6h3c1 0 2 1 2 2v2c0 2 1 3 3 3s3-1 3-3V9c0-1 1-2 2-2h2c2 1 3 3 2 6l-2 6c-1 3-4 4-8 4H9c-3 0-5-2-6-5Z" fill="currentColor" />
              <circle cx="14" cy="18.5" r="1.5" fill="var(--background)" />
              <path className={styles.holdPurple} d="M29 17c1-4 5-10 9-12 3-2 6 0 8 3l4 7c2 4 0 7-4 8-4 1-11 1-14-1-2-1-3-3-3-5Z" fill="currentColor" />
              <circle cx="39" cy="16" r="1.7" fill="var(--background)" />
              <path className={styles.holdGreen} d="M55 19c-1-2 0-4 2-6l10-8c2-1 4 0 5 2s0 4-2 6l-9 8c-2 2-5 1-6-2Z" fill="currentColor" />
              <circle cx="63.5" cy="13.5" r="1.5" fill="var(--background)" />
            </svg>
          </span>.
        </p>
      </div>
      <nav aria-label="Social links" className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
        <SocialLink href="https://x.com/julius___C" label="X" />
        <SocialLink href="https://github.com/juliuscaezarff" label="GitHub" />
        <SocialLink href="https://www.linkedin.com/in/julius-caezar/" label="LinkedIn" />
      </nav>
    </div>
  );
}
