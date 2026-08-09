"use client";

import { useId, useRef, useState } from "react";

import { contactCopy, site } from "@/data/site";

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "success"; message: string }
  | { kind: "error"; message: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type FieldName = "name" | "email" | "message";

export function ContactForm() {
  const formId = useId();
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const formRef = useRef<HTMLFormElement>(null);

  const fieldId = (name: string) => `${formId}-${name}`;
  const errorId = (name: string) => `${formId}-${name}-error`;

  /**
   * Field markers stay short and specific. The two messages supplied with the
   * content ("Please fill in all fields" / "Please enter a valid email
   * address") are summary-level, so they are shown once in the status region
   * rather than repeated under every empty field.
   */
  function fieldError(name: FieldName, value: string) {
    if (!value) return "Required";
    if (name === "email" && !EMAIL_PATTERN.test(value)) {
      return contactCopy.validation.email;
    }
    return undefined;
  }

  function validate(values: Record<FieldName, string>) {
    const next: Partial<Record<FieldName, string>> = {};

    for (const key of ["name", "email", "message"] as const) {
      const error = fieldError(key, values[key]);
      if (error) next[key] = error;
    }

    return next;
  }

  /** Clears a field's error as soon as it becomes valid, not on next submit. */
  function handleBlur(event: React.FocusEvent<HTMLElement>) {
    const target = event.target as HTMLInputElement | HTMLTextAreaElement;
    const name = target.name as FieldName;
    if (!name) return;

    setErrors((current) => ({
      ...current,
      [name]: fieldError(name, target.value.trim()),
    }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const data = new FormData(event.currentTarget);
    const values = {
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      message: String(data.get("message") ?? "").trim(),
    };

    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      // The summary only covers what the per-field markers can't say on their
      // own. A malformed email already reads its full message at the field, so
      // repeating it beside the button would just print it twice.
      const hasEmpty = (Object.values(values) as string[]).some((v) => !v);
      setStatus(
        hasEmpty
          ? { kind: "error", message: contactCopy.validation.empty }
          : { kind: "idle" },
      );
      // Send focus to the first field that needs attention.
      const firstInvalid = (Object.keys(nextErrors) as FieldName[])[0];
      document.getElementById(fieldId(firstInvalid))?.focus();
      return;
    }

    setStatus({ kind: "sending" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          company: String(data.get("company") ?? ""),
        }),
      });

      const payload = (await response.json().catch(() => null)) as {
        ok?: boolean;
        configured?: boolean;
      } | null;

      if (response.ok && payload?.ok) {
        setStatus({
          kind: "success",
          message: contactCopy.validation.success,
        });
        formRef.current?.reset();
        setErrors({});
        return;
      }

      // No delivery endpoint configured: hand off to the visitor's mail client
      // rather than reporting a failure that isn't theirs to fix.
      if (response.status === 501 && payload?.configured === false) {
        const subject = encodeURIComponent(
          `Portfolio enquiry from ${values.name}`,
        );
        const body = encodeURIComponent(
          `${values.message}\n\n— ${values.name} (${values.email})`,
        );
        window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;

        setStatus({
          kind: "success",
          message: `Opening your email app to send this to ${site.email}.`,
        });
        return;
      }

      setStatus({ kind: "error", message: contactCopy.validation.error });
    } catch {
      setStatus({ kind: "error", message: contactCopy.validation.error });
    }
  }

  const isSending = status.kind === "sending";

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      className="flex flex-col gap-20"
    >
      {/* Honeypot — hidden from sighted users and assistive tech alike. */}
      <div aria-hidden="true" className="hidden">
        <label htmlFor={fieldId("company")}>Company</label>
        <input
          id={fieldId("company")}
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <Field
        id={fieldId("name")}
        errorId={errorId("name")}
        name="name"
        label="Name"
        autoComplete="name"
        placeholder={contactCopy.placeholders.name}
        error={errors.name}
        onBlur={handleBlur}
      />

      <Field
        id={fieldId("email")}
        errorId={errorId("email")}
        name="email"
        type="email"
        label="Email"
        autoComplete="email"
        placeholder={contactCopy.placeholders.email}
        error={errors.email}
        onBlur={handleBlur}
      />

      <Field
        id={fieldId("message")}
        errorId={errorId("message")}
        name="message"
        label="Message"
        multiline
        placeholder={contactCopy.placeholders.message}
        error={errors.message}
        onBlur={handleBlur}
      />

      <div className="flex flex-col gap-16 sm:flex-row sm:items-center">
        <button type="submit" className="btn btn-primary" disabled={isSending}>
          {isSending ? contactCopy.validation.sending : contactCopy.submit}
        </button>

        {/* One live region for all submit feedback, so a screen reader hears
            sending → result without the message moving around. */}
        <p
          role="status"
          aria-live="polite"
          className={[
            "text-body-sm",
            status.kind === "error" ? "text-ivory-text" : "text-ash-text",
          ].join(" ")}
        >
          {status.kind === "sending"
            ? contactCopy.validation.sending
            : status.kind === "success" || status.kind === "error"
              ? status.message
              : ""}
        </p>
      </div>
    </form>
  );
}

type FieldProps = {
  id: string;
  errorId: string;
  name: FieldName;
  label: string;
  placeholder: string;
  type?: string;
  autoComplete?: string;
  multiline?: boolean;
  error?: string;
  onBlur: (event: React.FocusEvent<HTMLElement>) => void;
};

function Field({
  id,
  errorId,
  name,
  label,
  placeholder,
  type = "text",
  autoComplete,
  multiline,
  error,
  onBlur,
}: FieldProps) {
  const shared = {
    id,
    name,
    placeholder,
    onBlur,
    required: true,
    "aria-invalid": error ? (true as const) : undefined,
    "aria-describedby": error ? errorId : undefined,
    className: "field-input",
  };

  return (
    <div className="flex flex-col gap-8">
      {/* Visible label, always — the placeholder is supporting text, not a label. */}
      <label htmlFor={id} className="text-body-sm font-w480 text-ivory-text">
        {label}
      </label>

      {multiline ? (
        <textarea {...shared} rows={5} data-multiline="true" />
      ) : (
        <input {...shared} type={type} autoComplete={autoComplete} />
      )}

      {/* Error sits with its field, not in a summary at the top. */}
      {error ? (
        <p
          id={errorId}
          className="text-body-sm font-w480 text-ivory-text"
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}
