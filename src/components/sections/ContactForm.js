"use client";

import { useState } from "react";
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

const inputClass =
  "mt-1.5 block w-full rounded-sm border border-navy/20 bg-white px-3.5 py-2.5 text-sm text-navy placeholder:text-navy/40 focus:border-orange focus:outline-2 focus:outline-orange/60";

function Field({ label, name, error, required, children }) {
  return (
    <div>
      <label
        htmlFor={name}
        className="font-heading text-sm font-semibold text-navy"
      >
        {label}
        {required ? (
          <span className="ml-0.5 text-orange" aria-hidden="true">
            *
          </span>
        ) : null}
      </label>
      {children}
      {error ? (
        <p id={`${name}-error`} className="mt-1.5 text-xs font-medium text-red-700">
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
      className="rounded-sm border border-navy/10 bg-white p-6 sm:p-8"
      aria-labelledby="contact-form-heading"
    >
      <h2
        id="contact-form-heading"
        className="font-heading text-xl font-bold tracking-tight text-navy"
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
            className={inputClass}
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
            className={inputClass}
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
            className={inputClass}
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
            className={inputClass}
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
            className={inputClass}
          />
        </Field>

        <Field label="Service of Interest" name="service">
          <select
            id="service"
            name="service"
            value={values.service}
            onChange={(e) => update("service", e.target.value)}
            className={inputClass}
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
              className={`${inputClass} resize-y`}
            />
          </Field>
        </div>
      </div>

      <Button type="submit" size="lg" className="mt-6">
        {contactPage.submitLabel}
      </Button>

      <p className="mt-4 text-xs leading-relaxed text-navy/55">
        {contactPage.fallbackNote}
      </p>
      {submitted ? (
        <p role="status" className="mt-3 text-sm font-medium text-navy">
          Opening your email client with the inquiry pre-filled. If nothing
          happens, email us directly at{" "}
          <a
            href={`mailto:${contact.emails[1]}`}
            className="text-accent-text underline underline-offset-2"
          >
            {contact.emails[1]}
          </a>
          .
        </p>
      ) : null}
    </form>
  );
}
