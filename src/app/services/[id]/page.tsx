import Image from "next/image";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  BriefcaseBusiness,
  CheckCircle2,
  Star,
} from "lucide-react";
import { fetchServiceById, ServiceApiError } from "@/lib/api/services";
import { formatPrice } from "@/lib/format";
import type { Service } from "@/types/service";
import ServiceIcon from "@/components/home/ServiceIcon";
import ServicesRetryButton from "@/components/home/ServicesRetryButton";

export const dynamic = "force-dynamic";

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  let service: Service | null = null;
  let status: "ready" | "invalid" | "not_found" | "error" = "ready";
  let errorMessage = "";

  try {
    const result = await fetchServiceById(id);
    service = result.data;
    if (!service) status = "not_found";
  } catch (error) {
    const apiError = error instanceof ServiceApiError ? error : null;
    if (apiError?.status === 400) status = "invalid";
    else if (apiError?.status === 404) status = "not_found";
    else {
      status = "error";
      errorMessage =
        error instanceof Error
          ? error.message
          : "Unable to load service details right now.";
    }
  }

  if (status !== "ready" || !service) {
    const title =
      status === "invalid"
        ? "Invalid service ID"
        : status === "not_found"
          ? "Service not found"
          : "Unable to load service details";
    const description =
      status === "invalid"
        ? "The service link appears to be invalid. Please browse all services instead."
        : status === "not_found"
          ? "This service is no longer available or does not exist."
          : errorMessage;

    return (
      <main aria-label="Service details">
        <section className="detail-section">
          <div className="page-container">
            <div className="services-state" role={status === "error" ? "alert" : undefined}>
              <span className="services-state-icon" aria-hidden="true">
                <AlertCircle size={28} />
              </span>
              <h1>{title}</h1>
              <p>{description}</p>
              <div className="detail-state-actions">
                <Link className="hero-secondary-button" href="/services">
                  Back to All Services
                </Link>
                {status === "error" && <ServicesRetryButton />}
              </div>
            </div>
          </div>
        </section>
      </main>
    );
  }

  const isAvailable = service.available !== false;

  return (
    <main aria-label={`${service.name} details`}>
      <section className="detail-section" aria-labelledby="detail-heading">
        <div className="page-container">
          <Link className="detail-back-link" href="/services">
            <ArrowLeft size={16} aria-hidden="true" />
            Back to All Services
          </Link>

          <div className="detail-grid">
            <div className="detail-media">
              {service.image ? (
                <Image
                  src={service.image}
                  alt={`${service.name} service illustration`}
                  width={640}
                  height={360}
                  className="detail-image"
                  sizes="(max-width: 820px) 100vw, 50vw"
                  priority
                  unoptimized={service.image.startsWith("http")}
                />
              ) : (
                <div className="detail-media-fallback">
                  <ServiceIcon name={service.icon} />
                </div>
              )}
            </div>

            <div className="detail-info">
              <div className="detail-badges">
                <span className="catalog-category">{service.category}</span>
                <span className={`availability-badge${isAvailable ? "" : " is-unavailable"}`}>
                  <span className="availability-dot" aria-hidden="true" />
                  {isAvailable ? "Available" : "Unavailable"}
                </span>
              </div>

              <h1 id="detail-heading" className="detail-title">
                {service.name}
              </h1>

              <p className="detail-description">{service.description}</p>

              <div className="detail-price-block">
                <span className="detail-label">Starting Price</span>
                <span className="detail-price">{formatPrice(service.price)}</span>
              </div>

              {service.provider && (
                <div className="detail-provider">
                  <span className="detail-provider-icon" aria-hidden="true">
                    <BriefcaseBusiness size={20} />
                  </span>
                  <div>
                    <span className="detail-label">Service Provider</span>
                    <p className="detail-provider-name">{service.provider.name}</p>
                    <p className="detail-provider-meta">
                      <Star size={14} className="provider-star" aria-hidden="true" />
                      {service.provider.rating} rating
                      {" · "}
                      {service.provider.completedJobs} completed jobs
                    </p>
                  </div>
                </div>
              )}

              <div className="detail-actions">
                <button
                  className="hero-primary-button"
                  type="button"
                  disabled={!isAvailable}
                >
                  <CheckCircle2 size={18} aria-hidden="true" />
                  Book Service
                </button>
                {!isAvailable && (
                  <p className="detail-unavailable-note">
                    This service is currently unavailable.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
