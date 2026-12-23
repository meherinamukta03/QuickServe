import type { ServicesApiResponse } from "@/types/service";

export async function fetchServices(): Promise<ServicesApiResponse> {
  const baseUrl = process.env.API_BASE_URL;

  if (!baseUrl) {
    throw new Error("API_BASE_URL is not configured.");
  }

  const response = await fetch(`${baseUrl.replace(/\/$/, "")}/api/services`, {
    cache: "no-store",
    headers: { Accept: "application/json" },
  });

  if (!response.ok) {
    throw new Error(`Services API responded with status ${response.status}.`);
  }

  const payload = (await response.json()) as Partial<ServicesApiResponse>;

  if (!payload || !Array.isArray(payload.data)) {
    throw new Error("Invalid response from the services API.");
  }

  return {
    success: payload.success ?? true,
    message: payload.message ?? "",
    data: payload.data,
  };
}
