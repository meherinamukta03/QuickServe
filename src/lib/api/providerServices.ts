import { buildApiUrl, requestJson } from "@/lib/api/services";
import type { ProviderServiceInput } from "@/types/providerService";
import type { Service } from "@/types/service";

interface ProviderServicesResponse {
  success: boolean;
  message: string;
  data: Service[];
}

interface ProviderServiceResponse {
  success: boolean;
  message: string;
  data: Service;
}

export async function fetchProviderServices(
  providerEmail: string
): Promise<ProviderServicesResponse> {
  return requestJson<ProviderServicesResponse>(
    buildApiUrl("/api/provider-services", { providerEmail })
  );
}

export async function saveProviderService(
  input: ProviderServiceInput,
  id?: string
): Promise<ProviderServiceResponse> {
  return requestJson<ProviderServiceResponse>(
    buildApiUrl(
      id ? `/api/provider-services/${encodeURIComponent(id)}` : "/api/provider-services"
    ),
    { method: id ? "PUT" : "POST", body: input }
  );
}

export async function deleteProviderService(
  id: string
): Promise<{ success: boolean; message: string }> {
  return requestJson<{ success: boolean; message: string }>(
    buildApiUrl(`/api/provider-services/${encodeURIComponent(id)}`),
    { method: "DELETE" }
  );
}
