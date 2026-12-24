import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { formatPrice } from "@/lib/format";
import type { Service } from "@/types/service";
import ServiceIcon from "@/components/home/ServiceIcon";

export default function ServiceCard({ service }: { service: Service }) {
  const isAvailable = service.available !== false;

  return (
    <article className="catalog-card">
      <div className="catalog-media">
        {service.image ? (
          <Image
            src={service.image}
            alt={`${service.name} service illustration`}
            width={640}
            height={360}
            className="catalog-image"
            sizes="(max-width: 480px) 100vw, (max-width: 1100px) 50vw, 33vw"
            unoptimized={service.image.startsWith("http")}
          />
        ) : (
          <div className="catalog-media-fallback">
            <ServiceIcon name={service.icon} />
          </div>
        )}
        <span className={`availability-badge${isAvailable ? "" : " is-unavailable"}`}>
          <span className="availability-dot" aria-hidden="true" />
          {isAvailable ? "Available" : "Unavailable"}
        </span>
      </div>

      <div className="catalog-body">
        <span className="catalog-category">{service.category}</span>
        <h3 className="catalog-name">{service.name}</h3>
        <p className="catalog-description">{service.description}</p>

        <div className="catalog-meta">
          <span className="catalog-price">{formatPrice(service.price)}</span>
          {service.provider && (
            <span className="catalog-provider">
              <Star size={14} className="provider-star" aria-hidden="true" />
              {service.provider.name}
              <span className="provider-rating">({service.provider.rating})</span>
            </span>
          )}
        </div>

        <Link className="catalog-details-link" href={`/services/${service._id}`}>
          View Details
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
