import ServiceDetailSkeleton from "@/components/services/ServiceDetailSkeleton";

export default function Loading() {
  return (
    <main aria-label="Loading service details">
      <ServiceDetailSkeleton />
    </main>
  );
}
