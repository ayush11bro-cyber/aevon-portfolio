import React, { useEffect, useRef } from "react";
import { useTheme } from "@/context/ThemeContext";

interface GridPoint {
  gx: number;
  gy: number;
  x: number;
  y: number;
  r: number;
  alpha: number;
}

export const InteractiveGridBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Read --accent-rgb from CSS variables so colors stay in sync with theme
    const readAccentRgb = () => {
      const raw = getComputedStyle(document.documentElement)
        .getPropertyValue("--accent-rgb")
        .trim();
      if (raw) {
        const parts = raw.split(/\s+/).map(Number);
        if (parts.length === 3 && parts.every((n) => !Number.isNaN(n))) {
          return parts as [number, number, number];
        }
      }
      return theme === "dark"
        ? ([167, 139, 250] as [number, number, number])
        : ([124, 58, 237] as [number, number, number]);
    };

    const [rCol, gCol, bCol] = readAccentRgb();
    const isDark = theme === "dark";

    const spacing = 42;
    const influenceRadius = 195;
    const maxDisplacement = 22;
    const baseDotRadius = 1.25;
    const maxDotExtra = 3.5;

    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    let points: GridPoint[] = [];

    const pointer = {
      targetX: -9999,
      targetY: -9999,
      x: -9999,
      y: -9999,
      active: false,
      strength: 0,
    };

    const buildGrid = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cols = Math.ceil(width / spacing) + 2;
      rows = Math.ceil(height / spacing) + 2;

      const offsetX = ((width % spacing) - spacing) / 2;
      const offsetY = ((height % spacing) - spacing) / 2;

      points = new Array(cols * rows);
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const gx = offsetX + col * spacing;
          const gy = offsetY + row * spacing;
          points[row * cols + col] = {
            gx,
            gy,
            x: gx,
            y: gy,
            r: baseDotRadius,
            alpha: isDark ? 0.2 : 0.22,
          };
        }
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      pointer.targetX = e.clientX;
      pointer.targetY = e.clientY;
      if (!pointer.active) {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
      }
      pointer.active = true;
    };

    const onMouseLeave = () => {
      pointer.active = false;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        pointer.targetX = e.touches[0].clientX;
        pointer.targetY = e.touches[0].clientY;
        if (!pointer.active) {
          pointer.x = pointer.targetX;
          pointer.y = pointer.targetY;
        }
        pointer.active = true;
      }
    };

    const onTouchEnd = () => {
      pointer.active = false;
    };

    buildGrid();
    window.addEventListener("resize", buildGrid);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd);

    let rafId = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Smoothly ease pointer position and active strength
      pointer.x += (pointer.targetX - pointer.x) * 0.16;
      pointer.y += (pointer.targetY - pointer.y) * 0.16;
      const targetStrength = pointer.active && !prefersReducedMotion ? 1 : 0;
      pointer.strength += (targetStrength - pointer.strength) * 0.12;

      const baseDotAlpha = isDark ? 0.2 : 0.22;

      // Update displaced vertices
      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        if (pointer.strength > 0.005) {
          const dx = p.gx - pointer.x;
          const dy = p.gy - pointer.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < influenceRadius * influenceRadius && distSq > 0.001) {
            const dist = Math.sqrt(distSq);
            const t = 1 - dist / influenceRadius;
            // Smoothstep falloff for lens bulge
            const f = t * t * (3 - 2 * t) * pointer.strength;
            const push = f * maxDisplacement;

            p.x = p.gx + (dx / dist) * push;
            p.y = p.gy + (dy / dist) * push;
            p.r = baseDotRadius + f * maxDotExtra;
            p.alpha = baseDotAlpha + f * 0.72;
            continue;
          }
        }

        p.x = p.gx;
        p.y = p.gy;
        p.r = baseDotRadius;
        p.alpha = baseDotAlpha;
      }

      // Draw dots
      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        ctx.fillStyle = `rgba(${rCol}, ${gCol}, ${bCol}, ${p.alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", buildGrid);
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
};
