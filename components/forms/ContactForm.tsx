"use client";

import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { cn, EASE_LUXE, isValidEmail } from "@/lib/utils";

const subjects = [
  { value: "general", label: "General enquiry" },
  { value: "order", label: "An order or purchase" },
  { value: "sizing", label: "Sizing & fit" },
  { value: "appointment", label: "Private appointment" },
  { value: "press", label: "Press" },
];

type Fields = { name: string; email: string; subject: string; message: string };
type Status = { kind: "idle" } | { kind: "sending" } | { kind: "done"; preview: boolean } | { kind: "error"; message: string };

/** Pre-fills subject/message from the URL (e.g. an order request from the bag). */
export function ContactFormWithParams() {
  const params = useSearchParams();
  const subject = params.get("subject");
  const message = params.get("message") ?? "";
  return (
    <ContactForm
      key={`${subject}-${message.length}`}
      initial={{ subject: subjects.some((s) => s.value === subject) ? subject! : "general", message: message.slice(0, 2000) }}
    />
  );
}

export function ContactForm({ initial }: { initial?: Partial<Fields> }) {
  const [fields, setFields] = useState<Fields>({ name: "", email: "", subject: "general", message: "", ...initial });
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setFields((f) => ({ ...f, [k]: e.target.value }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const next: typeof errors = {};
    if (!fields.name.trim()) next.name = "Please enter your name.";
    if (!isValidEmail(fields.email)) next.email = "Please enter a valid email address.";
    if (fields.message.trim().length < 10) next.message = "Please write a little more so we can help.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; delivered?: boolean; message?: string };
      if (res.ok && data.ok) setStatus({ kind: "done", preview: data.delivered === false });
      else setStatus({ kind: "error", message: data.message ?? "Your message could not be sent. Please try again." });
    } catch {
      setStatus({ kind: "error", message: "We could not reach our servers. Please try again." });
    }
  }

  const field = (k: keyof Fields) => ({
    id: `contact-${k}`,
    "aria-invalid": Boolean(errors[k]),
    "aria-describedby": errors[k] ? `contact-${k}-error` : undefined,
  });

  const err = (k: keyof Fields) =>
    errors[k] ? (
      <p id={`contact-${k}-error`} className="mt-2 text-[0.8125rem] text-[#8a2f22]">
        {errors[k]}
      </p>
    ) : null;

  return (
    <AnimatePresence mode="wait" initial={false}>
      {status.kind === "done" ? (
        <motion.div
          key="done"
          role="status"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE_LUXE }}
          className="py-10"
        >
          <span className="font-serif text-5xl font-light text-gold">Æ</span>
          <p className="display mt-8 text-5xl">Thank you, {fields.name.split(" ")[0]}.</p>
          <p className="mt-6 max-w-md text-[0.9375rem] leading-relaxed text-graphite">
            A client advisor will reply to {fields.email} within one business day.
          </p>
          {status.preview && (
            <p className="mt-4 text-[0.75rem] text-stone">
              Preview mode — messages are not delivered until a contact inbox is connected.
            </p>
          )}
        </motion.div>
      ) : (
        <motion.form key="form" onSubmit={submit} noValidate exit={{ opacity: 0 }} className="grid gap-8">
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="label-sm text-stone">
                Name
              </label>
              <input {...field("name")} className="field" autoComplete="name" value={fields.name} onChange={set("name")} />
              {err("name")}
            </div>
            <div>
              <label htmlFor="contact-email" className="label-sm text-stone">
                Email
              </label>
              <input {...field("email")} type="email" className="field" autoComplete="email" value={fields.email} onChange={set("email")} />
              {err("email")}
            </div>
          </div>
          <div className="relative">
            <label htmlFor="contact-subject" className="label-sm text-stone">
              Subject
            </label>
            <select {...field("subject")} className="field appearance-none pr-8" value={fields.subject} onChange={set("subject")}>
              {subjects.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
            <ChevronDown aria-hidden className="pointer-events-none absolute right-0 bottom-4 size-3.5" strokeWidth={1.25} />
          </div>
          <div>
            <label htmlFor="contact-message" className="label-sm text-stone">
              Message
            </label>
            <textarea
              {...field("message")}
              rows={6}
              className="field resize-none"
              value={fields.message}
              onChange={set("message")}
              maxLength={4000}
            />
            {err("message")}
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <Button type="submit" disabled={status.kind === "sending"}>
              {status.kind === "sending" ? "Sending…" : "Send Message"}
            </Button>
            <p aria-live="polite" className={cn("text-[0.8125rem] text-[#8a2f22]", status.kind !== "error" && "sr-only")}>
              {status.kind === "error" ? status.message : ""}
            </p>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
