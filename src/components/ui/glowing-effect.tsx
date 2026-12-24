import React, { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

export interface GlowingEffectProps {
  className?: string;
  proximity?: number;
  spread?: number;
  /** Space-separated RGB channels, e.g. "244 114 182". Defaults to --accent-rgb. */
  color?: string;
}

export const GLOW_PALETTE = [
  "167 139 250", // violet
  "244 114 182", // pink
  "56 189 248",  // sky cyan
  "251 146 60",  // amber orange
  "52 211 153",  // emerald
  "251 113 133", // rose
  "129 140 248", // indigo
] as const;

export const GlowingEffect: React.FC<GlowingEffectProps> = ({
  className,
  proximity = 120,
  spread = 240,
  color,
}) => {
  const overlayRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = overlayRef.current;
    const parent = el?.parentElement;
    if (!el || !parent) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    let rafId = 0;
    let lastX = -9999;
    let lastY = -9999;

    const update = () => {
      rafId = 0;
      const rect = parent.getBoundingClientRect();
      const x = lastX - rect.left;
      const y = lastY - rect.top;

      const isNear =
        lastX >= rect.left - proximity &&
        lastX <= rect.right + proximity &&
        lastY >= rect.top - proximity &&
        lastY <= rect.bottom + proximity;

      el.style.setProperty("--glow-x", `${x}px`);
      el.style.setProperty("--glow-y", `${y}px`);
      el.style.setProperty("--glow-opacity", isNear ? "1" : "0");
    };

    const onPointerMove = (e: PointerEvent) => {
      lastX = e.clientX;
      lastY = e.clientY;
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    const onPointerLeave = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      el.style.setProperty("--glow-opacity", "0");
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeave);
    };
  }, [proximity]);

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      style={
        {
          "--glow-x": "-9999px",
          "--glow-y": "-9999px",
          "--glow-opacity": "0",
          "--glow-rgb": color ?? "var(--accent-rgb)",
          opacity: "var(--glow-opacity)",
        } as React.CSSProperties
      }
      className={cn(
        "pointer-events-none absolute inset-0 z-10 rounded-[inherit] transition-opacity duration-300",
        className
      )}
    >
      {/* Inner radial spotlight */}
      <div
        className="absolute inset-0 rounded-[inherit]"
        style={{
          background: `radial-gradient(${spread + 60}px circle at var(--glow-x) var(--glow-y), rgb(var(--glow-rgb) / 0.16), transparent 70%)`,
        }}
      />

      {/* 1px border glow */}
      <div
        className="absolute inset-0 rounded-[inherit]"
        style={{
          padding: "1px",
          background: `radial-gradient(${spread}px circle at var(--glow-x) var(--glow-y), rgb(var(--glow-rgb) / 0.95), rgb(var(--glow-rgb) / 0.35) 45%, transparent 75%)`,
          WebkitMask:
            "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          maskComposite: "exclude",
        }}
      />
    </div>
  );
};
