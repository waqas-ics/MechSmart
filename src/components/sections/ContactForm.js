"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import Button from "@/components/ui/Button";
import { contact, contactPage, services } from "@/data/site";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const initialValues = {
  name: "",
  company: "",
  email: "",
  phone: "",
  country: "",
  service: "",
  message: "",
};

const serviceOptions = [
  { value: "", label: "Select a service (optional)" },
  ...services.map((s) => ({ value: s.title, label: s.title })),
  { value: "Other / Not Sure", label: "Other / Not Sure" },
];

const inputBaseClass =
  "mt-1.5 block w-full rounded-sm border bg-white px-3.5 py-2.5 text-sm text-charcoal-deep placeholder:text-charcoal/45 transition-[border-color,box-shadow,background-color] duration-200 focus:outline-none";

function getInputClass(hasError) {
  return `${inputBaseClass} ${
    hasError
      ? "border-red focus:border-red-dark focus:ring-2 focus:ring-red/20"
      : "border-neutral hover:border-charcoal/40 focus:border-gold focus:ring-2 focus:ring-gold/30"
  }`;
}

function Field({ label, name, error, required, children }) {
  return (
    <div>
      <label
        htmlFor={name}
        className="font-heading text-sm font-semibold text-charcoal-deep"
      >
        {label}
        {required ? (
          <span className="ml-0.5 text-red" aria-hidden="true">
            *
          </span>
        ) : null}
      </label>
      {children}
      {error ? (
        <p
          id={`${name}-error`}
          className="ms-feedback-in mt-1.5 text-xs font-medium text-red"
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}

export default function ContactForm({ defaultService = "" }) {
  const [values, setValues] = useState(() => ({
    ...initialValues,
    service: serviceOptions.some((o) => o.value === defaultService)
      ? defaultService
      : "",
  }));
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function update(name, value) {
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  function validate() {
    const next = {};
    if (!values.name.trim()) next.name = "Please enter your full name.";
    if (!values.email.trim()) next.email = "Please enter your email address.";
    else if (!EMAIL_PATTERN.test(values.email.trim()))
      next.email = "Please enter a valid email address.";
    if (!values.message.trim())
      next.message = "Please describe your project requirements.";
    return next;
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    // TODO(email-provider): replace this mailto fallback with a fetch to
    // /api/contact (or a provider like Resend/Formspree) once configured.
    const subject = `Project Inquiry — ${values.service || "General"}`;
    const body = [
      `Name: ${values.name}`,
      `Company: ${values.company || "—"}`,
      `Email: ${values.email}`,
      `Phone: ${values.phone || "—"}`,
      `Country: ${values.country || "—"}`,
      `Service of Interest: ${values.service || "—"}`,
      "",
      "Project Requirements:",
      values.message,
    ].join("\n");
    const mailto = `mailto:${contact.emails[1]}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setSubmitted(true);
    window.location.href = mailto;
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-sm border border-neutral bg-white p-6 sm:p-8"
      aria-labelledby="contact-form-heading"
    >
      <h2
        id="contact-form-heading"
        className="font-heading text-xl font-bold tracking-tight text-charcoal-deep"
      >
        {contactPage.formHeading}
      </h2>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <Field label="Full Name" name="name" error={errors.name} required>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={(e) => update("name", e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={getInputClass(Boolean(errors.name))}
          />
        </Field>

        <Field label="Company Name" name="company">
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            value={values.company}
            onChange={(e) => update("company", e.target.value)}
            className={getInputClass(false)}
          />
        </Field>

        <Field label="Email Address" name="email" error={errors.email} required>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={getInputClass(Boolean(errors.email))}
          />
        </Field>

        <Field label="Phone Number" name="phone">
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(e) => update("phone", e.target.value)}
            className={getInputClass(false)}
          />
        </Field>

        <Field label="Country" name="country">
          <input
            id="country"
            name="country"
            type="text"
            autoComplete="country-name"
            value={values.country}
            onChange={(e) => update("country", e.target.value)}
            className={getInputClass(false)}
          />
        </Field>

        <Field label="Service of Interest" name="service">
          <select
            id="service"
            name="service"
            value={values.service}
            onChange={(e) => update("service", e.target.value)}
            className={getInputClass(false)}
          >
            {serviceOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </Field>

        <div className="sm:col-span-2">
          <Field
            label="Project Requirements"
            name="message"
            error={errors.message}
            required
          >
            <textarea
              id="message"
              name="message"
              rows={5}
              value={values.message}
              onChange={(e) => update("message", e.target.value)}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "message-error" : undefined}
              className={`${getInputClass(Boolean(errors.message))} resize-y`}
            />
          </Field>
        </div>
      </div>

      <Button type="submit" size="lg" className="mt-6">
        {contactPage.submitLabel}
      </Button>

      <p className="mt-4 text-xs leading-relaxed text-charcoal/60">
        {contactPage.fallbackNote}
      </p>
      {submitted ? (
        <div
          role="status"
          className="ms-feedback-in mt-4 flex items-start gap-2.5 rounded-sm border-l-2 border-gold bg-surface px-4 py-3 text-sm font-medium text-charcoal-deep"
        >
          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-gold-text" aria-hidden="true" />
          <p>
            Opening your email client with the inquiry pre-filled. If nothing
            happens, email us directly at{" "}
            <a
              href={`mailto:${contact.emails[1]}`}
              className="text-gold-text underline underline-offset-2"
            >
              {contact.emails[1]}
            </a>
            .
          </p>
        </div>
      ) : null}
    </form>
  );
}
