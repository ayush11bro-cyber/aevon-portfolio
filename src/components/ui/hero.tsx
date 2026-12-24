"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Button, type ButtonProps } from "@/components/ui/button";

export interface HeroAction {
  label: string;
  href: string;
  variant?: ButtonProps["variant"];
}

export interface HeroProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  gradient?: boolean;
  blur?: boolean;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  actions?: HeroAction[];
  titleClassName?: string;
  subtitleClassName?: string;
  actionsClassName?: string;
}

const Hero = React.forwardRef<HTMLElement, HeroProps>(
  (
    {
      className,
      gradient = true,
      blur = true,
      title,
      subtitle,
      actions,
      titleClassName,
      subtitleClassName,
      actionsClassName,
      ...props
    },
    ref
  ) => {
    return (
      <section
        ref={ref}
        className={cn(
          "relative z-0 flex min-h-[80vh] w-full flex-col items-center justify-center overflow-hidden rounded-md bg-background",
          className
        )}
        {...props}
      >
        {gradient && (
          <div className="absolute top-0 isolate z-0 flex w-full flex-1 items-start justify-center">
            {blur && (
              <div className="absolute top-0 z-50 h-48 w-full bg-transparent opacity-10 backdrop-blur-md" />
            )}

            {/* Main glow */}
            <motion.div
              initial={{ opacity: 0.2, scale: 0.9 }}
              whileInView={{ opacity: 0.35, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ ease: "easeInOut", duration: 0.8 }}
              className="absolute inset-auto top-2 z-30 h-44 w-[32rem] rounded-full bg-primary opacity-35 blur-3xl"
            />

            {/* Lamp effect */}
            <motion.div
              initial={{ width: "10rem", opacity: 0.2 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ ease: "easeInOut", delay: 0.15, duration: 0.8 }}
              whileInView={{ width: "20rem", opacity: 0.35 }}
              className="absolute top-0 z-30 h-40 rounded-full bg-primary blur-2xl"
            />

            {/* Top line */}
            <motion.div
              initial={{ width: "15rem", opacity: 0.8 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ ease: "easeInOut", delay: 0.15, duration: 0.8 }}
              whileInView={{ width: "34rem", opacity: 1 }}
              className="absolute inset-auto top-0 z-50 h-[3px] rounded-full bg-primary shadow-[0_0_15px_3px_rgb(var(--accent-rgb)/0.35),0_0_35px_8px_rgb(var(--accent-rgb)/0.2)]"
            />

            {/* Left gradient cone */}
            <motion.div
              initial={{ opacity: 0.2, width: "16rem" }}
              whileInView={{ opacity: 0.4, width: "34rem" }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                delay: 0.15,
                duration: 0.8,
                ease: "easeInOut",
              }}
              style={{
                backgroundImage:
                  "conic-gradient(var(--conic-position), var(--tw-gradient-stops))",
              }}
              className="bg-gradient-conic absolute inset-auto right-1/2 top-0 h-64 w-[34rem] overflow-visible from-primary via-primary/20 to-transparent [--conic-position:from_70deg_at_center_top]"
            >
              <div className="absolute bottom-0 left-0 z-20 h-40 w-[100%] bg-background [mask-image:linear-gradient(to_top,white,transparent)]" />
              <div className="absolute bottom-0 left-0 z-20 h-[100%] w-40 bg-background [mask-image:linear-gradient(to_right,white,transparent)]" />
            </motion.div>

            {/* Right gradient cone */}
            <motion.div
              initial={{ opacity: 0.2, width: "16rem" }}
              whileInView={{ opacity: 0.4, width: "34rem" }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                delay: 0.15,
                duration: 0.8,
                ease: "easeInOut",
              }}
              style={{
                backgroundImage:
                  "conic-gradient(var(--conic-position), var(--tw-gradient-stops))",
              }}
              className="bg-gradient-conic absolute inset-auto left-1/2 top-0 h-64 w-[34rem] from-transparent via-primary/20 to-primary [--conic-position:from_290deg_at_center_top]"
            >
              <div className="absolute bottom-0 right-0 z-20 h-[100%] w-40 bg-background [mask-image:linear-gradient(to_left,white,transparent)]" />
              <div className="absolute bottom-0 right-0 z-20 h-40 w-[100%] bg-background [mask-image:linear-gradient(to_top,white,transparent)]" />
            </motion.div>
          </div>
        )}

        <motion.div
          initial={{ y: 60, opacity: 0.5 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ ease: "easeInOut", delay: 0.2, duration: 0.8 }}
          whileInView={{ y: 0, opacity: 1 }}
          className="container relative z-50 flex flex-1 flex-col justify-center gap-4 px-5 pt-24 pb-12 md:px-10"
        >
          <div className="flex flex-col items-center space-y-4 text-center">
            <h1
              className={cn(
                "text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl",
                titleClassName
              )}
            >
              {title}
            </h1>
            {subtitle && (
              <p
                className={cn(
                  "text-xl text-muted-foreground",
                  subtitleClassName
                )}
              >
                {subtitle}
              </p>
            )}
            {actions && actions.length > 0 && (
              <div className={cn("flex flex-wrap justify-center gap-4", actionsClassName)}>
                {actions.map((action, index) => {
                  const isExternalOrHash =
                    action.href.startsWith("#") ||
                    action.href.startsWith("http");

                  return (
                    <Button
                      key={index}
                      variant={action.variant || "default"}
                      asChild
                    >
                      {isExternalOrHash ? (
                        <a href={action.href}>{action.label}</a>
                      ) : (
                        <Link to={action.href}>{action.label}</Link>
                      )}
                    </Button>
                  );
                })}
              </div>
            )}
          </div>
        </motion.div>
      </section>
    );
  }
);
Hero.displayName = "Hero";

export { Hero };
