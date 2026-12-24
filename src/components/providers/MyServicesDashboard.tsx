"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import Image from "next/image";
import {
  AlertCircle,
  BriefcaseBusiness,
  CheckCircle2,
  Inbox,
  Loader2,
  Pencil,
  Plus,
  RefreshCw,
  Trash2,
  X,
} from "lucide-react";
import {
  deleteProviderServiceAction,
  fetchProviderServicesAction,
} from "@/app/my-services/actions";
import { formatPrice } from "@/lib/format";
import ServicesRetryButton from "@/components/home/ServicesRetryButton";
import ProviderServiceForm from "./ProviderServiceForm";
import type { Service } from "@/types/service";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface Banner {
  type: "success" | "error";
  text: string;
}

interface MyServicesDashboardProps {
  initialServices: Service[];
  initialProviderEmail: string;
  initialError: string | null;
  categories: string[];
  categoryError: string | null;
}

export default function MyServicesDashboard({
  initialServices,
  initialProviderEmail,
  initialError,
  categories,
  categoryError,
}: MyServicesDashboardProps) {
  const router = useRouter();
  const [providerEmail, setProviderEmail] = useState(initialProviderEmail);
  const [services, setServices] = useState<Service[]>(initialServices);
  const [loading, setLoading] = useState(false);
  const [banner, setBanner] = useState<Banner | null>(
    initialError ? { type: "error", text: initialError } : null
  );
  const [showForm, setShowForm] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [formKey, setFormKey] = useState(0);
  const [pendingDelete, setPendingDelete] = useState<Service | null>(null);
  const [deleting, setDeleting] = useState(false);

  async function refreshServices(email: string, successMessage?: string) {
    const result = await fetchProviderServicesAction(email);
    if (!result.ok) {
      setBanner({ type: "error", text: result.message });
      return false;
    }
    setServices(result.data);
    setBanner({ type: "success", text: successMessage ?? result.message });
    return true;
  }

  async function handleLoadServices(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = providerEmail.trim().toLowerCase();
    setProviderEmail(email);

    if (!EMAIL_PATTERN.test(email)) {
      setBanner({ type: "error", text: "Enter a valid provider email address." });
      return;
    }

    setLoading(true);
    setBanner(null);
    try {
      await refreshServices(email);
      router.replace(`/my-services?providerEmail=${encodeURIComponent(email)}`, {
        scroll: false,
      });
    } catch (error) {
      setBanner({
        type: "error",
        text: error instanceof Error ? error.message : "Unable to load services right now.",
      });
    } finally {
      setLoading(false);
    }
  }

  function openAddForm() {
    setEditingService(null);
    setFormKey((key) => key + 1);
    setShowForm(true);
    setBanner(null);
  }

  function openEditForm(service: Service) {
    setEditingService(service);
    setFormKey((key) => key + 1);
    setShowForm(true);
    setBanner(null);
  }

  function closeForm() {
    setShowForm(false);
    setEditingService(null);
  }

  async function handleSaved(message: string, savedProviderEmail: string) {
    closeForm();
    const email = savedProviderEmail.trim().toLowerCase();
    setProviderEmail(email);
    setLoading(true);
    try {
      await refreshServices(email, message);
      router.replace(`/my-services?providerEmail=${encodeURIComponent(email)}`, {
        scroll: false,
      });
    } catch (error) {
      setBanner({
        type: "error",
        text: error instanceof Error ? error.message : message,
      });
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete() {
    if (!pendingDelete || deleting) return;
    setDeleting(true);
    setBanner(null);

    try {
      const result = await deleteProviderServiceAction(pendingDelete._id);
      if (result.ok) {
        setPendingDelete(null);
        if (editingService?._id === pendingDelete._id) closeForm();
        setLoading(true);
        try {
          await refreshServices(providerEmail.trim().toLowerCase(), result.message);
        } finally {
          setLoading(false);
        }
      } else {
        setBanner({ type: "error", text: result.message });
        setPendingDelete(null);
      }
    } catch (error) {
      setBanner({
        type: "error",
        text: error instanceof Error ? error.message : "Unable to delete the service right now.",
      });
      setPendingDelete(null);
    } finally {
      setDeleting(false);
    }
  }

  const categoriesUnavailable = categoryError !== null || categories.length === 0;

  return (
    <main aria-label="My services dashboard">
      <section className="dashboard-section" aria-labelledby="dashboard-heading">
        <div className="page-container">
          <div className="dashboard-header">
            <div>
              <span className="hero-badge">
                <BriefcaseBusiness size={16} aria-hidden="true" />
                Provider Dashboard
              </span>
              <h1 id="dashboard-heading" className="dashboard-title">
                My Services
              </h1>
              <p className="dashboard-description">
                Manage the services you offer on QuickServe. Add new listings, update details, or
                remove services anytime.
              </p>
            </div>
            <button
              type="button"
              className="hero-primary-button dashboard-add-button"
              onClick={openAddForm}
              disabled={categoriesUnavailable}
            >
              <Plus size={18} aria-hidden="true" />
              Add New Service
            </button>
          </div>

          <form className="dashboard-email-bar" onSubmit={handleLoadServices} noValidate>
            <label className="filter-field dashboard-email-field">
              <span className="filter-label">Provider Email</span>
              <input
                className="filter-input"
                type="email"
                name="providerEmail"
                autoComplete="email"
                maxLength={150}
                placeholder="you@example.com"
                value={providerEmail}
                onChange={(event) => setProviderEmail(event.target.value)}
                disabled={loading}
                required
              />
            </label>
            <button
              className="hero-secondary-button dashboard-load-button"
              type="submit"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 size={17} className="provider-spin" aria-hidden="true" />
                  Loading...
                </>
              ) : (
                <>
                  <RefreshCw size={16} aria-hidden="true" />
                  Load Services
                </>
              )}
            </button>
          </form>

          {categoryError && (
            <div className="provider-alert is-error" role="alert">
              <AlertCircle size={18} aria-hidden="true" />
              <div>
                <p>Could not load service categories: {categoryError}</p>
                <ServicesRetryButton />
              </div>
            </div>
          )}

          {banner && (
            <div
              className={`provider-alert ${banner.type === "success" ? "is-success" : "is-error"}`}
              role={banner.type === "success" ? "status" : "alert"}
            >
              {banner.type === "success" ? (
                <CheckCircle2 size={18} aria-hidden="true" />
              ) : (
                <AlertCircle size={18} aria-hidden="true" />
              )}
              <p>{banner.text}</p>
            </div>
          )}

          {showForm && (
            <div className="provider-form-card dashboard-form-panel">
              <ProviderServiceForm
                key={formKey}
                categories={categories}
                providerEmail={providerEmail.trim()}
                initialService={editingService}
                onSaved={handleSaved}
                onCancel={closeForm}
              />
            </div>
          )}

          <div className="catalog-results-bar" aria-live="polite">
            <p>
              <strong>{services.length}</strong>{" "}
              {services.length === 1 ? "service" : "services"} listed
              {providerEmail.trim() ? ` for ${providerEmail.trim().toLowerCase()}` : ""}
            </p>
          </div>

          {services.length === 0 ? (
            <div className="services-state">
              <span className="services-state-icon" aria-hidden="true">
                <Inbox size={28} />
              </span>
              <h3>No services yet</h3>
              <p>
                {providerEmail.trim()
                  ? "Add your first service using the Add New Service button above."
                  : "Enter your provider email above to view and manage your services."}
              </p>
            </div>
          ) : (
            <div className="catalog-grid">
              {services.map((service) => (
                <article className="catalog-card" key={service._id}>
                  <div className="catalog-media">
                    {service.image ? (
                      <Image
                        src={service.image}
                        alt={`${service.name} service illustration`}
                        width={640}
                        height={360}
                        className="catalog-image"
                        sizes="(max-width: 480px) 100vw, (max-width: 1100px) 50vw, 33vw"
                        unoptimized
                      />
                    ) : (
                      <div className="catalog-media-fallback">
                        <BriefcaseBusiness size={40} aria-hidden="true" />
                      </div>
                    )}
                    <span
                      className={`availability-badge${
                        service.available !== false ? "" : " is-unavailable"
                      }`}
                    >
                      <span className="availability-dot" aria-hidden="true" />
                      {service.available !== false ? "Available" : "Unavailable"}
                    </span>
                  </div>

                  <div className="catalog-body">
                    <span className="catalog-category">{service.category}</span>
                    <h3 className="catalog-name">{service.name}</h3>
                    <p className="catalog-description">{service.description}</p>

                    <div className="catalog-meta">
                      <span className="catalog-price">{formatPrice(service.price)}</span>
                      <span className="catalog-provider">{service.provider?.name}</span>
                    </div>

                    <div className="dashboard-card-actions">
                      <button
                        type="button"
                        className="hero-secondary-button dashboard-action-button"
                        onClick={() => openEditForm(service)}
                        disabled={categoriesUnavailable}
                      >
                        <Pencil size={15} aria-hidden="true" />
                        Edit
                      </button>
                      <button
                        type="button"
                        className="dashboard-delete-button"
                        onClick={() => setPendingDelete(service)}
                      >
                        <Trash2 size={15} aria-hidden="true" />
                        Delete
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {pendingDelete && (
        <div className="dashboard-confirm-backdrop">
          <div
            className="dashboard-confirm-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-dialog-title"
          >
            <button
              type="button"
              className="dashboard-confirm-close"
              aria-label="Close confirmation"
              onClick={() => setPendingDelete(null)}
              disabled={deleting}
            >
              <X size={18} />
            </button>
            <span className="services-state-icon" aria-hidden="true">
              <Trash2 size={24} />
            </span>
            <h2 id="delete-dialog-title">Delete this service?</h2>
            <p>
              <strong>{pendingDelete.name}</strong> will be removed from your listings and the
              public catalog. This cannot be undone.
            </p>
            <div className="dashboard-confirm-actions">
              <button
                type="button"
                className="hero-secondary-button dashboard-action-button"
                onClick={() => setPendingDelete(null)}
                disabled={deleting}
              >
                Cancel
              </button>
              <button
                type="button"
                className="dashboard-delete-button"
                onClick={handleDelete}
                disabled={deleting}
              >
                {deleting ? (
                  <>
                    <Loader2 size={15} className="provider-spin" aria-hidden="true" />
                    Deleting...
                  </>
                ) : (
                  <>
                    <Trash2 size={15} aria-hidden="true" />
                    Yes, Delete
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
