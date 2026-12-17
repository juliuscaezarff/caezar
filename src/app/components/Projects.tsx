"use client";

import React from "react";
import { ProjectItem } from "./ui/ProjectItem";

const projects = [
  {
    title: "HelpMind",
    link: "https://helpmind.com.br",
    logo: "/projects/helpmind.png",
    description:
      "Online platform for psychologists with scheduling, sessions, and insights.",
    preview: "/projects/helpmind-preview.png",
  },
  {
    title: "Memora",
    link: "https://memora-web-ten.vercel.app/",
    logo: "/projects/brain.svg",
    description:
      "Memora is a place to organize and share your bookmarks, without the usual noise.",
    preview: "/projects/memora-preview.png",
  },
  {
    title: "Troko",
    link: "https://marketplace.visualstudio.com/items?itemName=dakshie.waverider",
    logo: "/projects/troko.png",
    description:
      "Smart finance hub with AI expense tracking and custom categories.",
    preview: "/projects/troko-preview.png",
  },
  {
    title: "Daility",
    link: "https://daility.vercel.app/",
    logo: "/projects/daility.jpg",
    description: "Online planner for students with tasks and Pomodoro focus.",
    preview: "/projects/daility-preview.png",
  },
  // {
  //   title: "Docsy",
  //   link: "https://github.com/Dksie09/Docsy",
  //   logo: "/projects/docsy.png",
  //   description:
  //     "A smart extension that skims through the documentation for you, and delivers you the exact parts you were looking for.",
  //   preview: "/projects/docsy-preview.mp4",
  // },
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
            description={project.description}
            preview={project.preview}
          />
        ))}
      </div>
    </div>
  );
};

export default Projects;
