export type Gender = "women" | "men";

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: string;
  categorySlug: string;
  gender: Gender;
  price: number;
  oldPrice?: number;
  image: string;
  images: string[];
  description: string;
  fabric?: string;
  work?: string;
  sizes?: string[];
  colors?: string[];
  featured?: boolean;
  bestSeller?: boolean;
  isNewArrival?: boolean;
  inStock: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  gender: Gender;
  image: string;
  itemCount: number;
  description?: string;
  tagline?: string;
}

export interface CustomerReview {
  id: string;
  author: string;
  location: string;
  rating: number;
  comment: string;
  productName: string;
  date: string;
}

export interface FilterState {
  category?: string;
  gender?: Gender | "all";
  minPrice?: number;
  maxPrice?: number;
  sortBy?: "featured" | "price-asc" | "price-desc" | "newest";
  searchQuery?: string;
}
