import { buildApiUrl, requestJson } from "@/lib/api/services";
import type {
  ProviderApplicationInput,
  ProviderApplicationResponse,
} from "@/types/providerApplication";

export async function submitProviderApplication(
  application: ProviderApplicationInput
): Promise<ProviderApplicationResponse> {
  const payload = await requestJson<Partial<ProviderApplicationResponse>>(
    buildApiUrl("/api/provider-applications"),
    { method: "POST", body: application }
  );

  return {
    success: payload.success ?? true,
    message: payload.message ?? "",
    data: payload.data ?? null,
  };
}
