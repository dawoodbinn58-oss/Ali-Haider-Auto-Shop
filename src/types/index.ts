export type CategorySlug =
  | 'high-roof-seat-covers'
  | 'custom-seat-poshish'
  | 'luxury-van-upholstery'
  | 'high-roof-interior-trim';

export interface Category {
  id: string;
  slug: CategorySlug;
  name: string;
  tagline: string;
  description: string;
  image: string;
  route: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  sku: string;
  category: CategorySlug;
  categoryLabel: string;
  pricePKR: number;
  originalPricePKR?: number;
  isSamplePrice: boolean;
  badge?: string;
  shortDescription: string;
  description: string;
  images: string[];
  materials: string[];
  compatibleCars: string[];
  colors: string[];
  inStock: boolean;
  featured?: boolean;
  craftsmanshipNotes: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedMaterial: string;
  selectedColor?: string;
}
