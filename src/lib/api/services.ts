import type {
  CategoriesApiResponse,
  ServiceQueryParams,
  ServiceSingleResponse,
  ServicesApiResponse,
} from "@/types/service";

export class ServiceApiError extends Error {
  constructor(
    message: string,
    public readonly status: number
  ) {
    super(message);
    this.name = "ServiceApiError";
  }
}

function buildApiUrl(path: string, params: ServiceQueryParams = {}): string {
  const baseUrl = process.env.API_BASE_URL;

  if (!baseUrl) {
    throw new Error("API_BASE_URL is not configured.");
  }

  const url = new URL(`${baseUrl.replace(/\/$/, "")}${path}`);
  const entries = Object.entries(params) as [
    string,
    string | number | boolean | undefined,
  ][];
  for (const [key, value] of entries) {
    if (value !== undefined && value !== "") {
      url.searchParams.set(key, String(value));
    }
  }

  return url.toString();
}

async function requestJson<T>(url: string): Promise<T> {
  const response = await fetch(url, {
    cache: "no-store",
    headers: { Accept: "application/json" },
  });

  const payload = (await response.json().catch(() => null)) as
    | (T & { message?: string })
    | null;

  if (!response.ok) {
    throw new ServiceApiError(
      payload?.message ?? `Services API responded with status ${response.status}.`,
      response.status
    );
  }

  if (!payload || typeof payload !== "object") {
    throw new Error("Invalid response from the services API.");
  }

  return payload;
}

export async function fetchServices(
  query: ServiceQueryParams = {}
): Promise<ServicesApiResponse> {
  const payload = await requestJson<Partial<ServicesApiResponse>>(
    buildApiUrl("/api/services", query)
  );

  if (!Array.isArray(payload.data)) {
    throw new Error("Invalid response from the services API.");
  }

  return {
    success: payload.success ?? true,
    message: payload.message ?? "",
    data: payload.data,
  };
}

export async function fetchServiceCategories(): Promise<CategoriesApiResponse> {
  const payload = await requestJson<Partial<CategoriesApiResponse>>(
    buildApiUrl("/api/services/categories")
  );

  if (!Array.isArray(payload.data)) {
    throw new Error("Invalid response from the categories API.");
  }

  return {
    success: payload.success ?? true,
    message: payload.message ?? "",
    data: payload.data,
  };
}

export async function fetchServiceById(id: string): Promise<ServiceSingleResponse> {
  const payload = await requestJson<ServiceSingleResponse>(
    buildApiUrl(`/api/services/${encodeURIComponent(id)}`)
  );

  return {
    success: payload.success ?? true,
    message: payload.message ?? "",
    data: payload.data ?? null,
  };
}
