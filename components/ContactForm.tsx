"use client";

import { FormEvent, useState } from "react";
import { budgetRanges, serviceTypes, type BudgetCurrency, type ServiceType } from "@/lib/contact";
import { CircuitUnderlay } from "./CircuitUnderlay";

type Status = "idle" | "sending" | "success" | "error";
type FieldName = "name" | "email" | "company" | "serviceType" | "message" | "budget";
type FieldErrors = Partial<Record<FieldName | "form", string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getValue(formData: FormData, field: FieldName) {
  return String(formData.get(field) ?? "").trim();
}

const maxMessageLength = 5000;

function validateContactForm(formData: FormData) {
  const errors: FieldErrors = {};
  const values = {
    name: getValue(formData, "name"),
    email: getValue(formData, "email"),
    company: getValue(formData, "company"),
    message: getValue(formData, "message"),
    budget: getValue(formData, "budget"),
  };

  if (values.name.length < 2) {
    errors.name = "Enter your name.";
  } else if (values.name.length > 100) {
    errors.name = "Name must be 100 characters or fewer.";
  }

  if (!values.email) {
    errors.email = "Enter your email address.";
  } else if (!emailPattern.test(values.email)) {
    errors.email = "Enter a valid email address.";
  }

  if (values.company.length > 150) {
    errors.company = "Company or project must be 150 characters or fewer.";
  }

  if (values.message.length < 20) {
    errors.message = "Share at least 20 characters about the project.";
  } else if (values.message.length > maxMessageLength) {
    errors.message = `Message must be ${maxMessageLength} characters or fewer.`;
  }

  if (values.budget.length > 100) {
    errors.budget = "Budget range must be 100 characters or fewer.";
  }

  return { errors, values };
}

export function ContactForm({
  messageLabel = "What needs to move forward?",
  enquiry,
  submitLabel = "Send Project Brief",
}: {
  messageLabel?: string;
  enquiry?: {
    defaultServiceType: ServiceType;
    servicePrompts: Partial<Record<ServiceType, string>>;
    budgetCurrency: BudgetCurrency;
  };
  submitLabel?: string;
} = {}) {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [selectedServiceType, setSelectedServiceType] = useState(enquiry?.defaultServiceType);
  const servicePrompt = selectedServiceType && enquiry?.servicePrompts[selectedServiceType];
  const projectPrompt = servicePrompt ?? messageLabel;
  const currency = enquiry?.budgetCurrency ?? "INR";
  const currencySymbol = currency === "INR" ? "₹" : "$";

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setErrors({});

    const form = event.currentTarget;
    const formData = new FormData(form);
    const { errors: nextErrors, values } = validateContactForm(formData);

    if (Object.keys(nextErrors).length) {
      setStatus("error");
      setErrors(nextErrors);
      setMessage("Please fix the highlighted fields.");
      return;
    }

    setStatus("sending");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          serviceType: selectedServiceType,
          website: String(formData.get("website") ?? ""),
        }),
      });
      const data = await response.json();

      if (!response.ok) {
        if (data.errors && typeof data.errors === "object") {
          setErrors(data.errors);
        }
        throw new Error(data.error || "Message could not be sent.");
      }

      form.reset();
      setSelectedServiceType(enquiry?.defaultServiceType);
      setStatus("success");
      setMessage("Message sent. I'll get back to you shortly.");
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Message could not be sent.");
    }
  }

  return (
    <form
      className="contact-form"
      onSubmit={onSubmit}
      noValidate
      suppressHydrationWarning
    >
      <div className="field-row">
        <label className={errors.name ? "has-error" : undefined}>
          <span><CircuitUnderlay size="compact">Name</CircuitUnderlay></span>
          <input
            name="name"
            required
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            suppressHydrationWarning
          />
          {errors.name ? (
            <strong id="contact-name-error" className="field-error">
              {errors.name}
            </strong>
          ) : null}
        </label>
        <label className={errors.email ? "has-error" : undefined}>
          <span><CircuitUnderlay size="compact">Email</CircuitUnderlay></span>
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            suppressHydrationWarning
          />
          {errors.email ? (
            <strong id="contact-email-error" className="field-error">
              {errors.email}
            </strong>
          ) : null}
        </label>
      </div>
      <label className={errors.company ? "has-error" : undefined}>
        <span><CircuitUnderlay size="compact">Company or project</CircuitUnderlay></span>
        <input
          name="company"
          maxLength={150}
          aria-invalid={Boolean(errors.company)}
          aria-describedby={errors.company ? "contact-company-error" : undefined}
          suppressHydrationWarning
        />
        {errors.company ? (
          <strong id="contact-company-error" className="field-error">
            {errors.company}
          </strong>
        ) : null}
      </label>
      {enquiry ? (
        <label className={errors.serviceType ? "has-error" : undefined}>
          <span id="contact-service-type-label"><CircuitUnderlay size="compact">Service type</CircuitUnderlay></span>
          <select
            name="serviceType"
            value={selectedServiceType}
            onChange={(event) => setSelectedServiceType(event.target.value as ServiceType)}
            aria-labelledby="contact-service-type-label"
            aria-invalid={Boolean(errors.serviceType)}
            aria-describedby={errors.serviceType ? "contact-service-type-error" : undefined}
          >
            {serviceTypes.map((type) => <option key={type}>{type}</option>)}
          </select>
          {errors.serviceType ? (
            <strong id="contact-service-type-error" className="field-error">
              {errors.serviceType}
            </strong>
          ) : null}
        </label>
      ) : null}
      <label className={errors.message ? "has-error" : undefined}>
        <span><CircuitUnderlay size="compact">{projectPrompt}</CircuitUnderlay></span>
        <textarea
          name="message"
          rows={6}
          required
          minLength={20}
          maxLength={maxMessageLength}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          suppressHydrationWarning
        />
        {errors.message ? (
          <strong id="contact-message-error" className="field-error">
            {errors.message}
          </strong>
        ) : null}
      </label>
      <label className={errors.budget ? "has-error" : undefined}>
        <span id="contact-budget-label">
          <CircuitUnderlay size="compact">{enquiry ? `Budget range (${currencySymbol})` : "Budget range"}</CircuitUnderlay>
          <em><CircuitUnderlay size="compact">optional</CircuitUnderlay></em>
        </span>
        <select
          name="budget"
          defaultValue=""
          aria-labelledby="contact-budget-label"
          aria-invalid={Boolean(errors.budget)}
          aria-describedby={errors.budget ? "contact-budget-error" : undefined}
          suppressHydrationWarning
        >
          <option value="" disabled>
            Select a range
          </option>
          {budgetRanges[currency].map((range) => (
            <option key={range} value={range}>
              {enquiry ? range.replaceAll(`${currency} `, currencySymbol).replace("-", "–") : range}
            </option>
          ))}
          <option>Not defined yet</option>
        </select>
        {errors.budget ? (
          <strong id="contact-budget-error" className="field-error">
            {errors.budget}
          </strong>
        ) : null}
      </label>
      <input
        className="honeypot"
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        suppressHydrationWarning
      />
      <div className="form-footer">
        <button className="button button-primary" type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending..." : submitLabel}
        </button>
        <p className={`form-status ${status}`} aria-live="polite">
          <CircuitUnderlay size="compact">{errors.form || message}</CircuitUnderlay>
        </p>
      </div>
    </form>
  );
}
