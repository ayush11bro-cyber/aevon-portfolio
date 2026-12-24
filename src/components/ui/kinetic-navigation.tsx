"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { Download } from "lucide-react";
import { cn } from "@/lib/utils";
import { portfolioData } from "@/data/portfolioData";

export interface KineticNavItem {
  label: string;
  to: string;
}

export interface KineticNavigationProps {
  items: KineticNavItem[];
  onOpenResumeModal?: () => void;
  className?: string;
}

const EASE_KINETIC = [0.65, 0.05, 0, 1] as const;

export const KineticNavigation: React.FC<KineticNavigationProps> = ({
  items,
  onOpenResumeModal,
  className,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const location = useLocation();

  // Close menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  // Close on Escape and lock body scroll while open
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  const handleResume = () => {
    setIsOpen(false);
    if (portfolioData.personal.resumeUrl) {
      window.open(
        portfolioData.personal.resumeUrl,
        "_blank",
        "noopener,noreferrer"
      );
    } else {
      onOpenResumeModal?.();
    }
  };

  return (
    <div className={cn("relative", className)}>
      {/* Kinetic Menu / Close Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        className={cn(
          "group relative z-[60] inline-flex h-10 items-center gap-3 overflow-hidden rounded-full px-4 text-sm font-medium transition-colors duration-300 focus:outline-none focus-visible:ring-1 focus-visible:ring-accent/50",
          isOpen
            ? "bg-accent/10 text-text-primary"
            : "bg-transparent text-text-primary"
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-accent/20 via-accent/10 to-transparent transition-opacity duration-300",
            isOpen ? "opacity-100" : "opacity-0 group-hover:opacity-100"
          )}
        />
        <div className="relative h-5 w-11 overflow-hidden text-left font-heading text-xs font-semibold uppercase tracking-wider">
          <motion.span
            animate={{ y: isOpen ? "-100%" : "0%" }}
            transition={{ duration: 0.35, ease: EASE_KINETIC }}
            className="absolute inset-0 flex items-center"
          >
            Menu
          </motion.span>
          <motion.span
            animate={{ y: isOpen ? "0%" : "100%" }}
            transition={{ duration: 0.35, ease: EASE_KINETIC }}
            className="absolute inset-0 flex items-center text-accent"
          >
            Close
          </motion.span>
        </div>

        {/* Two-line kinetic icon */}
        <span className="relative flex h-4 w-4 flex-col items-center justify-center">
          <motion.span
            animate={{
              rotate: isOpen ? 45 : 0,
              y: isOpen ? 0 : -3,
            }}
            transition={{ duration: 0.35, ease: EASE_KINETIC }}
            className="absolute h-0.5 w-4 rounded-full bg-current"
          />
          <motion.span
            animate={{
              rotate: isOpen ? -45 : 0,
              y: isOpen ? 0 : 3,
            }}
            transition={{ duration: 0.35, ease: EASE_KINETIC }}
            className="absolute h-0.5 w-4 rounded-full bg-current"
          />
        </span>
      </button>

      {/* Full-screen Kinetic Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden">
            {/* Backdrop fade */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            />

            {/* Drawer container (right-aligned, max-w-2xl on desktop, full width on mobile) */}
            <div className="fixed inset-y-0 right-0 w-full max-w-2xl">
              {/* Layer 1: Accent wipe panel */}
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: "0%" }}
                exit={{ x: "100%" }}
                transition={{
                  duration: 0.65,
                  ease: EASE_KINETIC,
                }}
                className="absolute inset-0 bg-accent"
              />

              {/* Layer 2: Secondary surface wipe panel */}
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: "0%" }}
                exit={{ x: "100%" }}
                transition={{
                  duration: 0.65,
                  delay: 0.06,
                  ease: EASE_KINETIC,
                }}
                className="absolute inset-0 bg-bg-secondary"
              />

              {/* Layer 3: Main navigation surface */}
              <motion.nav
                aria-label="Kinetic Navigation"
                initial={{ x: "100%" }}
                animate={{ x: "0%" }}
                exit={{ x: "100%" }}
                transition={{
                  duration: 0.65,
                  delay: 0.12,
                  ease: EASE_KINETIC,
                }}
                className="relative flex h-full w-full flex-col justify-between border-l border-border-subtle bg-bg-primary px-6 pb-8 pt-24 sm:px-12 sm:pb-12 sm:pt-28"
              >
                {/* Navigation List */}
                <ul className="flex flex-col">
                  {items.map((item, idx) => {
                    const isActive =
                      item.to === "/"
                        ? location.pathname === "/"
                        : location.pathname.startsWith(item.to);
                    const isHovered = hoveredIndex === idx;

                    return (
                      <motion.li
                        key={item.to}
                        initial={{ opacity: 0, y: 28 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 16 }}
                        transition={{
                          duration: 0.45,
                          delay: 0.22 + idx * 0.05,
                          ease: EASE_KINETIC,
                        }}
                        onMouseEnter={() => setHoveredIndex(idx)}
                        onMouseLeave={() => setHoveredIndex(null)}
                        className="relative"
                      >
                        <Link
                          to={item.to}
                          onClick={() => setIsOpen(false)}
                          className="group relative flex items-center justify-between overflow-hidden rounded-md px-3 py-2.5 sm:px-5 sm:py-3.5"
                        >
                          {/* Kinetic hover wipe bar */}
                          <motion.span
                            aria-hidden="true"
                            initial={false}
                            animate={{
                              scaleX: isHovered ? 1 : 0,
                              opacity: isHovered ? 1 : 0,
                            }}
                            transition={{
                              duration: 0.35,
                              ease: EASE_KINETIC,
                            }}
                            style={{ originX: 0 }}
                            className="absolute inset-0 -z-0 bg-text-primary"
                          />

                          {/* Kinetic rolling label */}
                          <div className="relative z-10 overflow-hidden font-heading text-4xl font-bold uppercase tracking-tight sm:text-6xl">
                            <motion.span
                              animate={{
                                y: isHovered ? "-105%" : "0%",
                              }}
                              transition={{
                                duration: 0.35,
                                ease: EASE_KINETIC,
                              }}
                              className={cn(
                                "block transition-colors",
                                isActive
                                  ? "text-accent"
                                  : "text-text-primary"
                              )}
                            >
                              {item.label}
                            </motion.span>
                            <motion.span
                              aria-hidden="true"
                              animate={{
                                y: isHovered ? "0%" : "105%",
                              }}
                              transition={{
                                duration: 0.35,
                                ease: EASE_KINETIC,
                              }}
                              className="absolute inset-0 block text-bg-primary"
                            >
                              {item.label}
                            </motion.span>
                          </div>

                          {/* Index number */}
                          <span
                            className={cn(
                              "relative z-10 font-heading text-xs font-semibold tracking-widest transition-colors duration-300 sm:text-sm",
                              isHovered
                                ? "text-bg-primary"
                                : isActive
                                  ? "text-accent"
                                  : "text-text-secondary"
                            )}
                          >
                            0{idx + 1}
                          </span>
                        </Link>
                      </motion.li>
                    );
                  })}
                </ul>

                {/* Footer inside drawer */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.45,
                    ease: EASE_KINETIC,
                  }}
                  className="flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-6"
                >
                  <div>
                    <p className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                      {portfolioData.brand.name}
                    </p>
                    <p className="mt-1 text-xs text-text-secondary">
                      {portfolioData.brand.tagline}
                    </p>
                  </div>

                  {onOpenResumeModal && (
                    <button
                      type="button"
                      onClick={handleResume}
                      className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-bg-primary transition-colors hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <Download className="h-4 w-4" />
                      <span>Resume</span>
                    </button>
                  )}
                </motion.div>
              </motion.nav>
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
