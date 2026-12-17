"use client";

import React from "react";
import Image from "next/image";
import { CustomTooltip } from "./Tooltip";
import { cn } from "@/lib/utils";

interface ProjectItemProps {
  title: string;
  link?: string;
  logo?: string;
  logoClassName?: string;
  description?: string;
  preview?: string;
  className?: string;
}

interface ProjectPreviewProps {
  src: string;
  alt: string;
  className?: string;
}

interface ProjectAvatarProps {
  src: string;
  alt: string;
  className?: string;
}

const ProjectPreview: React.FC<ProjectPreviewProps> = ({
  src,
  alt,
  className,
}) => {
  const isVideo = /\.(mp4|webm|mov)$/i.test(src);

  if (isVideo) {
    return (
      <video
        src={src}
        autoPlay
        muted
        loop
        className={cn("w-full h-full object-cover", className)}
      />
    );
  }

  return (
    <Image
      width={320}
      height={160}
      src={src}
      alt={alt}
      className={cn("w-full h-full object-cover", className)}
    />
  );
};

const ProjectAvatar: React.FC<ProjectAvatarProps> = ({
  src,
  alt,
  className,
}) => (
  <Image
    width={32}
    height={32}
    src={src}
    alt={alt}
    className={cn(
      "w-full h-full object-cover",
      className
    )}
  />
);

export const ProjectItem: React.FC<ProjectItemProps> = ({
  title,
  link,
  logo,
  logoClassName,
  description,
  preview,
  className,
}) => {
  return (
    <div className={cn("mb-8", className)}>
      <div className="flex items-start">
        <div className="w-8 h-8 mr-3 flex-shrink-0 overflow-hidden rounded-full border border-[var(--border)]">
          {logo ? <ProjectAvatar src={logo} alt={`${title} logo`} className={logoClassName} /> : <span aria-hidden="true" className="flex h-full w-full items-center justify-center rounded-full text-sm text-[var(--muted-foreground)]">{title.slice(0, 1)}</span>}
        </div>

        <div className="min-w-0 flex-1">
          {link && preview ? (
            <CustomTooltip
              text={title}
              href={link}
              content={
                <div className="w-full h-40 overflow-hidden rounded">
                  <ProjectPreview src={preview} alt={`${title} preview`} />
                </div>
              }
              side="right"
              sideOffset={16}
            />
          ) : link ? (
            <a href={link} target="_blank" rel="noopener noreferrer" className="text-[var(--muted-foreground)] underline decoration-dotted underline-offset-3">{title}</a>
          ) : (
            <span className="text-[var(--foreground)]">{title}</span>
          )}
          {description && <p className="text-sm text-[var(--muted-foreground)] mt-1">{description}</p>}
        </div>
      </div>
    </div>
  );
};
