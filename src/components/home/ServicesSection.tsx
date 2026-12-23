import Link from "next/link";
import { AlertCircle, ArrowRight, Inbox } from "lucide-react";
import { fetchServices } from "@/lib/api/services";
import type { Service } from "@/types/service";
import ServiceIcon from "./ServiceIcon";
import ServicesRetryButton from "./ServicesRetryButton";

export default async function ServicesSection() {
  let services: Service[] = [];
  let loadError = false;

  try {
    const result = await fetchServices();
    services = result.data;
  } catch (error) {
    console.error("Failed to load services for homepage:", error);
    loadError = true;
  }

  return (
    <section className="services-section" aria-labelledby="services-heading">
      <div className="page-container">
        <div className="services-header">
          <h2 id="services-heading" className="services-title">
            Explore Our Popular Services
          </h2>
          <p className="services-description">
            Find the right professionals for your everyday needs. Explore our wide range of reliable services and get the help you need.
          </p>
        </div>

        {loadError ? (
          <div className="services-state" role="alert">
            <span className="services-state-icon" aria-hidden="true">
              <AlertCircle size={28} />
            </span>
            <h3>Unable to load services</h3>
            <p>We couldn&apos;t reach the service directory right now. Please try again shortly.</p>
            <ServicesRetryButton />
          </div>
        ) : services.length === 0 ? (
          <div className="services-state">
            <span className="services-state-icon" aria-hidden="true">
              <Inbox size={28} />
            </span>
            <h3>No services available right now</h3>
            <p>Please check back soon as we add more services to QuickServe.</p>
          </div>
        ) : (
          <div className="services-grid">
            {services.map((service) => (
              <article className="service-card" key={service._id}>
                <div className="service-icon-wrap">
                  <ServiceIcon name={service.icon} />
                </div>
                <h3 className="service-name">{service.name}</h3>
                <p className="service-description-text">{service.description}</p>
                <Link
                  className="service-link"
                  href={`/services?category=${service.slug}`}
                >
                  Explore Service
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        )}

        <div className="services-footer">
          <Link className="hero-secondary-button services-view-all" href="/services">
            View All Services
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
