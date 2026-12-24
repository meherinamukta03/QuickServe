export interface ServiceProvider {
  name: string;
  email?: string;
  phone?: string;
  rating: number;
  completedJobs: number;
}

export interface Service {
  _id: string;
  name: string;
  slug: string;
  description: string;
  category: string;
  icon: string;
  image?: string;
  keywords?: string[];
  price?: number;
  provider?: ServiceProvider;
  available?: boolean;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export type ServiceSort =
  | "name_asc"
  | "price_asc"
  | "price_desc"
  | "newest"
  | "relevant";

export interface ServiceQueryParams {
  q?: string;
  category?: string;
  minPrice?: number | string;
  maxPrice?: number | string;
  available?: boolean | "true" | "false" | "";
  sort?: ServiceSort;
}

export interface ServicesApiResponse {
  success: boolean;
  message: string;
  data: Service[];
}

export interface ServiceSingleResponse {
  success: boolean;
  message: string;
  data: Service | null;
}

export interface CategoriesApiResponse {
  success: boolean;
  message: string;
  data: string[];
}
