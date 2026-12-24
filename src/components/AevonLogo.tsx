import React from "react";
import { motion } from "framer-motion";

interface AevonLogoProps {
  size?: number;
  className?: string;
  duration?: number;
  spin?: boolean;
}

export const AevonLogo: React.FC<AevonLogoProps> = ({
  size = 36,
  className = "",
  duration = 14,
  spin = true,
}) => {
  return (
    <motion.div
      style={{ width: size, height: size }}
      className={`inline-flex shrink-0 items-center justify-center ${className}`}
      animate={spin ? { rotate: 360 } : undefined}
      transition={
        spin
          ? {
              repeat: Infinity,
              duration,
              ease: "linear",
            }
          : undefined
      }
      whileHover={spin ? { scale: 1.08 } : undefined}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full text-accent"
      >
        <path
          d="M49.9 12H62.9L38.7 54H62.4L53.7 38.9L59.7 28.5L94 88H82.1L68.8 65H19.3L49.9 12Z"
          fill="currentColor"
        />
        <path
          d="M15.8 71H28.8L19 88H6L15.8 71Z"
          fill="currentColor"
        />
      </svg>
    </motion.div>
  );
};
