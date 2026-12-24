import React from "react";
import { motion } from "framer-motion";
import { Compass, GraduationCap, Sparkles } from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import { GlowingEffect, GLOW_PALETTE } from "@/components/ui/glowing-effect";

const cardIconMap = {
  education: GraduationCap,
  focus: Compass,
  interests: Sparkles,
};

export const AboutSection: React.FC = () => {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
      >
        <p className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-accent">
          01 / About
        </p>
        <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
          {portfolioData.about.heading}
        </h2>
      </motion.div>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="space-y-5 text-base leading-relaxed text-text-secondary lg:col-span-7"
        >
          {portfolioData.about.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
          {portfolioData.about.cards.map((card, idx) => {
            const Icon = cardIconMap[card.icon];
            return (
              <motion.article
                key={card.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="group relative rounded-xl border border-border-subtle bg-bg-secondary p-5 transition-colors hover:border-accent/60"
              >
                <GlowingEffect color={GLOW_PALETTE[0]} />
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-bg-primary text-accent transition-colors group-hover:border-accent/50">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-text-secondary">
                      {card.title}
                    </p>
                    <h3 className="mt-0.5 font-heading text-base font-semibold text-text-primary">
                      {card.value}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-text-secondary">
                      {card.detail}
                    </p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
