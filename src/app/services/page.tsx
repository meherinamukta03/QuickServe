import { Suspense } from "react";
import ServicesExplorer from "@/components/services/ServicesExplorer";
import ServicesExplorerSkeleton from "@/components/services/ServicesExplorerSkeleton";

export const dynamic = "force-dynamic";

export default async function ServicesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;

  return (
    <main aria-label="All services page">
      <Suspense fallback={<ServicesExplorerSkeleton />}>
        <ServicesExplorer params={params} />
      </Suspense>
    </main>
  );
}
