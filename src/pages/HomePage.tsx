import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Hero } from "../components/Hero";
import { AboutSection } from "../components/AboutSection";
import { ProjectsSection } from "../components/ProjectsSection";
import { SkillsSection } from "../components/SkillsSection";
import { JourneySection } from "../components/JourneySection";
import { ContactSection } from "../components/ContactSection";
import { PageTransition } from "../components/PageTransition";

interface HomePageProps {
  onOpenResumeModal: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onOpenResumeModal }) => {
  return (
    <PageTransition>
      <Hero onOpenResumeModal={onOpenResumeModal} />

      <div className="border-b border-border-subtle">
        <AboutSection />
        <div className="mx-auto max-w-6xl px-4 pb-12 sm:px-6 lg:px-8">
          <Link
            to="/about"
            className="inline-flex items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
          >
            <span>Read full About & Journey page</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <div className="border-b border-border-subtle">
        <ProjectsSection />
        <div className="mx-auto max-w-6xl px-4 pb-12 sm:px-6 lg:px-8">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
          >
            <span>Explore filterable Projects gallery</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <div className="border-b border-border-subtle">
        <SkillsSection />
      </div>

      <div className="border-b border-border-subtle">
        <JourneySection />
      </div>

      <ContactSection />
    </PageTransition>
  );
};
