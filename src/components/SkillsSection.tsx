import React from "react";
import { motion } from "framer-motion";
import {
  Atom,
  Braces,
  Code2,
  Cpu,
  FileCode2,
  FileType2,
  GitBranch,
  Github,
  Layers,
  Palette,
  Sparkles,
  TerminalSquare,
  Wind,
  Wrench,
} from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import { GlassGlowCard, GLASS_GRADIENTS } from "@/components/ui/glass-glow-card";
import type { SkillItem } from "../types/portfolio";

const categoryIcons = {
  programming: Code2,
  frontend: Layers,
  styling: Palette,
  tools: Wrench,
};

const skillIcons: Record<SkillItem["icon"], React.ComponentType<{ className?: string }>> = {
  c: Cpu,
  javascript: Braces,
  typescript: FileType2,
  html: FileCode2,
  react: Atom,
  css: Palette,
  tailwind: Wind,
  framer: Sparkles,
  git: GitBranch,
  github: Github,
  vscode: TerminalSquare,
};

export const SkillsSection: React.FC = () => {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
      >
        <p className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-accent">
          03 / Skills
        </p>
        <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
          My Technical Arsenal.
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-text-secondary sm:text-base">
          Languages, frontend frameworks, styling systems, and developer tools I
          use to build reliable software.
        </p>
      </motion.div>

      <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2">
        {portfolioData.skills.map((category, idx) => {
          const CategoryIcon = categoryIcons[category.icon];
          const gradient = GLASS_GRADIENTS[idx % GLASS_GRADIENTS.length];
          return (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="h-full"
            >
              <GlassGlowCard
                gradientFrom={gradient.from}
                gradientTo={gradient.to}
                innerClassName="p-6"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-bg-primary/65 text-accent backdrop-blur-sm">
                    <CategoryIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-bold text-text-primary">
                      {category.title}
                    </h3>
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                  {category.description}
                </p>

                <ul className="mt-6 space-y-3 border-t border-white/10 pt-5">
                  {category.items.map((item) => {
                    const TechIcon = skillIcons[item.icon] ?? Code2;
                    return (
                      <li
                        key={item.name}
                        className="flex items-start gap-3 rounded-xl border border-white/10 bg-bg-primary/55 p-3.5 backdrop-blur-sm transition-colors hover:border-white/25 hover:bg-bg-primary/70"
                      >
                        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-bg-secondary text-accent">
                          <TechIcon className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <span className="font-heading text-sm font-semibold text-text-primary">
                            {item.name}
                          </span>
                          <p className="mt-0.5 text-xs leading-relaxed text-text-secondary">
                            {item.summary}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </GlassGlowCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
