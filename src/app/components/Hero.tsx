"use client";

import Image from "next/image";
import { SocialLink } from "./ui/SocialLinks";
import { CustomTooltip } from "./ui/Tooltip";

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
        <p>offline, you’ll probably find me climbing.</p>
      </div>
      <nav aria-label="Social links" className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
        <SocialLink href="https://x.com/julius___C" label="X" />
        <SocialLink href="https://github.com/juliuscaezarff" label="GitHub" />
        <SocialLink href="https://www.linkedin.com/in/julius-caezar/" label="LinkedIn" />
      </nav>
    </div>
  );
}
