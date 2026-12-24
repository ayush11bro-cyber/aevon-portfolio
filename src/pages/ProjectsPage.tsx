import React from "react";
import { PageTransition } from "../components/PageTransition";
import { ProjectsSection } from "../components/ProjectsSection";

export const ProjectsPage: React.FC = () => {
  return (
    <PageTransition>
      <div className="border-b border-border-subtle bg-editorial-grid py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="font-heading text-xs font-semibold uppercase tracking-[0.22em] text-accent">
            AEVON / Archive
          </p>
          <h1 className="mt-2 font-heading text-4xl font-bold tracking-tight text-text-primary sm:text-5xl">
            Selected Works
          </h1>
          <p className="mt-3 max-w-2xl text-base text-text-secondary">
            A curated collection of software, C programming, and frontend
            projects. Filter by technology or open any card for full details.
          </p>
        </div>
      </div>

      <ProjectsSection showFilter />
    </PageTransition>
  );
};
