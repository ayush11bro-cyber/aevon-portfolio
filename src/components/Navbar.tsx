import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Download } from "lucide-react";
import { AevonLogo } from "./AevonLogo";
import { ThemeToggle } from "./ThemeToggle";
import { KineticNavigation } from "@/components/ui/kinetic-navigation";
import { portfolioData } from "../data/portfolioData";

interface NavbarProps {
  onOpenResumeModal: () => void;
}

const navItems = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Projects", to: "/projects" },
  { label: "Skills", to: "/skills" },
  { label: "Contact", to: "/contact" },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenResumeModal }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleResumeClick = () => {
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
    <header className="sticky top-0 z-40 w-full">
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 -z-10 transition-all duration-300 ${
          scrolled
            ? "border-b border-border-subtle bg-bg-primary/80 backdrop-blur-md"
            : "border-b border-transparent bg-bg-primary/50 backdrop-blur-sm"
        }`}
      />
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <Link
          to="/"
          className="group flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <AevonLogo size={30} duration={12} />
          <span className="font-heading text-lg font-bold tracking-[0.14em] text-text-primary transition-colors group-hover:text-accent">
            {portfolioData.brand.name}
          </span>
        </Link>

        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <button
            type="button"
            onClick={handleResumeClick}
            className="group/btn relative hidden h-10 items-center gap-2 overflow-hidden rounded-full bg-transparent px-4 text-sm font-medium text-text-primary transition-colors duration-300 focus:outline-none focus-visible:ring-1 focus-visible:ring-accent/50 sm:inline-flex"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-accent/20 via-accent/10 to-transparent opacity-0 transition-opacity duration-300 group-hover/btn:opacity-100"
            />
            <Download className="h-3.5 w-3.5 text-accent transition-transform duration-200 group-hover/btn:translate-y-0.5" />
            <span>Resume</span>
          </button>
          <KineticNavigation
            items={navItems}
            onOpenResumeModal={onOpenResumeModal}
          />
        </div>
      </nav>
    </header>
  );
};
