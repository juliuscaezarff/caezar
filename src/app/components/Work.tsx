"use client";
import React from "react";
import Image from "next/image";

interface WorkExperienceProps {
  company: string;
  position: string;
  description: React.ReactNode[];
  logo?: string;
  website?: string;
}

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
          <h3 className="text-base font-normal text-[var(--muted-foreground)]">
            {website ? (
              <a
                href={website}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-dotted underline-offset-3"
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
          <ul className="text-[0.9375rem] leading-relaxed text-[var(--muted-foreground)] list-disc pl-4 marker:text-[var(--muted-foreground)]">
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
    { name: "Arete", logo: "/companies/arete.png", website: "https://www.ostudioarete.com.br/" },
    { name: "Synapx", logo: "/companies/synapx.jpg", website: "https://synapx.tech/" },
  ];

  return (
    <div className="mb-8">
      <p className="text-xs text-[var(--muted-foreground)] mb-3">also worked at</p>
      <div className="flex items-center gap-2">
        {companies.map((company) => (
          <a key={company.name} href={company.website} target="_blank" rel="noopener noreferrer" aria-label={company.name} title={company.name} className="block size-8 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4">
            <Image src={company.logo} alt="" width={32} height={32} className="size-full rounded-full object-cover border border-[var(--border)]" />
          </a>
        ))}
      </div>
    </div>
  );
};

const Work: React.FC = () => {
  // Work experience data structured in an array
  const workExperiences = [
    {
      company: "Courtline",
      position: "Founding Engineer [Present]",
      logo: "/companies/courtline.jpeg",
      website: "https://courtline.io/",
      description: [
        "Building a platform that brings together players, clubs, and matches for racquet sports.",
      ],
    },
    {
      company: "Beyond The Bytes",
      position: "Full Stack Engineer",
      logo: "/companies/beyond.png",
      website: "https://beyondthebytes.com.br/",
      description: [
        "Development and maintenance of front-end and back-end functionalities, with a focus on scalability and performance.",
        "Active participation in technical and design decisions, code organization, and evolution of the production database.",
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
