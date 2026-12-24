import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FileText, Info, X } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({
  isOpen,
  onClose,
}) => {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", onKeyDown);
    }
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <motion.div
            className="relative w-full max-w-md rounded-2xl border border-border-subtle bg-bg-secondary p-6 shadow-card"
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume dialog"
              className="absolute right-4 top-4 rounded-lg p-1.5 text-text-secondary transition-colors hover:bg-bg-primary hover:text-text-primary"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 text-accent">
              <FileText className="h-5 w-5" />
            </div>

            <h3
              id="resume-modal-title"
              className="font-heading text-xl font-semibold text-text-primary"
            >
              Resume Setup Placeholder
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              No resume PDF has been attached yet for{" "}
              <span className="font-medium text-text-primary">
                {portfolioData.personal.name}
              </span>
              . Instead of serving a placeholder download, you can connect your
              real PDF in two quick steps:
            </p>

            <div className="mt-4 space-y-2 rounded-xl border border-border-subtle bg-bg-primary p-4 text-xs text-text-secondary">
              <div className="flex items-start gap-2">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                <span>
                  1. Place your PDF file in{" "}
                  <code className="rounded bg-bg-secondary px-1.5 py-0.5 text-text-primary">
                    public/resume.pdf
                  </code>
                </span>
              </div>
              <div className="flex items-start gap-2">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                <span>
                  2. Set{" "}
                  <code className="rounded bg-bg-secondary px-1.5 py-0.5 text-text-primary">
                    resumeUrl: "/resume.pdf"
                  </code>{" "}
                  in{" "}
                  <code className="rounded bg-bg-secondary px-1.5 py-0.5 text-text-primary">
                    src/data/portfolioData.ts
                  </code>
                </span>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-bg-primary transition-colors hover:bg-accent-hover"
              >
                Got it
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
