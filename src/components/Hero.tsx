import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  UserRound,
} from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import { AevonLogo } from "./AevonLogo";
import { RollingText } from "./RollingText";

interface HeroProps {
  onOpenResumeModal: () => void;
}

const iconMap = {
  github: Github,
  linkedin: Linkedin,
  email: Mail,
};

export const Hero: React.FC<HeroProps> = ({ onOpenResumeModal }) => {
  const handleResume = () => {
    if (portfolioData.personal.resumeUrl) {
      window.open(
        portfolioData.personal.resumeUrl,
        "_blank",
        "noopener,noreferrer"
      );
    } else {
      onOpenResumeModal();
    }
  };

  return (
    <section className="relative overflow-hidden border-b border-border-subtle bg-editorial-grid">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 -top-24 opacity-[0.045]"
      >
        <AevonLogo size={420} duration={48} />
      </div>

      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-border-subtle bg-bg-secondary px-3.5 py-1.5 text-xs font-medium text-text-secondary"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              <span>{portfolioData.personal.availability}</span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="font-heading text-xs font-semibold uppercase tracking-[0.22em] text-accent sm:text-sm"
            >
              {portfolioData.personal.roleTag}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14 }}
              className="mt-4 font-heading text-4xl font-bold tracking-tight text-text-primary sm:text-5xl lg:text-6xl lg:leading-[1.08]"
            >
              {portfolioData.personal.headline}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="mt-6 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg"
            >
              {portfolioData.personal.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <Link
                to="/projects"
                className="group inline-flex items-center gap-2.5 rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-bg-primary transition-all hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary"
              >
                <RollingText text="Explore My Work" />
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>

              <button
                type="button"
                onClick={handleResume}
                className="group inline-flex items-center gap-2.5 rounded-xl border border-border-subtle bg-bg-secondary px-6 py-3.5 text-sm font-semibold text-text-primary transition-all hover:border-accent hover:bg-accent/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <Download className="h-4 w-4 text-accent transition-transform duration-200 group-hover:translate-y-0.5" />
                <RollingText text="Download Resume" />
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.36 }}
              className="mt-10 flex items-center gap-3"
            >
              <span className="text-xs font-medium uppercase tracking-widest text-text-secondary">
                Connect
              </span>
              <span className="h-px w-8 bg-border-subtle" />
              <div className="flex items-center gap-2.5">
                {portfolioData.socials.map((social) => {
                  const Icon = iconMap[social.id];
                  return (
                    <a
                      key={social.id}
                      href={social.href}
                      target={social.id === "email" ? undefined : "_blank"}
                      rel={
                        social.id === "email"
                          ? undefined
                          : "noopener noreferrer"
                      }
                      aria-label={
                        social.isConfigured
                          ? social.label
                          : `${social.label} (Placeholder link — edit in portfolioData.ts)`
                      }
                      title={
                        social.isConfigured
                          ? social.handle
                          : `${social.handle} (Editable placeholder)`
                      }
                      className="flex h-10 w-10 items-center justify-center rounded-lg border border-border-subtle bg-bg-secondary text-text-secondary transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-sm lg:ml-auto">
              <div
                aria-hidden="true"
                className="absolute -bottom-3 -right-3 h-full w-full rounded-2xl border border-accent/35"
              />

              <div className="relative overflow-hidden rounded-2xl border border-border-subtle bg-bg-secondary p-4 shadow-card">
                <div className="relative aspect-[4/4.4] w-full overflow-hidden rounded-xl border border-border-subtle bg-bg-primary">
                  {portfolioData.personal.profileImageUrl ? (
                    <img
                      src={portfolioData.personal.profileImageUrl}
                      alt={portfolioData.personal.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-between p-6 text-center">
                      <div className="flex w-full items-center justify-between text-[11px] font-medium uppercase tracking-widest text-text-secondary">
                        <span>Profile</span>
                        <AevonLogo size={20} duration={10} />
                      </div>

                      <div className="flex flex-col items-center">
                        <div className="flex h-24 w-24 items-center justify-center rounded-full border border-border-subtle bg-bg-secondary text-accent">
                          <UserRound className="h-10 w-10" />
                        </div>
                        <p className="mt-4 font-heading text-base font-semibold text-text-primary">
                          {portfolioData.personal.name}
                        </p>
                        <p className="mt-1 max-w-[220px] text-xs leading-relaxed text-text-secondary">
                          Editable profile image placeholder. Set{" "}
                          <code className="rounded bg-bg-secondary px-1 py-0.5 text-accent">
                            profileImageUrl
                          </code>{" "}
                          in{" "}
                          <code className="rounded bg-bg-secondary px-1 py-0.5 text-text-primary">
                            portfolioData.ts
                          </code>
                          .
                        </p>
                      </div>

                      <div className="flex w-full items-center justify-between border-t border-border-subtle pt-3 text-xs text-text-secondary">
                        <span>{portfolioData.personal.location}</span>
                        <span className="font-heading text-accent">AEVON</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
