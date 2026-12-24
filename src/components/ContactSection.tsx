import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  Github,
  Info,
  Linkedin,
  Loader2,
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

type FormErrors = Partial<Record<keyof FormState, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(values: FormState): FormErrors {
  const errors: FormErrors = {};
  if (values.name.trim().length < 2) {
    errors.name = "Please enter your name (at least 2 characters).";
  }
  if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (values.subject.trim().length < 3) {
    errors.subject = "Please enter a short subject.";
  }
  if (values.message.trim().length < 10) {
    errors.message = "Please enter a message (at least 10 characters).";
  }
  return errors;
}

export const ContactSection: React.FC = () => {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "sent" | "placeholder" | "error"
  >("idle");
  const [errorText, setErrorText] = useState<string>("");
  const isSubmittingRef = useRef(false);
  const lastSubmittedRef = useRef<string | null>(null);

  const formEndpoint =
    import.meta.env.VITE_FORMSPREE_ENDPOINT ||
    portfolioData.contact.formEndpoint;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status === "sent" || status === "error") {
      setStatus("idle");
      setErrorText("");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmittingRef.current) return;

    setErrorText("");
    const validationErrors = validateForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject.trim(),
      message: form.message.trim(),
    };
    const payloadKey = JSON.stringify(payload);

    if (lastSubmittedRef.current === payloadKey) {
      setStatus("error");
      setErrorText(
        "This exact message was already sent. Modify your message if you want to send another inquiry."
      );
      return;
    }

    if (!formEndpoint) {
      setStatus("placeholder");
      return;
    }

    try {
      isSubmittingRef.current = true;
      setStatus("submitting");
      const response = await fetch(formEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: payloadKey,
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        const msg =
          data?.errors?.[0]?.message ||
          "Unable to send your message right now. Please try again or email directly.";
        throw new Error(msg);
      }

      lastSubmittedRef.current = payloadKey;
      setStatus("sent");
      setErrors({});
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      setStatus("error");
      setErrorText(
        err instanceof Error ? err.message : "Unable to submit message."
      );
    } finally {
      isSubmittingRef.current = false;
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
                aria-invalid={Boolean(errors.name)}
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                className="mt-2 w-full rounded-xl border border-border-subtle bg-bg-primary px-4 py-3 text-sm text-text-primary placeholder:text-text-secondary/60 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
              />
              {errors.name && (
                <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>
              )}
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
                aria-invalid={Boolean(errors.email)}
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="mt-2 w-full rounded-xl border border-border-subtle bg-bg-primary px-4 py-3 text-sm text-text-primary placeholder:text-text-secondary/60 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
              />
              {errors.email && (
                <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
              )}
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
              aria-invalid={Boolean(errors.subject)}
              value={form.subject}
              onChange={handleChange}
              placeholder="Project inquiry, collaboration, or opportunity"
              className="mt-2 w-full rounded-xl border border-border-subtle bg-bg-primary px-4 py-3 text-sm text-text-primary placeholder:text-text-secondary/60 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
            />
            {errors.subject && (
              <p className="mt-1.5 text-xs text-rose-400">{errors.subject}</p>
            )}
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
              aria-invalid={Boolean(errors.message)}
              value={form.message}
              onChange={handleChange}
              placeholder="Tell me about your idea..."
              className="mt-2 w-full resize-y rounded-xl border border-border-subtle bg-bg-primary px-4 py-3 text-sm text-text-primary placeholder:text-text-secondary/60 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
            />
            {errors.message && (
              <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>
            )}
          </div>

          {status === "placeholder" && (
            <div className="rounded-xl border border-accent/40 bg-accent/10 p-4 text-xs leading-relaxed text-text-primary">
              <div className="flex items-start gap-2.5">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <div>
                  <p className="font-semibold">
                    Formspree Endpoint Not Configured
                  </p>
                  <p className="mt-1 text-text-secondary">
                    Set{" "}
                    <code className="rounded bg-bg-secondary px-1 py-0.5 text-text-primary">
                      VITE_FORMSPREE_ENDPOINT
                    </code>{" "}
                    in your environment or add your Formspree URL to{" "}
                    <code className="rounded bg-bg-secondary px-1 py-0.5 text-text-primary">
                      contact.formEndpoint
                    </code>
                    . You can also reach out directly via email.
                  </p>
                </div>
              </div>
            </div>
          )}

          {status === "sent" && (
            <div
              role="status"
              className="flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-xs text-emerald-300"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>Your message has been sent successfully.</span>
            </div>
          )}

          {status === "error" && (
            <div
              role="alert"
              className="flex items-center gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 p-4 text-xs text-rose-300"
            >
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{errorText}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={status === "submitting"}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-bg-primary transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >
            {status === "submitting" ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Send className="h-4 w-4" />
            )}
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
              Prefer reaching out directly? Connect via GitHub, LinkedIn, or
              email.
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
