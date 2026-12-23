export interface Service {
  _id: string;
  name: string;
  slug: string;
  description: string;
  category: string;
  icon: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export interface ServicesApiResponse {
  success: boolean;
  message: string;
  data: Service[];
}
