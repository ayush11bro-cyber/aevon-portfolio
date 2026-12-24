import React from "react";

interface RollingTextProps {
  text: string;
  className?: string;
}

export const RollingText: React.FC<RollingTextProps> = ({
  text,
  className = "",
}) => {
  return (
    <span
      className={`group/roll relative inline-block overflow-hidden align-middle leading-tight ${className}`}
    >
      <span className="block transition-transform duration-300 ease-out group-hover/roll:-translate-y-full">
        {text}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-0 block translate-y-full transition-transform duration-300 ease-out group-hover/roll:translate-y-0"
      >
        {text}
      </span>
    </span>
  );
};
