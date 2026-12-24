export default function ServicesExplorerSkeleton() {
  return (
    <section className="catalog-section" aria-busy="true">
      <div className="page-container">
        <div className="catalog-header">
          <h1 id="catalog-heading" className="catalog-title">All Services</h1>
          <p className="catalog-header-description">
            Browse trusted professionals across every category. Search, filter, and compare services to find the right help for your needs.
          </p>
        </div>

        <div className="filters-panel" role="status" aria-label="Loading services">
          <span className="services-sr-only">Loading services...</span>
          <div className="filter-search-row">
            <div className="skeleton-line skeleton-search" />
            <div className="skeleton-line skeleton-action" />
          </div>
          <div className="filter-grid">
            {Array.from({ length: 5 }).map((_, index) => (
              <div className="skeleton-line skeleton-field" key={index} />
            ))}
          </div>
        </div>

        <div className="catalog-grid">
          {Array.from({ length: 6 }).map((_, index) => (
            <div className="catalog-card skeleton-card" key={index} aria-hidden="true">
              <div className="skeleton-media" />
              <div className="catalog-body">
                <div className="skeleton-line skeleton-badge" />
                <div className="skeleton-line skeleton-title" />
                <div className="skeleton-line skeleton-text" />
                <div className="skeleton-line skeleton-text-short" />
                <div className="skeleton-line skeleton-meta" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
