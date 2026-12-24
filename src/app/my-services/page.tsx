import { fetchServiceCategories } from "@/lib/api/services";
import { fetchProviderServices } from "@/lib/api/providerServices";
import MyServicesDashboard from "@/components/providers/MyServicesDashboard";
import type { Service } from "@/types/service";

export const dynamic = "force-dynamic";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface MyServicesPageProps {
  searchParams: Promise<{ providerEmail?: string | string[] }>;
}

export default async function MyServicesPage({ searchParams }: MyServicesPageProps) {
  const params = await searchParams;
  const rawEmail = Array.isArray(params.providerEmail)
    ? params.providerEmail[0]
    : params.providerEmail;
  const providerEmail = (rawEmail ?? "").trim().toLowerCase();

  let categories: string[] = [];
  let categoryError: string | null = null;
  try {
    const result = await fetchServiceCategories();
    categories = result.data;
  } catch (error) {
    categoryError =
      error instanceof Error
        ? error.message
        : "Unable to load service categories right now.";
  }

  let initialServices: Service[] = [];
  let initialError: string | null = null;

  if (providerEmail) {
    if (!EMAIL_PATTERN.test(providerEmail)) {
      initialError = "Enter a valid provider email address.";
    } else {
      try {
        const result = await fetchProviderServices(providerEmail);
        initialServices = result.data;
      } catch (error) {
        initialError =
          error instanceof Error
            ? error.message
            : "Unable to load your services right now.";
      }
    }
  }

  return (
    <MyServicesDashboard
      initialServices={initialServices}
      initialProviderEmail={providerEmail}
      initialError={initialError}
      categories={categories}
      categoryError={categoryError}
    />
  );
}
