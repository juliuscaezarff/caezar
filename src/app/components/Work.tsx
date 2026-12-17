"use client";
import React, { useState } from "react";
import Image from "next/image";

interface WorkExperienceProps {
  company: string;
  position: string;
  description: React.ReactNode[];
  logo?: string;
  website?: string;
}

interface CompanyLogoProps {
  src: string;
  alt: string;
  href: string;
  zIndex: number;
}

// Company logo component with website link and hover effect
const CompanyLogo: React.FC<CompanyLogoProps> = ({
  src,
  alt,
  href,
  zIndex,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`relative w-9 h-9 rounded-full border-2 border-[var(--background)] overflow-hidden ${
        zIndex < 40 ? "-ml-4" : ""
      } hover:z-50 transition-all duration-200 ${
        isHovered ? "scale-110 z-50" : `z-${zIndex}`
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ zIndex: isHovered ? 50 : zIndex }}
    >
      <Image src={src} alt={alt} width={36} height={36} className="w-full h-full object-contain" />
      {isHovered && (
        <div className="absolute z-50 left-1/2 -translate-x-1/2 -bottom-8 whitespace-nowrap px-2 py-1 text-xs bg-[var(--tooltip)] text-[var(--tooltip-foreground)] rounded shadow-lg">
          {alt.replace(" logo", "")}
          <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-[var(--tooltip)] transform rotate-45"></div>
        </div>
      )}
    </a>
  );
};

// Work experience item component
const WorkExperienceItem: React.FC<WorkExperienceProps> = ({
  company,
  position,
  description,
  logo,
  website,
}) => {
  return (
    <div className="mb-8">
      <div className="flex items-start">
        {logo && (
          <div className="w-8 h-8 mr-3 flex-shrink-0">
            {website ? (
              <a
                href={website}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full h-full"
              >
                <Image
                  width={32}
                  height={32}
                  src={logo}
                  alt={`${company} logo`}
                  className="w-full h-full rounded-full object-cover border border-[var(--border)]"
                />
              </a>
            ) : (
              <Image width={32} height={32}
                src={logo}
                alt={`${company} logo`}
                className="w-full h-full rounded-full object-cover border border-[var(--border)]"
              />
            )}
          </div>
        )}

        <div className="min-w-0">
          <h3 className="text-base font-medium text-[var(--foreground)]">
            {website ? (
              <a
                href={website}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                {company}
              </a>
            ) : (
              company
            )}
          </h3>
          <p className="text-sm text-[var(--muted-foreground)] mb-4">
            {position}
          </p>
          <ul className="text-[0.9375rem] leading-relaxed text-[var(--foreground)] list-disc pl-4 marker:text-[var(--muted-foreground)]">
            {description.map((item, index) => (
              <li key={index} className="mb-2">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

// Collaboration logos component
const CollaborationLogos: React.FC = () => {
  const companies = [
    {
      name: "Vorld",
      logo: "/companies/synapx.jpg",
      website: "https://synapx.tech/",
      zIndex: 40,
    },
  ];

  return (
    <div className="mb-8">
      <p className="text-xs text-[var(--muted-foreground)] mb-3">
        also worked at
      </p>
      <div className="flex items-center">
        <div className="relative flex">
          {companies.map((company) => (
            <CompanyLogo
              key={company.name}
              src={company.logo}
              alt={`${company.name} logo`}
              href={company.website}
              zIndex={company.zIndex}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

const Work: React.FC = () => {
  // Work experience data structured in an array
  const workExperiences = [
    {
      company: "Beyond The Bytes",
      position: "Full Stack Engineer [Present]",
      logo: "/companies/beyond.png",
      website: "https://beyondthebytes.com.br/",
      description: [
        "Development and maintenance of front-end and back-end functionalities, with a focus on scalability and performance.",
        "Active participation in technical and design decisions, code organization, and evolution of the production database.",
      ],
    },
    {
      company: "Arete",
      position: "Design Engineer",
      logo: "/companies/arete.png",
      website: "https://www.ostudioarete.com.br/",
      description: [
        "Direct involvement in interface design, focusing on usability, visual consistency, and attention to small details.",
        <>
          Built{" "}
          <a href="https://www.ostudioarete.com.br" target="_blank" rel="noopener noreferrer" className="text-[var(--foreground)] underline decoration-dotted underline-offset-4">Arete&apos;s</a>{" "}
          own website as part of the studio&apos;s launch.
        </>,
      ],
    },
  ];

  return (
    <div className="py-8 px-4">
      <h2 className="text-xl font-medium mb-6 text-[var(--foreground)]">work</h2>
      <div className="max-w-2xl lg:max-w-[55%]">
        {workExperiences.map((work, index) => (
          <WorkExperienceItem
            key={index}
            company={work.company}
            position={work.position}
            logo={work.logo}
            website={work.website}
            description={work.description}
          />
        ))}
        <CollaborationLogos />
      </div>
    </div>
  );
};

export default Work;
