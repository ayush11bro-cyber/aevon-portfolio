import React from "react";
import { Link } from "react-router-dom";
import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import { AevonLogo } from "./AevonLogo";

const iconMap = {
  github: Github,
  linkedin: Linkedin,
  email: Mail,
};

const footerLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Projects", to: "/projects" },
  { label: "Skills", to: "/skills" },
  { label: "Contact", to: "/contact" },
];

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border-subtle bg-bg-secondary/60">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5">
              <AevonLogo size={28} duration={14} />
              <span className="font-heading text-lg font-bold tracking-[0.14em] text-text-primary">
                {portfolioData.brand.name}
              </span>
            </Link>
            <p className="mt-2 text-sm text-text-secondary">
              {portfolioData.brand.tagline}
            </p>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap gap-5">
            {footerLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="text-sm text-text-secondary transition-colors hover:text-accent"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            {portfolioData.socials.map((social) => {
              const Icon = iconMap[social.id];
              return (
                <a
                  key={social.id}
                  href={social.href}
                  target={social.id === "email" ? undefined : "_blank"}
                  rel={
                    social.id === "email" ? undefined : "noopener noreferrer"
                  }
                  aria-label={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle bg-bg-primary text-text-secondary transition-colors hover:border-accent hover:text-accent"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="ml-2 inline-flex h-9 items-center gap-1.5 rounded-lg border border-border-subtle bg-bg-primary px-3 text-xs font-medium text-text-primary transition-colors hover:border-accent hover:text-accent"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              <span>Top</span>
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-border-subtle pt-6 text-xs text-text-secondary sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {portfolioData.brand.name} —{" "}
            {portfolioData.brand.copyrightOwner}. All rights reserved.
          </p>
          <p>Built with React, TypeScript & Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  );
};
