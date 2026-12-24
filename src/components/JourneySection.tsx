import React from "react";
import { motion } from "framer-motion";
import { portfolioData } from "../data/portfolioData";
import { Hero as JourneyHero } from "@/components/ui/hero";
import { GlowingEffect, GLOW_PALETTE } from "@/components/ui/glowing-effect";

export const JourneySection: React.FC = () => {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6 sm:pb-20 lg:px-8">
      <JourneyHero
        className="min-h-[52vh] rounded-2xl border border-border-subtle"
        title="My Journey."
        subtitle="An editable timeline tracking education, learning milestones, and technical projects."
        titleClassName="font-heading text-4xl sm:text-5xl md:text-6xl font-bold"
        subtitleClassName="text-base sm:text-lg max-w-2xl"
        actions={[
          {
            label: "Explore Timeline",
            href: "#journey-timeline",
            variant: "default",
          },
          {
            label: "View Projects",
            href: "/projects",
            variant: "outline",
          },
        ]}
        actionsClassName="mt-4"
      />

      <div id="journey-timeline" className="relative mt-12 scroll-mt-24 pl-6 sm:pl-8">
        <div
          aria-hidden="true"
          className="absolute bottom-2 left-2.5 top-2 w-px bg-border-subtle sm:left-3.5"
        />

        <div className="space-y-8">
          {portfolioData.journey.map((entry, idx) => (
            <motion.article
              key={entry.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="relative rounded-2xl border border-border-subtle bg-bg-secondary p-6 transition-colors hover:border-accent/60"
            >
              <GlowingEffect color={GLOW_PALETTE[3]} />
              <span
                aria-hidden="true"
                className="absolute -left-[22px] top-7 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-accent bg-bg-primary sm:-left-[26px]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              </span>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-heading text-xs font-semibold uppercase tracking-wider text-accent">
                  {entry.period}
                </span>
                <span className="rounded-md border border-border-subtle bg-bg-primary px-2.5 py-0.5 text-xs font-medium text-text-secondary">
                  {entry.tag}
                </span>
              </div>

              <h3 className="mt-3 font-heading text-xl font-bold text-text-primary">
                {entry.title}
              </h3>
              <p className="mt-0.5 text-sm font-medium text-text-secondary">
                {entry.subtitle}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                {entry.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
