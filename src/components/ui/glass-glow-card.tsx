import React from "react";
import { cn } from "@/lib/utils";

export const GLASS_GRADIENTS = [
  { from: "#ffbc00", to: "#ff0058" }, // Amber -> Pink/Red
  { from: "#03a9f4", to: "#ff0058" }, // Sky Blue -> Pink/Magenta
  { from: "#4dff03", to: "#00d0ff" }, // Neon Green -> Cyan
] as const;

export interface GlassGlowCardProps {
  children: React.ReactNode;
  gradientFrom?: string;
  gradientTo?: string;
  className?: string;
  innerClassName?: string;
  subtleDarkGlow?: boolean;
}

export const GlassGlowCard: React.FC<GlassGlowCardProps> = ({
  children,
  gradientFrom = GLASS_GRADIENTS[0].from,
  gradientTo = GLASS_GRADIENTS[0].to,
  className,
  innerClassName,
  subtleDarkGlow = false,
}) => {
  const gradientStyle: React.CSSProperties = {
    background: `linear-gradient(315deg, ${gradientFrom}, ${gradientTo})`,
  };

  return (
    <div className={cn("group relative flex h-full flex-col", className)}>
      {/* Sharp skewed gradient ribbon behind card */}
      <span
        aria-hidden="true"
        style={gradientStyle}
        className={cn(
          "pointer-events-none absolute -inset-y-3 left-[16%] z-0 w-[52%] skew-x-[12deg] rounded-xl opacity-55 transition-all duration-500 ease-out group-hover:left-[18px] group-hover:w-[calc(100%-36px)] group-hover:skew-x-0 group-hover:opacity-70",
          subtleDarkGlow
            ? "dark:opacity-25 dark:group-hover:opacity-35"
            : "dark:opacity-75 dark:group-hover:opacity-85"
        )}
      />

      {/* Blurred ambient glow ribbon matching the sharp ribbon */}
      <span
        aria-hidden="true"
        style={gradientStyle}
        className={cn(
          "pointer-events-none absolute -inset-y-3 left-[16%] z-0 w-[52%] skew-x-[12deg] rounded-xl opacity-45 blur-[28px] transition-all duration-500 ease-out group-hover:left-[18px] group-hover:w-[calc(100%-36px)] group-hover:skew-x-0 group-hover:opacity-65",
          subtleDarkGlow
            ? "dark:opacity-15 dark:group-hover:opacity-25"
            : "dark:opacity-65 dark:group-hover:opacity-80"
        )}
      />

      {/* Floating translucent glass square — top left */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-10 -top-6 z-20 h-14 w-14 rounded-xl border border-black/10 bg-white/40 opacity-0 shadow-lg backdrop-blur-md transition-all duration-500 ease-out group-hover:-top-8 group-hover:left-6 group-hover:opacity-100 dark:border-white/20 dark:bg-white/10"
      />

      {/* Floating translucent glass square — bottom right */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-6 right-10 z-20 h-14 w-14 rounded-xl border border-black/10 bg-white/40 opacity-0 shadow-lg backdrop-blur-md transition-all duration-500 ease-out group-hover:-bottom-8 group-hover:right-6 group-hover:opacity-100 dark:border-white/20 dark:bg-white/10"
      />

      {/* Frosted glass card surface */}
      <div
        className={cn(
          "relative z-10 flex h-full flex-col overflow-hidden rounded-2xl border border-border-subtle/90 bg-bg-secondary/80 shadow-[0_12px_36px_-12px_rgba(0,0,0,0.45)] backdrop-blur-xl transition-all duration-500 ease-out group-hover:-translate-y-1 group-hover:border-accent/40 group-hover:bg-bg-secondary/75 dark:border-white/15 dark:bg-[#12121a]/75 dark:group-hover:border-white/30 dark:group-hover:bg-[#12121a]/70",
          innerClassName
        )}
      >
        {children}
      </div>
    </div>
  );
};
