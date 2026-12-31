"use client";

import { useRef, useState, type FormEvent } from "react";
import { Check, Copy, Send } from "lucide-react";
import { Button } from "@openzync/design-system";
import { contactTopics } from "@/content/contact";
import { trackContactSubmit } from "@/lib/analytics/events";

const CONTACT_EMAIL = "hello@openzync.tech";

// Instrument-panel inputs: 36px height, 6px radius, panel-raised fill,
// hairline border, signal focus. Error text stays red-only.
const inputClass =
  "h-9 w-full rounded-md border border-line bg-panel-raised px-3 text-sm text-text placeholder:text-dim focus:border-signal focus:outline-none";
// Textarea keeps its rows height — the fixed 36px input height must not clamp it.
const textareaClass =
  "w-full rounded-md border border-line bg-panel-raised px-3 py-2 text-sm text-text placeholder:text-dim focus:border-signal focus:outline-none";
const labelClass =
  "mb-1.5 block font-mono text-xs uppercase tracking-[0.08em] text-dim";
const errorClass = "mt-1.5 text-sm text-error";

interface FormValues {
  name: string;
  email: string;
  topic: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const EMAIL_RE = /^\S+@\S+\.\S+$/;

export function ContactForm() {
  const [values, setValues] = useState<FormValues>({
    name: "",
    email: "",
    topic: contactTopics[0],
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const setField = (field: keyof FormValues) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    setValues((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const nextErrors: FormErrors = {};
    if (!values.name.trim()) nextErrors.name = "Please enter your name.";
    if (!EMAIL_RE.test(values.email.trim())) nextErrors.email = "Please enter a valid email address.";
    if (!values.message.trim()) nextErrors.message = "Please enter a message.";

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      if (nextErrors.name) nameRef.current?.focus();
      else if (nextErrors.email) emailRef.current?.focus();
      else messageRef.current?.focus();
      return;
    }

    const subject = `[${values.topic}] ${values.name}`;
    const body = [
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      `Topic: ${values.topic}`,
      "",
      values.message,
    ].join("\n");

    trackContactSubmit(values.topic);
    setSubmitted(true);
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleCopyEmail = () => {
    navigator.clipboard
      .writeText(CONTACT_EMAIL)
      .then(() => setCopied(true))
      .catch((error: unknown) => {
        console.error("Copy email failed", error);
        setCopied(false);
      });
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div role="status" aria-live="polite">
        {copied ? (
          <p className="sr-only">{CONTACT_EMAIL} copied to clipboard.</p>
        ) : null}
        {submitted ? (
          <div className="rounded-md border border-signal-dim bg-panel-raised p-4">
            <p className="flex items-center gap-2 text-sm font-medium text-text">
              <Check size={16} className="text-signal" aria-hidden="true" />
              Message ready — your email app should have opened.
            </p>
            <p className="mt-2 text-sm text-muted">
              If nothing opened, write to{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-signal hover:text-signal-dim">
                {CONTACT_EMAIL}
              </a>{" "}
              with your message.
            </p>
          </div>
        ) : null}
      </div>
      <div>
        <label htmlFor="contact-name" className={labelClass}>
          Name
        </label>
        <input
          ref={nameRef}
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          value={values.name}
          onChange={setField("name")}
          aria-required="true"
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? "contact-name-error" : undefined}
          placeholder="Your name"
          className={inputClass}
        />
        {errors.name && (
          <p id="contact-name-error" className={`${errorClass} mt-1.5`}>
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="contact-email" className={labelClass}>
          Email
        </label>
        <input
          ref={emailRef}
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={setField("email")}
          aria-required="true"
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? "contact-email-error" : undefined}
          placeholder="you@example.com"
          className={inputClass}
        />
        {errors.email && (
          <p id="contact-email-error" className={`${errorClass} mt-1.5`}>
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="contact-topic" className={labelClass}>
          Topic
        </label>
        <select
          id="contact-topic"
          name="topic"
          value={values.topic}
          onChange={setField("topic")}
          className={inputClass}
        >
          {contactTopics.map((topic) => (
            <option key={topic} value={topic}>
              {topic}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="contact-message" className={labelClass}>
          Message
        </label>
        <textarea
          ref={messageRef}
          id="contact-message"
          name="message"
          rows={5}
          value={values.message}
          onChange={setField("message")}
          aria-required="true"
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          placeholder="How can we help?"
          className={textareaClass}
        />
        {errors.message && (
          <p id="contact-message-error" className={`${errorClass} mt-1.5`}>
            {errors.message}
          </p>
        )}
      </div>

      <Button type="submit" variant="primary" size="md" icon={<Send size={16} />}>
        Send Message
      </Button>
      <div className="flex flex-wrap items-center gap-3">
        <p className="text-xs text-muted">
          This opens your email app. If it doesn&apos;t, write to {CONTACT_EMAIL} directly.
        </p>
        <Button
          type="button"
          variant="secondary"
          size="sm"
          icon={copied ? <Check size={14} /> : <Copy size={14} />}
          onClick={handleCopyEmail}
        >
          {copied ? "Copied" : "Copy email"}
        </Button>
      </div>
    </form>
  );
}
