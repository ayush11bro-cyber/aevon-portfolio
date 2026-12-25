import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, FolderGit2, Github } from "lucide-react";
import { Project } from "../types/portfolio";
import { GlassGlowCard, GLASS_GRADIENTS } from "@/components/ui/glass-glow-card";

interface ProjectCardProps {
  project: Project;
  index?: number;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  index = 0,
}) => {
  const gradient = GLASS_GRADIENTS[index % GLASS_GRADIENTS.length];
  const [imgError, setImgError] = useState(false);
  const hasScreenshot = Boolean(project.screenshotUrl) && !imgError;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="h-full"
    >
      <GlassGlowCard
        gradientFrom={gradient.from}
        gradientTo={gradient.to}
        subtleDarkGlow
        innerClassName="dark:bg-bg-secondary dark:group-hover:bg-bg-secondary"
      >
        <Link
          to={`/projects/${project.slug}`}
          className="relative block aspect-[16/10] overflow-hidden border-b border-border-subtle/80 bg-bg-primary/75 dark:border-white/15 dark:bg-[#0d0d13]/70"
        >
        {hasScreenshot ? (
          <img
            src={project.screenshotUrl!}
            alt={`${project.name} preview`}
            loading="lazy"
            decoding="async"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col justify-between bg-editorial-grid p-5 transition-transform duration-500 ease-out group-hover:scale-[1.03]">
            <div className="flex items-center justify-between">
              <span className="font-heading text-xs font-semibold tracking-widest text-accent dark:text-violet-300">
                {project.index} / {project.category.toUpperCase()}
              </span>
              <FolderGit2 className="h-4 w-4 text-zinc-600 transition-colors group-hover:text-accent dark:text-zinc-200" />
            </div>

            <div className="my-auto py-3">
              <p className="font-heading text-2xl font-bold tracking-tight text-zinc-950 dark:text-white dark:drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)]">
                {project.name}
              </p>
              <p className="mt-1 line-clamp-2 text-xs font-medium text-zinc-700 dark:text-zinc-200/95">
                {project.statusNote}
              </p>
            </div>

            <div className="flex items-center justify-between text-xs font-medium text-zinc-700 dark:text-zinc-200">
              <span>Explore case study</span>
              <ArrowUpRight className="h-4 w-4 text-accent transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </div>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-accent dark:text-violet-300">
              {project.category}
            </span>
            <h3 className="mt-1 font-heading text-xl font-bold text-zinc-950 dark:text-white dark:drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)]">
              <Link
                to={`/projects/${project.slug}`}
                className="transition-colors hover:text-accent"
              >
                {project.name}
              </Link>
            </h3>
          </div>
          <Link
            to={`/projects/${project.slug}`}
            aria-label={`View ${project.name} case study`}
            className="rounded-lg border border-border-subtle bg-bg-primary/70 p-2 text-zinc-700 transition-colors hover:border-accent hover:text-accent dark:border-white/15 dark:bg-[#0d0d13]/70 dark:text-zinc-200"
          >
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-700 dark:text-zinc-100/90 dark:drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]">
          {project.shortDescription}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-border-subtle bg-bg-primary/80 px-2.5 py-1 text-xs font-medium text-zinc-800 dark:border-white/15 dark:bg-[#0d0d13]/75 dark:text-zinc-100"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-border-subtle/80 pt-4 dark:border-white/15">
          {project.liveDemoUrl && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-accent px-3 py-2 text-xs font-semibold text-bg-primary transition-colors hover:bg-accent-hover"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Live Demo</span>
            </a>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-border-subtle bg-bg-primary px-3 py-2 text-xs font-semibold text-text-primary transition-colors hover:border-accent hover:text-accent"
            >
              <Github className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
          )}

          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-border-subtle bg-bg-primary px-3 py-2 text-xs font-medium text-text-primary transition-colors hover:border-accent hover:text-accent"
          >
            <span>Details</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
      </GlassGlowCard>
    </motion.article>
  );
};
