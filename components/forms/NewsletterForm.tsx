"use client";

import { ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { cn, EASE_LUXE, isValidEmail } from "@/lib/utils";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "done"; preview: boolean } | { kind: "error"; message: string };

/**
 * Newsletter / register-interest form. Posts to /api/newsletter, which
 * forwards to NEWSLETTER_WEBHOOK_URL when configured.
 */
export function NewsletterForm({
  source = "newsletter",
  interest,
  tone = "dark",
  className,
  cta = "Subscribe",
  placeholder = "Your email address",
}: {
  source?: string;
  interest?: string;
  tone?: "dark" | "light";
  className?: string;
  cta?: string;
  placeholder?: string;
}) {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const id = useId();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!isValidEmail(email)) return setStatus({ kind: "error", message: "Please enter a valid email address." });
    if (!consent) return setStatus({ kind: "error", message: "Please confirm you would like to receive our correspondence." });
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source, interest }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; delivered?: boolean; message?: string };
      if (res.ok && data.ok) {
        setStatus({ kind: "done", preview: data.delivered === false });
        setEmail("");
      } else {
        setStatus({ kind: "error", message: data.message ?? "Something went wrong. Please try again." });
      }
    } catch {
      setStatus({ kind: "error", message: "We could not reach our servers. Please try again." });
    }
  }

  const muted = tone === "dark" ? "text-ivory/60" : "text-graphite";

  return (
    <div className={className}>
      <AnimatePresence mode="wait" initial={false}>
        {status.kind === "done" ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE_LUXE }}
            role="status"
          >
            <p className="font-serif text-2xl">Thank you. You will hear from the house.</p>
            {status.preview && (
              <p className={cn("mt-2 text-[0.75rem]", muted)}>
                Preview mode — sign-ups are not delivered until a newsletter provider is connected.
              </p>
            )}
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={submit} noValidate exit={{ opacity: 0, transition: { duration: 0.3 } }}>
            <div className="flex items-end gap-4">
              <label htmlFor={`${id}-email`} className="sr-only">
                Email address
              </label>
              <input
                id={`${id}-email`}
                type="email"
                inputMode="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={placeholder}
                className="field"
                aria-invalid={status.kind === "error" && !isValidEmail(email)}
                aria-describedby={`${id}-msg`}
              />
              <button
                type="submit"
                disabled={status.kind === "sending"}
                className="eyebrow group flex shrink-0 items-center gap-2 border-b border-current/30 py-[0.95rem] transition-colors hover:border-current"
              >
                {status.kind === "sending" ? "Sending…" : cta}
                <ArrowRight className="size-3.5 transition-transform duration-500 group-hover:translate-x-1" strokeWidth={1} />
              </button>
            </div>
            <label className={cn("mt-4 flex cursor-pointer items-start gap-3 text-[0.75rem] leading-relaxed", muted)}>
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5 size-3.5 shrink-0 accent-gold"
              />
              <span>
                I would like to receive news of collections and private appointments. I may unsubscribe at any time — see
                our{" "}
                <a href="/legal/privacy" className="underline underline-offset-2">
                  Privacy Policy
                </a>
                .
              </span>
            </label>
            <p id={`${id}-msg`} aria-live="polite" className="mt-3 min-h-5 text-[0.75rem] text-[#c4775f]">
              {status.kind === "error" ? status.message : ""}
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
