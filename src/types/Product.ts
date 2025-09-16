export interface Product {
  id: string;
  name: string;
  slug: string;
  category: string;
  categorySlug: string;
  description: string;
  shortDescription: string;
  images: string[];
  variations?: {
    type: 'color' | 'size';
    name: string;
    options: string[];
  }[];
  price?: number;
  pricing?: {
    [key: string]: number;
  };
  specifications?: {
    [key: string]: string;
  };
  features: string[];
  isNew: boolean;
  isBestSeller: boolean;
}

export interface ProductCategory {
  name: string;
  slug: string;
  description: string;
}