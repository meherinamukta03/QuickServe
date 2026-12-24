"use server";

import { revalidatePath } from "next/cache";
import { ApiError } from "@/lib/api/services";
import {
  deleteProviderService,
  fetchProviderServices,
  saveProviderService,
} from "@/lib/api/providerServices";
import type { ProviderServiceInput } from "@/types/providerService";
import type { Service } from "@/types/service";

export type ProviderServiceActionResult =
  | { ok: true; message: string; data?: Service }
  | { ok: false; message: string; fieldErrors?: Record<string, string> };

export type ProviderServicesListResult =
  | { ok: true; message: string; data: Service[] }
  | { ok: false; message: string; data?: never };

function describeError(error: unknown): {
  message: string;
  fieldErrors?: Record<string, string>;
} {
  if (error instanceof ApiError) {
    return { message: error.message, fieldErrors: error.fieldErrors };
  }

  return {
    message:
      error instanceof Error ? error.message : "Unable to complete the request right now.",
  };
}

export async function fetchProviderServicesAction(
  providerEmail: string
): Promise<ProviderServicesListResult> {
  try {
    const payload = await fetchProviderServices(providerEmail);
    return { ok: true, message: payload.message, data: payload.data };
  } catch (error) {
    return { ok: false, ...describeError(error) };
  }
}

export async function saveProviderServiceAction(
  input: ProviderServiceInput,
  id?: string
): Promise<ProviderServiceActionResult> {
  try {
    const payload = await saveProviderService(input, id);
    revalidatePath("/services");
    revalidatePath("/my-services");
    return { ok: true, message: payload.message, data: payload.data };
  } catch (error) {
    return { ok: false, ...describeError(error) };
  }
}

export async function deleteProviderServiceAction(
  id: string
): Promise<{ ok: true; message: string } | { ok: false; message: string }> {
  try {
    const payload = await deleteProviderService(id);
    revalidatePath("/services");
    revalidatePath("/my-services");
    return { ok: true, message: payload.message };
  } catch (error) {
    return { ok: false, ...describeError(error) };
  }
}
