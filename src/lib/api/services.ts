import type {
  CategoriesApiResponse,
  ServiceQueryParams,
  ServiceSingleResponse,
  ServicesApiResponse,
} from "@/types/service";

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly fieldErrors?: Record<string, string>
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export const ServiceApiError = ApiError;

export function buildApiUrl(path: string, params: object = {}): string {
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

export async function requestJson<T>(
  url: string,
  options: { method?: "GET" | "POST" | "PUT" | "DELETE"; body?: unknown } = {}
): Promise<T> {
  const response = await fetch(url, {
    method: options.method ?? "GET",
    cache: "no-store",
    headers: {
      Accept: "application/json",
      ...(options.body !== undefined ? { "Content-Type": "application/json" } : {}),
    },
    ...(options.body !== undefined ? { body: JSON.stringify(options.body) } : {}),
  });

  const payload = (await response.json().catch(() => null)) as
    | (T & { message?: string; errors?: Record<string, string> })
    | null;

  if (!response.ok) {
    throw new ApiError(
      payload?.message ?? `API responded with status ${response.status}.`,
      response.status,
      payload?.errors
    );
  }

  if (!payload || typeof payload !== "object") {
    throw new Error("Invalid response from the API.");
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
