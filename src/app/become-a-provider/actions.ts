"use server";

import { ApiError } from "@/lib/api/services";
import { submitProviderApplication } from "@/lib/api/providerApplications";
import type { ProviderApplicationInput } from "@/types/providerApplication";

export type ApplicationActionResult =
  | { ok: true; message: string }
  | { ok: false; message: string; fieldErrors?: Record<string, string> };

export async function submitProviderApplicationAction(
  application: ProviderApplicationInput
): Promise<ApplicationActionResult> {
  try {
    const result = await submitProviderApplication(application);
    return {
      ok: true,
      message: result.message || "Provider application submitted successfully.",
    };
  } catch (error) {
    if (error instanceof ApiError) {
      return {
        ok: false,
        message: error.message,
        fieldErrors: error.fieldErrors,
      };
    }

    return {
      ok: false,
      message:
        error instanceof Error
          ? error.message
          : "Unable to submit your application right now.",
    };
  }
}
