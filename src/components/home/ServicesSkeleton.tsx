export default function ServicesSkeleton() {
  return (
    <section className="services-section" aria-busy="true">
      <div className="page-container">
        <div className="services-header">
          <h2 id="services-heading" className="services-title">
            Explore Our Popular Services
          </h2>
          <p className="services-description">
            Find the right professionals for your everyday needs. Explore our wide range of reliable services and get the help you need.
          </p>
        </div>

        <div className="services-skeleton-grid" role="status" aria-label="Loading services">
          <span className="services-sr-only">Loading services...</span>
          {Array.from({ length: 6 }).map((_, index) => (
            <div className="services-skeleton-card" key={index} aria-hidden="true">
              <div className="skeleton-icon" />
              <div className="skeleton-line skeleton-title" />
              <div className="skeleton-line skeleton-text" />
              <div className="skeleton-line skeleton-text-short" />
              <div className="skeleton-line skeleton-link" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
