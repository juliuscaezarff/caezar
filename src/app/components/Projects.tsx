"use client";

import React from "react";
import { ProjectItem } from "./ui/ProjectItem";

const projects: { title: string; link?: string; logo?: string; logoClassName?: string; description?: string; preview?: string }[] = [
  {
    title: "Instructor",
    link: "https://github.com/juliuscaezarff/instructor",
    logo: "/projects/instructor.svg",
    logoClassName: "object-contain p-0.5 bg-white",
    description: "A visual development environment for working with AI coding agents.",
  },
  {
    title: "prroxy",
  },
  {
    title: "jug",
    link: "https://github.com/juliuscaezarff/jug",
    logo: "/projects/jug.png",
    logoClassName: "scale-[1.35]",
    description: "A climbing journal to track routes, attempts, and progress.",
  },
  {
    title: "Memora",
    link: "https://memora-web-ten.vercel.app/",
    logo: "/projects/brain.svg",
    logoClassName: "object-contain p-1 bg-white",
    description: "A place to organize and share bookmarks, without the usual noise.",
    preview: "/projects/memora-preview.png",
  },
  {
    title: "Quill",
    link: "https://quill-livid.vercel.app/",
    logo: "/projects/quill.svg",
    description: "A distraction-free place for your notes.",
  },
  {
    title: "Daility",
    link: "https://daility.vercel.app/",
    logo: "/projects/daility.jpg",
    description: "An online planner for students with tasks and Pomodoro focus.",
    preview: "/projects/daility-preview.png",
  },
];

const Projects: React.FC = () => {
  return (
    <div className="py-8 px-4">
      <h2 className="text-xl font-medium mb-6 text-[var(--foreground)]">
        projects
      </h2>
      <div className="max-w-2xl lg:max-w-[55%]">
        {/* <div className="mb-8 flex items-start">
          <Image src="/ui-journey/favicon.svg" alt="" width={32} height={32} className="w-8 h-8 mr-3 shrink-0 rounded-full" />
          <div className="min-w-0">
            <Link href="/projects/ui-journey" className="text-[var(--muted-foreground)] underline decoration-dotted underline-offset-3">
              UI Journey Review (example)
            </Link>
            <p className="text-sm text-[var(--muted-foreground)] mt-1">Explore the original interactive canvas and mobile screens.</p>
          </div>
        </div> */}
        {projects.map((project) => (
          <ProjectItem
            key={project.title}
            title={project.title}
            link={project.link}
            logo={project.logo}
            logoClassName={project.logoClassName}
            description={project.description}
            preview={project.preview}
          />
        ))}
      </div>
    </div>
  );
};

export default Projects;
