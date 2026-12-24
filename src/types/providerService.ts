export interface ProviderServiceInput {
  name: string;
  description: string;
  category: string;
  price: string | number;
  image: string;
  available: boolean;
  provider: {
    name: string;
    email: string;
    phone?: string;
  };
}
