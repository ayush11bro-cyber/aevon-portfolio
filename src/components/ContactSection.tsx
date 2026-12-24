import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Github,
  Info,
  Linkedin,
  Mail,
  Send,
} from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import { GlowingEffect, GLOW_PALETTE } from "@/components/ui/glowing-effect";

const socialIconMap = {
  github: Github,
  linkedin: Linkedin,
  email: Mail,
};

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export const ContactSection: React.FC = () => {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<
    "idle" | "submitting" | "sent" | "placeholder" | "error"
  >("idle");
  const [errorText, setErrorText] = useState<string>("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText("");

    if (!portfolioData.contact.formEndpoint) {
      setStatus("placeholder");
      return;
    }

    try {
      setStatus("submitting");
      const response = await fetch(portfolioData.contact.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        throw new Error("Submission failed. Please verify your form endpoint.");
      }

      setStatus("sent");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      setStatus("error");
      setErrorText(
        err instanceof Error ? err.message : "Unable to submit message."
      );
    }
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
      >
        <p className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-accent">
          05 / Contact
        </p>
        <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
          {portfolioData.contact.heading}
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-text-secondary">
          {portfolioData.contact.description}
        </p>
      </motion.div>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="relative space-y-5 rounded-2xl border border-border-subtle bg-bg-secondary p-6 sm:p-8 lg:col-span-7"
        >
          <GlowingEffect color={GLOW_PALETTE[4]} />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="block text-xs font-medium uppercase tracking-wider text-text-secondary"
              >
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                className="mt-2 w-full rounded-xl border border-border-subtle bg-bg-primary px-4 py-3 text-sm text-text-primary placeholder:text-text-secondary/60 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-xs font-medium uppercase tracking-wider text-text-secondary"
              >
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="mt-2 w-full rounded-xl border border-border-subtle bg-bg-primary px-4 py-3 text-sm text-text-primary placeholder:text-text-secondary/60 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-subject"
              className="block text-xs font-medium uppercase tracking-wider text-text-secondary"
            >
              Subject
            </label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              required
              value={form.subject}
              onChange={handleChange}
              placeholder="Project inquiry, collaboration, or opportunity"
              className="mt-2 w-full rounded-xl border border-border-subtle bg-bg-primary px-4 py-3 text-sm text-text-primary placeholder:text-text-secondary/60 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
            />
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block text-xs font-medium uppercase tracking-wider text-text-secondary"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              required
              value={form.message}
              onChange={handleChange}
              placeholder="Tell me about your idea..."
              className="mt-2 w-full resize-y rounded-xl border border-border-subtle bg-bg-primary px-4 py-3 text-sm text-text-primary placeholder:text-text-secondary/60 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
            />
          </div>

          {status === "placeholder" && (
            <div className="rounded-xl border border-accent/40 bg-accent/10 p-4 text-xs leading-relaxed text-text-primary">
              <div className="flex items-start gap-2.5">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <div>
                  <p className="font-semibold">
                    Form Endpoint Setup Placeholder
                  </p>
                  <p className="mt-1 text-text-secondary">
                    No form submission backend is configured yet, so this
                    message was not transmitted. Add your endpoint URL (e.g.,
                    Formspree or API route) to{" "}
                    <code className="rounded bg-bg-secondary px-1 py-0.5 text-text-primary">
                      contact.formEndpoint
                    </code>{" "}
                    in{" "}
                    <code className="rounded bg-bg-secondary px-1 py-0.5 text-text-primary">
                      src/data/portfolioData.ts
                    </code>
                    .
                  </p>
                </div>
              </div>
            </div>
          )}

          {status === "sent" && (
            <div className="flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-xs text-emerald-300">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>Your message has been sent successfully.</span>
            </div>
          )}

          {status === "error" && (
            <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-4 text-xs text-rose-300">
              {errorText}
            </div>
          )}

          <button
            type="submit"
            disabled={status === "submitting"}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-bg-primary transition-colors hover:bg-accent-hover disabled:opacity-60 sm:w-auto"
          >
            <Send className="h-4 w-4" />
            <span>
              {status === "submitting" ? "Sending..." : "Send Message"}
            </span>
          </button>
        </motion.form>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.14 }}
          className="space-y-4 lg:col-span-5"
        >
          <div className="relative rounded-2xl border border-border-subtle bg-bg-secondary p-6">
            <GlowingEffect color={GLOW_PALETTE[4]} />
            <h3 className="font-heading text-lg font-bold text-text-primary">
              Direct Channels
            </h3>
            <p className="mt-1.5 text-sm text-text-secondary">
              Prefer reaching out directly? Update your handles in{" "}
              <code className="rounded bg-bg-primary px-1 py-0.5 text-xs text-accent">
                portfolioData.ts
              </code>
              .
            </p>

            <div className="mt-6 space-y-3">
              {portfolioData.socials.map((social) => {
                const Icon = socialIconMap[social.id];
                return (
                  <a
                    key={social.id}
                    href={social.href}
                    target={social.id === "email" ? undefined : "_blank"}
                    rel={
                      social.id === "email" ? undefined : "noopener noreferrer"
                    }
                    className="group flex items-center justify-between rounded-xl border border-border-subtle bg-bg-primary p-4 transition-colors hover:border-accent"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border-subtle bg-bg-secondary text-accent transition-colors group-hover:border-accent/50">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="font-heading text-sm font-semibold text-text-primary">
                          {social.label}
                        </p>
                        <p className="text-xs text-text-secondary">
                          {social.handle}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-medium text-accent opacity-80 transition-opacity group-hover:opacity-100">
                      Open
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
