"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { submitProviderApplicationAction } from "@/app/become-a-provider/actions";
import ServicesRetryButton from "@/components/home/ServicesRetryButton";
import type { ProviderApplicationInput } from "@/types/providerApplication";

type FieldName = keyof ProviderApplicationInput;
type FormStatus = "idle" | "submitting" | "success" | "error";

const EMPTY_VALUES: ProviderApplicationInput = {
  fullName: "",
  email: "",
  phone: "",
  serviceCategory: "",
  experience: "",
  address: "",
  shortDescription: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[+]?[\d\s()-]{7,20}$/;

interface ProviderApplicationFormProps {
  categories: string[];
  categoryError: string | null;
}

function validateForm(
  values: ProviderApplicationInput,
  categories: string[]
): Record<string, string> {
  const errors: Record<string, string> = {};

  if (values.fullName.trim().length < 2 || values.fullName.trim().length > 100) {
    errors.fullName = "Enter your full name (2-100 characters).";
  }
  if (!EMAIL_PATTERN.test(values.email.trim()) || values.email.trim().length > 150) {
    errors.email = "Enter a valid email address.";
  }
  const phone = values.phone.trim();
  if (
    !PHONE_PATTERN.test(phone) ||
    phone.replace(/\D/g, "").length < 7 ||
    phone.replace(/\D/g, "").length > 15
  ) {
    errors.phone = "Enter a valid phone number (7-15 digits).";
  }
  if (!categories.includes(values.serviceCategory)) {
    errors.serviceCategory = "Select a service category.";
  }
  const experience = Number(values.experience);
  if (
    String(values.experience).trim() === "" ||
    !Number.isInteger(experience) ||
    experience < 0 ||
    experience > 50
  ) {
    errors.experience = "Enter whole years of experience (0-50).";
  }
  const address = values.address.trim();
  if (address.length < 5 || address.length > 200) {
    errors.address = "Enter your address (5-200 characters).";
  }
  const description = values.shortDescription.trim();
  if (description.length < 10 || description.length > 500) {
    errors.shortDescription = "Write a short description (10-500 characters).";
  }

  return errors;
}

export default function ProviderApplicationForm({
  categories,
  categoryError,
}: ProviderApplicationFormProps) {
  const [values, setValues] = useState<ProviderApplicationInput>(EMPTY_VALUES);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<FormStatus>("idle");
  const [formMessage, setFormMessage] = useState("");

  function updateField(name: FieldName, value: string) {
    setValues((current) => ({ ...current, [name]: value }));
    setFieldErrors((current) => {
      if (!current[name]) return current;
      const next = { ...current };
      delete next[name];
      return next;
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    const errors = validateForm(values, categories);
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      setStatus("error");
      setFormMessage("Please fix the highlighted fields and try again.");
      return;
    }

    setStatus("submitting");
    setFormMessage("");

    try {
      const result = await submitProviderApplicationAction({
        ...values,
        fullName: values.fullName.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        address: values.address.trim(),
        shortDescription: values.shortDescription.trim(),
        experience: Number(values.experience),
      });

      if (result.ok) {
        setValues(EMPTY_VALUES);
        setFieldErrors({});
        setStatus("success");
        setFormMessage(result.message);
      } else {
        setFieldErrors(result.fieldErrors ?? {});
        setFormMessage(result.message);
        setStatus("error");
      }
    } catch (error) {
      setFormMessage(
        error instanceof Error
          ? error.message
          : "Unable to submit your application right now."
      );
      setStatus("error");
    }
  }

  function startNewApplication() {
    setValues(EMPTY_VALUES);
    setFieldErrors({});
    setFormMessage("");
    setStatus("idle");
  }

  const categoriesUnavailable = categoryError !== null || categories.length === 0;
  const submitting = status === "submitting";

  return (
    <div className="provider-form-card">
      <div className="provider-card-header">
        <h2 className="provider-form-title">Provider Application</h2>
        <p className="provider-form-subtitle">
          Tell us about yourself and the service you offer. Our team will review your application.
        </p>
      </div>

      {categoryError && (
        <div className="provider-alert is-error" role="alert">
          <AlertCircle size={18} aria-hidden="true" />
          <div>
            <p>Could not load service categories: {categoryError}</p>
            <ServicesRetryButton />
          </div>
        </div>
      )}

      {status === "success" && (
        <div className="provider-alert is-success" role="status">
          <CheckCircle2 size={20} aria-hidden="true" />
          <div>
            <p className="provider-alert-title">Application submitted!</p>
            <p>{formMessage}</p>
            <div className="provider-alert-actions">
              <button
                type="button"
                className="hero-secondary-button provider-small-button"
                onClick={startNewApplication}
              >
                Submit Another Application
              </button>
              <Link className="catalog-details-link" href="/services">
                Browse Services
              </Link>
            </div>
          </div>
        </div>
      )}

      {status === "error" && formMessage && (
        <div className="provider-alert is-error" role="alert">
          <AlertCircle size={20} aria-hidden="true" />
          <div>
            <p>{formMessage}</p>
            {Object.keys(fieldErrors).length > 0 && (
              <p className="provider-alert-hint">
                Check the highlighted fields below.
              </p>
            )}
          </div>
        </div>
      )}

      <form className="provider-form" onSubmit={handleSubmit} noValidate>
        <div className="provider-form-grid">
          <label className="filter-field">
            <span className="filter-label">Full Name *</span>
            <input
              className="filter-input"
              type="text"
              name="fullName"
              autoComplete="name"
              maxLength={100}
              placeholder="Your full name"
              value={values.fullName}
              onChange={(event) => updateField("fullName", event.target.value)}
              aria-invalid={Boolean(fieldErrors.fullName)}
              aria-describedby={fieldErrors.fullName ? "fullName-error" : undefined}
              disabled={submitting}
              required
            />
            {fieldErrors.fullName && (
              <span className="provider-field-error" id="fullName-error">
                {fieldErrors.fullName}
              </span>
            )}
          </label>

          <label className="filter-field">
            <span className="filter-label">Email *</span>
            <input
              className="filter-input"
              type="email"
              name="email"
              autoComplete="email"
              maxLength={150}
              placeholder="you@example.com"
              value={values.email}
              onChange={(event) => updateField("email", event.target.value)}
              aria-invalid={Boolean(fieldErrors.email)}
              aria-describedby={fieldErrors.email ? "email-error" : undefined}
              disabled={submitting}
              required
            />
            {fieldErrors.email && (
              <span className="provider-field-error" id="email-error">
                {fieldErrors.email}
              </span>
            )}
          </label>

          <label className="filter-field">
            <span className="filter-label">Phone *</span>
            <input
              className="filter-input"
              type="tel"
              name="phone"
              autoComplete="tel"
              maxLength={20}
              placeholder="+880 1XXX-XXXXXX"
              value={values.phone}
              onChange={(event) => updateField("phone", event.target.value)}
              aria-invalid={Boolean(fieldErrors.phone)}
              aria-describedby={fieldErrors.phone ? "phone-error" : undefined}
              disabled={submitting}
              required
            />
            {fieldErrors.phone && (
              <span className="provider-field-error" id="phone-error">
                {fieldErrors.phone}
              </span>
            )}
          </label>

          <label className="filter-field">
            <span className="filter-label">Service Category *</span>
            <select
              className="filter-input"
              name="serviceCategory"
              value={values.serviceCategory}
              onChange={(event) => updateField("serviceCategory", event.target.value)}
              aria-invalid={Boolean(fieldErrors.serviceCategory)}
              aria-describedby={
                fieldErrors.serviceCategory ? "serviceCategory-error" : undefined
              }
              disabled={submitting || categoriesUnavailable}
              required
            >
              <option value="">
                {categoriesUnavailable ? "Categories unavailable" : "Select a category"}
              </option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
            {fieldErrors.serviceCategory && (
              <span className="provider-field-error" id="serviceCategory-error">
                {fieldErrors.serviceCategory}
              </span>
            )}
          </label>

          <label className="filter-field">
            <span className="filter-label">Experience (Years) *</span>
            <input
              className="filter-input"
              type="number"
              name="experience"
              min="0"
              max="50"
              step="1"
              placeholder="e.g. 3"
              value={values.experience}
              onChange={(event) => updateField("experience", event.target.value)}
              aria-invalid={Boolean(fieldErrors.experience)}
              aria-describedby={fieldErrors.experience ? "experience-error" : undefined}
              disabled={submitting}
              required
            />
            {fieldErrors.experience && (
              <span className="provider-field-error" id="experience-error">
                {fieldErrors.experience}
              </span>
            )}
          </label>

          <label className="filter-field">
            <span className="filter-label">Address *</span>
            <input
              className="filter-input"
              type="text"
              name="address"
              autoComplete="street-address"
              maxLength={200}
              placeholder="Your area, city"
              value={values.address}
              onChange={(event) => updateField("address", event.target.value)}
              aria-invalid={Boolean(fieldErrors.address)}
              aria-describedby={fieldErrors.address ? "address-error" : undefined}
              disabled={submitting}
              required
            />
            {fieldErrors.address && (
              <span className="provider-field-error" id="address-error">
                {fieldErrors.address}
              </span>
            )}
          </label>

          <label className="filter-field provider-field-full">
            <span className="filter-label">Short Description *</span>
            <textarea
              className="filter-input provider-textarea"
              name="shortDescription"
              rows={4}
              maxLength={500}
              placeholder="Briefly describe your skills and the services you provide..."
              value={values.shortDescription}
              onChange={(event) => updateField("shortDescription", event.target.value)}
              aria-invalid={Boolean(fieldErrors.shortDescription)}
              aria-describedby={
                fieldErrors.shortDescription ? "shortDescription-error" : undefined
              }
              disabled={submitting}
              required
            />
            {fieldErrors.shortDescription && (
              <span className="provider-field-error" id="shortDescription-error">
                {fieldErrors.shortDescription}
              </span>
            )}
          </label>
        </div>

        <div className="provider-form-footer">
          <button
            className="hero-primary-button provider-submit-button"
            type="submit"
            disabled={submitting || categoriesUnavailable}
          >
            {submitting ? (
              <>
                <Loader2 size={18} className="provider-spin" aria-hidden="true" />
                Submitting...
              </>
            ) : (
              <>
                <Send size={17} aria-hidden="true" />
                Submit Application
              </>
            )}
          </button>
          <p className="provider-form-note">
            Fields marked * are required. Your details are only used to review your application.
          </p>
        </div>
      </form>
    </div>
  );
}
