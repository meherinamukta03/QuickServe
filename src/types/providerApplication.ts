export interface ProviderApplicationInput {
  fullName: string;
  email: string;
  phone: string;
  serviceCategory: string;
  experience: string | number;
  address: string;
  shortDescription: string;
}

export interface ProviderApplicationResponse {
  success: boolean;
  message: string;
  data: {
    id: string;
    fullName: string;
    email: string;
    serviceCategory: string;
    status: string;
  } | null;
}
