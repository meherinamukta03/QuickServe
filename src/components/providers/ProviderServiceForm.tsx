"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, Loader2, Save } from "lucide-react";
import { saveProviderServiceAction } from "@/app/my-services/actions";
import type { ProviderServiceInput } from "@/types/providerService";
import type { Service } from "@/types/service";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[+]?[\d\s()-]{7,20}$/;
const IMAGE_URL_PATTERN = /^(https?:\/\/\S+|\/[A-Za-z0-9._\/-]+)$/;

interface FormValues {
  name: string;
  description: string;
  category: string;
  price: string;
  image: string;
  available: "true" | "false";
  providerName: string;
  providerEmail: string;
  providerPhone: string;
}

interface ProviderServiceFormProps {
  categories: string[];
  providerEmail: string;
  initialService?: Service | null;
  onSaved: (message: string, providerEmail: string) => void;
  onCancel: () => void;
}

function buildInitialValues(
  providerEmail: string,
  service?: Service | null
): FormValues {
  return {
    name: service?.name ?? "",
    description: service?.description ?? "",
    category: service?.category ?? "",
    price: service?.price !== undefined ? String(service.price) : "",
    image: service?.image ?? "",
    available: service?.available === false ? "false" : "true",
    providerName: service?.provider?.name ?? "",
    providerEmail: service?.provider?.email ?? providerEmail,
    providerPhone: service?.provider?.phone ?? "",
  };
}

function validate(values: FormValues, categories: string[]): Record<string, string> {
  const errors: Record<string, string> = {};

  if (values.name.trim().length < 2 || values.name.trim().length > 100) {
    errors.name = "Service name must be between 2 and 100 characters.";
  }
  if (values.description.trim().length < 10 || values.description.trim().length > 500) {
    errors.description = "Description must be between 10 and 500 characters.";
  }
  if (!categories.includes(values.category)) {
    errors.category = "Select a service category.";
  }
  const price = Number(values.price);
  if (!values.price.trim() || !Number.isFinite(price) || price < 0 || price > 1000000) {
    errors.price = "Enter a price between 0 and 1000000.";
  }
  if (!IMAGE_URL_PATTERN.test(values.image.trim()) || values.image.trim().length > 500) {
    errors.image = "Enter a valid image URL (https://...) or local path (/services/...).";
  }
  if (values.providerName.trim().length < 2 || values.providerName.trim().length > 100) {
    errors.providerName = "Provider name must be between 2 and 100 characters.";
  }
  if (!EMAIL_PATTERN.test(values.providerEmail.trim()) || values.providerEmail.trim().length > 150) {
    errors.providerEmail = "Enter a valid provider email address.";
  }
  const phone = values.providerPhone.trim();
  if (
    phone &&
    (!PHONE_PATTERN.test(phone) ||
      phone.replace(/\D/g, "").length < 7 ||
      phone.replace(/\D/g, "").length > 15)
  ) {
    errors.providerPhone = "Enter a valid phone number (7-15 digits).";
  }

  return errors;
}

const FIELD_LABELS: Record<string, keyof FormValues> = {
  name: "name",
  description: "description",
  category: "category",
  price: "price",
  image: "image",
  "provider.name": "providerName",
  "provider.email": "providerEmail",
  "provider.phone": "providerPhone",
};

export default function ProviderServiceForm({
  categories,
  providerEmail,
  initialService,
  onSaved,
  onCancel,
}: ProviderServiceFormProps) {
  const [values, setValues] = useState<FormValues>(
    buildInitialValues(providerEmail, initialService)
  );
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formMessage, setFormMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function updateField(name: keyof FormValues, value: string) {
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
    if (submitting) return;

    const errors = validate(values, categories);
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      setFormMessage("Please fix the highlighted fields and try again.");
      return;
    }

    setSubmitting(true);
    setFormMessage("");

    const payload: ProviderServiceInput = {
      name: values.name.trim(),
      description: values.description.trim(),
      category: values.category,
      price: Number(values.price),
      image: values.image.trim(),
      available: values.available === "true",
      provider: {
        name: values.providerName.trim(),
        email: values.providerEmail.trim(),
        ...(values.providerPhone.trim() ? { phone: values.providerPhone.trim() } : {}),
      },
    };

    try {
      const result = await saveProviderServiceAction(payload, initialService?._id);
      if (result.ok) {
        onSaved(result.message, payload.provider.email);
      } else {
        const mapped: Record<string, string> = {};
        for (const [key, message] of Object.entries(result.fieldErrors ?? {})) {
          mapped[FIELD_LABELS[key] ?? key] = message;
        }
        setFieldErrors(mapped);
        setFormMessage(result.message);
      }
    } catch (error) {
      setFormMessage(
        error instanceof Error ? error.message : "Unable to save the service right now."
      );
    } finally {
      setSubmitting(false);
    }
  }

  const field = (name: keyof FormValues) => ({
    value: values[name],
    onChange: (event: { target: { value: string } }) => updateField(name, event.target.value),
    "aria-invalid": Boolean(fieldErrors[name]),
    "aria-describedby": fieldErrors[name] ? `${name}-error` : undefined,
    disabled: submitting,
  });

  const errorText = (name: keyof FormValues) =>
    fieldErrors[name] ? (
      <span className="provider-field-error" id={`${name}-error`}>
        {fieldErrors[name]}
      </span>
    ) : null;

  return (
    <form className="provider-form" onSubmit={handleSubmit} noValidate>
      <div className="provider-card-header">
        <h2 className="provider-form-title">
          {initialService ? "Edit Service" : "Add New Service"}
        </h2>
        <p className="provider-form-subtitle">
          {initialService
            ? "Update the details below and save your changes."
            : "Fill in the details to publish a new service."}
        </p>
      </div>

      {formMessage && (
        <div className="provider-alert is-error" role="alert">
          <AlertCircle size={18} aria-hidden="true" />
          <p>{formMessage}</p>
        </div>
      )}

      <div className="provider-form-grid">
        <label className="filter-field">
          <span className="filter-label">Service Name *</span>
          <input
            className="filter-input"
            type="text"
            name="name"
            maxLength={100}
            placeholder="e.g. Kitchen Plumbing Repair"
            required
            {...field("name")}
          />
          {errorText("name")}
        </label>

        <label className="filter-field">
          <span className="filter-label">Category *</span>
          <select className="filter-input" name="category" required {...field("category")}>
            <option value="">Select a category</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          {errorText("category")}
        </label>

        <label className="filter-field">
          <span className="filter-label">Price (৳) *</span>
          <input
            className="filter-input"
            type="number"
            name="price"
            min="0"
            max="1000000"
            step="1"
            placeholder="1500"
            required
            {...field("price")}
          />
          {errorText("price")}
        </label>

        <label className="filter-field">
          <span className="filter-label">Availability *</span>
          <select
            className="filter-input"
            name="available"
            value={values.available}
            onChange={(event) =>
              updateField("available", event.target.value as "true" | "false")
            }
            disabled={submitting}
          >
            <option value="true">Available</option>
            <option value="false">Unavailable</option>
          </select>
        </label>

        <label className="filter-field provider-field-full">
          <span className="filter-label">Description *</span>
          <textarea
            className="filter-input provider-textarea"
            name="description"
            rows={3}
            maxLength={500}
            placeholder="Describe the service you offer..."
            required
            {...field("description")}
          />
          {errorText("description")}
        </label>

        <label className="filter-field provider-field-full">
          <span className="filter-label">Service Image URL *</span>
          <input
            className="filter-input"
            type="text"
            name="image"
            maxLength={500}
            placeholder="https://... or /services/home-repair.svg"
            required
            {...field("image")}
          />
          {errorText("image")}
        </label>

        <label className="filter-field">
          <span className="filter-label">Provider Name *</span>
          <input
            className="filter-input"
            type="text"
            name="providerName"
            maxLength={100}
            placeholder="Your name or business name"
            required
            {...field("providerName")}
          />
          {errorText("providerName")}
        </label>

        <label className="filter-field">
          <span className="filter-label">Provider Email *</span>
          <input
            className="filter-input"
            type="email"
            name="providerEmail"
            maxLength={150}
            placeholder="you@example.com"
            required
            {...field("providerEmail")}
          />
          {errorText("providerEmail")}
        </label>

        <label className="filter-field">
          <span className="filter-label">Provider Phone (Optional)</span>
          <input
            className="filter-input"
            type="tel"
            name="providerPhone"
            maxLength={20}
            placeholder="+880 1XXX-XXXXXX"
            {...field("providerPhone")}
          />
          {errorText("providerPhone")}
        </label>
      </div>

      <div className="provider-form-actions">
        <button
          className="hero-primary-button provider-small-button"
          type="submit"
          disabled={submitting}
        >
          {submitting ? (
            <>
              <Loader2 size={16} className="provider-spin" aria-hidden="true" />
              Saving...
            </>
          ) : (
            <>
              <Save size={16} aria-hidden="true" />
              {initialService ? "Save Changes" : "Add Service"}
            </>
          )}
        </button>
        <button
          className="hero-secondary-button provider-small-button"
          type="button"
          onClick={onCancel}
          disabled={submitting}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
