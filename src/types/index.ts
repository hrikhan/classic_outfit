export type Gender = "women" | "men";
export type UserRole = "admin" | "customer";

export interface AuthUser {
  id: string;
  email: string;
  fullName?: string;
  role: UserRole;
}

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

export interface AdminProduct extends Product {
  categoryId: string;
  isActive: boolean;
}

export interface ProductInput {
  name: string;
  slug: string;
  categoryId: string;
  gender: Gender;
  price: number;
  oldPrice?: number;
  image: string;
  images: string[];
  description: string;
  fabric?: string;
  work?: string;
  sizes: string[];
  colors: string[];
  featured: boolean;
  bestSeller: boolean;
  isNewArrival: boolean;
  inStock: boolean;
  isActive: boolean;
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

export interface AdminCategory extends Category {
  sortOrder: number;
  isActive: boolean;
}

export interface CategoryInput {
  name: string;
  slug: string;
  gender: Gender;
  image: string;
  itemCount?: number;
  description?: string;
  tagline?: string;
  sortOrder?: number;
  isActive: boolean;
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

export interface AdminReview extends CustomerReview {
  productId?: string;
  isPublished: boolean;
}

export interface ReviewInput {
  author: string;
  location: string;
  rating: number;
  comment: string;
  productName: string;
  date: string;
  productId?: string;
  isPublished: boolean;
}

export interface HeroBanner {
  id: string;
  badge?: string;
  title: string;
  subtitle?: string;
  image: string;
  ctaText: string;
  ctaLink: string;
  sortOrder: number;
  isActive: boolean;
}

export interface BannerInput {
  badge?: string;
  title: string;
  subtitle?: string;
  image: string;
  ctaText: string;
  ctaLink: string;
  sortOrder: number;
  isActive: boolean;
}

export interface FilterState {
  category?: string;
  gender?: Gender | "all";
  minPrice?: number;
  maxPrice?: number;
  sortBy?: "featured" | "price-asc" | "price-desc" | "newest";
  searchQuery?: string;
}
