export default function ServiceDetailSkeleton() {
  return (
    <section className="detail-section" aria-busy="true">
      <div className="page-container">
        <div className="skeleton-line skeleton-breadcrumb" role="status" aria-label="Loading service details">
          <span className="services-sr-only">Loading service details...</span>
        </div>
        <div className="detail-grid">
          <div className="skeleton-detail-media" />
          <div className="detail-info">
            <div className="skeleton-line skeleton-badge" />
            <div className="skeleton-line skeleton-detail-title" />
            <div className="skeleton-line skeleton-text" />
            <div className="skeleton-line skeleton-text-short" />
            <div className="skeleton-line skeleton-meta" />
            <div className="skeleton-line skeleton-action" />
          </div>
        </div>
      </div>
    </section>
  );
}
