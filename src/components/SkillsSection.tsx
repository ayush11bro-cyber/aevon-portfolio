import React from "react";
import { motion } from "framer-motion";
import { Code2, Layers, Wrench } from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import { GlassGlowCard, GLASS_GRADIENTS } from "@/components/ui/glass-glow-card";

const categoryIcons = {
  programming: Code2,
  frontend: Layers,
  tools: Wrench,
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
          Languages, frontend technologies, and developer tools I work with—kept
          modular and editable in{" "}
          <code className="rounded bg-bg-secondary px-1.5 py-0.5 text-xs text-accent">
            portfolioData.ts
          </code>
          .
        </p>
      </motion.div>

      <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-14 lg:grid-cols-3">
        {portfolioData.skills.map((category, idx) => {
          const Icon = categoryIcons[category.icon];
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
                    <Icon className="h-5 w-5" />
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
                  {category.items.map((item) => (
                    <li
                      key={item.name}
                      className="rounded-xl border border-white/10 bg-bg-primary/55 p-3.5 backdrop-blur-sm transition-colors hover:border-white/25 hover:bg-bg-primary/70"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-heading text-sm font-semibold text-text-primary">
                          {item.name}
                        </span>
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-text-secondary">
                        {item.summary}
                      </p>
                    </li>
                  ))}
                </ul>
              </GlassGlowCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
