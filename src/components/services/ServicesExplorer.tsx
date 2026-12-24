import { AlertCircle, Inbox, SearchX } from "lucide-react";
import { fetchServiceCategories, fetchServices } from "@/lib/api/services";
import type { Service, ServiceSort } from "@/types/service";
import ServicesRetryButton from "@/components/home/ServicesRetryButton";
import ServiceCard from "./ServiceCard";
import ServicesFilterBar from "./ServicesFilterBar";

const VALID_SORTS = new Set<ServiceSort>([
  "name_asc",
  "price_asc",
  "price_desc",
  "newest",
  "relevant",
]);

interface ServicesExplorerProps {
  params: Record<string, string | string[] | undefined>;
}

export default async function ServicesExplorer({ params }: ServicesExplorerProps) {
  const pick = (key: string) => {
    const value = params[key];
    return (Array.isArray(value) ? value[0] : value) ?? "";
  };

  const sortRaw = pick("sort");
  const sort: ServiceSort = VALID_SORTS.has(sortRaw as ServiceSort)
    ? (sortRaw as ServiceSort)
    : "name_asc";

  const availableRaw = pick("available").trim();
  const available: "" | "true" | "false" =
    availableRaw === "true" || availableRaw === "false" ? availableRaw : "";

  const query = {
    q: pick("q").trim().slice(0, 100),
    category: pick("category").trim().slice(0, 80),
    minPrice: pick("minPrice").trim(),
    maxPrice: pick("maxPrice").trim(),
    available,
    sort,
  };

  const [servicesResult, categoriesResult] = await Promise.allSettled([
    fetchServices(query),
    fetchServiceCategories(),
  ]);

  const services: Service[] =
    servicesResult.status === "fulfilled" ? servicesResult.value.data : [];
  const errorMessage =
    servicesResult.status === "rejected"
      ? servicesResult.reason instanceof Error
        ? servicesResult.reason.message
        : "Unable to load services right now."
      : null;
  const categories: string[] =
    categoriesResult.status === "fulfilled" ? categoriesResult.value.data : [];

  return (
    <section className="catalog-section" aria-labelledby="catalog-heading">
      <div className="page-container">
        <div className="catalog-header">
          <h1 id="catalog-heading" className="catalog-title">All Services</h1>
          <p className="catalog-header-description">
            Browse trusted professionals across every category. Search, filter, and compare services to find the right help for your needs.
          </p>
        </div>

        <ServicesFilterBar
          key={JSON.stringify(query)}
          initialQuery={query}
          categories={categories}
        />

        {errorMessage ? (
          <div className="services-state" role="alert">
            <span className="services-state-icon" aria-hidden="true">
              <AlertCircle size={28} />
            </span>
            <h3>Unable to load services</h3>
            <p>{errorMessage}</p>
            <ServicesRetryButton />
          </div>
        ) : (
          <>
            <div className="catalog-results-bar" aria-live="polite">
              <p>
                <strong>{services.length}</strong>{" "}
                {services.length === 1 ? "service" : "services"} found
              </p>
            </div>

            {services.length === 0 ? (
              <div className="services-state">
                <span className="services-state-icon" aria-hidden="true">
                  {query.q || query.category || query.minPrice || query.maxPrice || query.available
                    ? <SearchX size={28} />
                    : <Inbox size={28} />}
                </span>
                <h3>No services match your criteria</h3>
                <p>Try adjusting your search or filters to explore more services.</p>
              </div>
            ) : (
              <div className="catalog-grid">
                {services.map((service) => (
                  <ServiceCard key={service._id} service={service} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
