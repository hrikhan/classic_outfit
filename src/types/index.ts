export type Gender = "women" | "men";
export type UserRole = "admin" | "customer";
export type BannerMediaType = "image" | "video";
export type DeliveryArea = "tangail" | "outside";
export type OrderStatus =
  | "pending"
  | "confirmed"
  | "shipped"
  | "delivered"
  | "cancelled";

export interface AuthUser {
  id: string;
  email: string;
  fullName?: string;
  phone?: string;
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
  mediaType: BannerMediaType;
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
  mediaType: BannerMediaType;
  ctaText: string;
  ctaLink: string;
  sortOrder: number;
  isActive: boolean;
}

export interface CartItem {
  key: string;
  productId: string;
  slug: string;
  name: string;
  image: string;
  price: number;
  size?: string;
  color?: string;
  quantity: number;
}

export interface PlaceOrderInput {
  customerName: string;
  customerPhone: string;
  deliveryArea: DeliveryArea;
  deliveryAddress: string;
  customerNote?: string;
  items: {
    productId: string;
    size?: string;
    color?: string;
    quantity: number;
  }[];
}

export interface PlaceOrderResult {
  orderNumber: string;
  subtotal: number;
  deliveryCharge: number;
  totalAmount: number;
  status: OrderStatus;
}

export interface OrderItemSummary {
  productName: string;
  productImage: string;
  size?: string;
  color?: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
}

export interface TrackedOrder {
  orderNumber: string;
  status: OrderStatus;
  deliveryArea: DeliveryArea;
  subtotal: number;
  deliveryCharge: number;
  totalAmount: number;
  createdAt: string;
  items: OrderItemSummary[];
}

export interface AdminOrder extends TrackedOrder {
  id: string;
  userId?: string;
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
  customerNote?: string;
}

export interface FilterState {
  category?: string;
  gender?: Gender | "all";
  minPrice?: number;
  maxPrice?: number;
  sortBy?: "featured" | "price-asc" | "price-desc" | "newest";
  searchQuery?: string;
}
