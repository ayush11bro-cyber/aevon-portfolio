import React from "react";
import { PageTransition } from "../components/PageTransition";
import { AboutSection } from "../components/AboutSection";
import { JourneySection } from "../components/JourneySection";

export const AboutPage: React.FC = () => {
  return (
    <PageTransition>
      <div className="border-b border-border-subtle bg-editorial-grid py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="font-heading text-xs font-semibold uppercase tracking-[0.22em] text-accent">
            AEVON / Profile
          </p>
          <h1 className="mt-2 font-heading text-4xl font-bold tracking-tight text-text-primary sm:text-5xl">
            About & Learning Journey
          </h1>
          <p className="mt-3 max-w-2xl text-base text-text-secondary">
            Background, core interests, and the timeline of skills and projects
            shaping my path as a developer.
          </p>
        </div>
      </div>

      <div className="border-b border-border-subtle">
        <AboutSection />
      </div>
      <JourneySection />
    </PageTransition>
  );
};
