import { Github, Linkedin } from "lucide-react";

interface SocialLinkProps {
  href: string;
  label: "X" | "GitHub" | "LinkedIn";
}

export function SocialLink({ href, label }: SocialLinkProps) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm text-[var(--foreground)] underline decoration-dotted decoration-[var(--muted-foreground)] underline-offset-4 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4">
      {label === "X" ? (
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 fill-current">
          <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-4.9-7.4L5.5 22H2.4l7.3-8.5L1 2h6.5l4.5 6.8L18.9 2Zm-1.1 18h1.7L6.5 3.9H4.7L17.8 20Z" />
        </svg>
      ) : label === "GitHub" ? <Github aria-hidden="true" size={16} strokeWidth={1.7} /> : <Linkedin aria-hidden="true" size={16} strokeWidth={1.7} />}
      {label}
    </a>
  );
}
