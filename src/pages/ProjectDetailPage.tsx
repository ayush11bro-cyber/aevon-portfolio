import React from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ExternalLink,
  FolderGit2,
  Github,
  Info,
} from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import { PageTransition } from "../components/PageTransition";

export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = portfolioData.projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <PageTransition>
        <div className="mx-auto max-w-4xl px-4 py-24 text-center sm:px-6">
          <h1 className="font-heading text-3xl font-bold text-text-primary">
            Project Not Found
          </h1>
          <p className="mt-3 text-text-secondary">
            The project you are looking for does not exist in{" "}
            <code className="text-accent">portfolioData.ts</code>.
          </p>
          <Link
            to="/projects"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-bg-primary hover:bg-accent-hover"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Projects</span>
          </Link>
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <article className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-text-secondary transition-colors hover:text-accent"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Selected Works</span>
        </Link>

        <div className="mt-8">
          <span className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            {project.index} / {project.category}
          </span>
          <h1 className="mt-2 font-heading text-4xl font-bold tracking-tight text-text-primary sm:text-5xl">
            {project.name}
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-text-secondary">
            {project.fullDescription}
          </p>
        </div>

        <div className="mt-10 overflow-hidden rounded-2xl border border-border-subtle bg-bg-secondary">
          {project.screenshotUrl ? (
            <img
              src={project.screenshotUrl}
              alt={`${project.name} screenshot`}
              className="aspect-[16/9] w-full object-cover"
            />
          ) : (
            <div className="flex aspect-[16/9] flex-col items-center justify-center bg-editorial-grid p-8 text-center">
              <FolderGit2 className="h-10 w-10 text-accent" />
              <p className="mt-3 font-heading text-lg font-semibold text-text-primary">
                {project.name} — Screenshot Placeholder
              </p>
              <p className="mt-1 max-w-md text-xs text-text-secondary">
                {project.statusNote}
              </p>
            </div>
          )}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="rounded-2xl border border-border-subtle bg-bg-secondary p-6 md:col-span-7">
            <h2 className="font-heading text-xl font-bold text-text-primary">
              Key Highlights
            </h2>
            <ul className="mt-4 space-y-3">
              {project.highlights.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm leading-relaxed text-text-secondary"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4 md:col-span-5">
            <div className="rounded-2xl border border-border-subtle bg-bg-secondary p-6">
              <h2 className="font-heading text-lg font-bold text-text-primary">
                Technology Stack
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-border-subtle bg-bg-primary px-3 py-1.5 text-xs font-medium text-text-primary"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-border-subtle bg-bg-secondary p-6">
              <h2 className="font-heading text-lg font-bold text-text-primary">
                Project Links
              </h2>

              <div className="mt-4 space-y-3">
                {project.liveDemoUrl ? (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-bg-primary hover:bg-accent-hover"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Open Live Demo</span>
                  </a>
                ) : (
                  <div className="flex items-center gap-2 rounded-xl border border-border-subtle bg-bg-primary p-3 text-xs text-text-secondary">
                    <Info className="h-4 w-4 shrink-0 text-accent" />
                    <span>Live Demo URL not configured yet.</span>
                  </div>
                )}

                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-border-subtle bg-bg-primary px-4 py-2.5 text-sm font-semibold text-text-primary hover:border-accent"
                  >
                    <Github className="h-4 w-4" />
                    <span>View GitHub Repository</span>
                  </a>
                ) : (
                  <div className="flex items-center gap-2 rounded-xl border border-border-subtle bg-bg-primary p-3 text-xs text-text-secondary">
                    <Info className="h-4 w-4 shrink-0 text-accent" />
                    <span>GitHub repository URL not configured yet.</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </article>
    </PageTransition>
  );
};
