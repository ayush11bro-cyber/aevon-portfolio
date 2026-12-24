import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { portfolioData } from "../data/portfolioData";
import { ProjectCard } from "./ProjectCard";

interface ProjectsSectionProps {
  showFilter?: boolean;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  showFilter = false,
}) => {
  const [selectedTech, setSelectedTech] = useState<string>("All");

  const filterOptions = useMemo(() => {
    const unique = new Set<string>();
    portfolioData.projects.forEach((p) =>
      p.techStack.forEach((t) => unique.add(t))
    );
    return ["All", ...Array.from(unique)];
  }, []);

  const filteredProjects = useMemo(() => {
    if (selectedTech === "All") return portfolioData.projects;
    return portfolioData.projects.filter((project) =>
      project.techStack.includes(selectedTech)
    );
  }, [selectedTech]);

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
        >
          <p className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            02 / Projects
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
            Selected Works.
          </h2>
        </motion.div>

        {showFilter && (
          <div className="flex flex-wrap gap-2">
            {filterOptions.map((option) => {
              const active = selectedTech === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setSelectedTech(option)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "border-accent bg-accent/15 text-accent"
                      : "border-border-subtle bg-bg-secondary text-text-secondary hover:border-accent/50 hover:text-text-primary"
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} index={index} />
        ))}
      </div>
    </section>
  );
};
