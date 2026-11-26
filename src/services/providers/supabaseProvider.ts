import type { User } from "@supabase/supabase-js";
import { backendConfig } from "@/services/config";
import type { BackendAdapter, SignUpResult, UploadImageResult } from "@/services/contracts";
import type { Database } from "@/services/providers/supabaseTypes";
import { supabase } from "@/services/supabaseClient";
import type {
  AdminCategory,
  AdminOrder,
  AdminProduct,
  AdminReview,
  AuthUser,
  BannerInput,
  BannerMediaType,
  Category,
  CategoryInput,
  CustomerReview,
  DeliveryArea,
  FilterState,
  Gender,
  HeroBanner,
  OrderItemSummary,
  OrderStatus,
  PlaceOrderInput,
  PlaceOrderResult,
  Product,
  ProductInput,
  ReviewInput,
  TrackedOrder,
} from "@/types";

type CategoryRow = Pick<
  Database["public"]["Tables"]["categories"]["Row"],
  | "id"
  | "slug"
  | "name"
  | "gender"
  | "image_url"
  | "item_count"
  | "description"
  | "tagline"
  | "sort_order"
  | "is_active"
>;

type ProductRow = Pick<
  Database["public"]["Tables"]["products"]["Row"],
  | "id"
  | "slug"
  | "name"
  | "category_id"
  | "gender"
  | "price"
  | "old_price"
  | "image_url"
  | "images"
  | "description"
  | "fabric"
  | "work"
  | "sizes"
  | "colors"
  | "featured"
  | "best_seller"
  | "is_new_arrival"
  | "in_stock"
  | "is_active"
> & {
  category: { name: string; slug: string } | { name: string; slug: string }[] | null;
};

type ReviewRow = Pick<
  Database["public"]["Tables"]["customer_reviews"]["Row"],
  | "id"
  | "product_id"
  | "author"
  | "location"
  | "rating"
  | "comment"
  | "product_name"
  | "display_date"
  | "is_published"
>;

type BannerRow = Pick<
  Database["public"]["Tables"]["hero_banners"]["Row"],
  | "id"
  | "badge"
  | "title"
  | "subtitle"
  | "image_url"
  | "media_type"
  | "cta_text"
  | "cta_link"
  | "sort_order"
  | "is_active"
>;

type OrderItemRow = Pick<
  Database["public"]["Tables"]["order_items"]["Row"],
  | "product_name"
  | "product_image"
  | "size"
  | "color"
  | "quantity"
  | "unit_price"
  | "line_total"
>;

type OrderRow = Pick<
  Database["public"]["Tables"]["orders"]["Row"],
  | "id"
  | "order_number"
  | "user_id"
  | "customer_name"
  | "customer_phone"
  | "delivery_area"
  | "delivery_address"
  | "delivery_charge"
  | "subtotal"
  | "total_amount"
  | "status"
  | "customer_note"
  | "created_at"
> & {
  order_items: OrderItemRow[] | null;
};

const CATEGORY_SELECT =
  "id, slug, name, gender, image_url, item_count, description, tagline, sort_order, is_active";

const PRODUCT_SELECT =
  "id, slug, name, category_id, gender, price, old_price, image_url, images, description, fabric, work, sizes, colors, featured, best_seller, is_new_arrival, in_stock, is_active, category:categories!inner(name, slug)";

const REVIEW_SELECT =
  "id, product_id, author, location, rating, comment, product_name, display_date, is_published";

const BANNER_SELECT =
  "id, badge, title, subtitle, image_url, media_type, cta_text, cta_link, sort_order, is_active";

const ORDER_SELECT =
  "id, order_number, user_id, customer_name, customer_phone, delivery_area, delivery_address, delivery_charge, subtotal, total_amount, status, customer_note, created_at, order_items(product_name, product_image, size, color, quantity, unit_price, line_total)";

const ALLOWED_IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
]);
const ALLOWED_BANNER_MEDIA_TYPES = new Set([
  ...ALLOWED_IMAGE_TYPES,
  "video/mp4",
  "video/webm",
]);
const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const MAX_BANNER_MEDIA_BYTES = 25 * 1024 * 1024;

function requireClient() {
  if (!supabase) {
    throw new Error(
      "Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY to your environment."
    );
  }
  return supabase;
}

function isDirectUrl(pathOrUrl: string): boolean {
  return (
    !pathOrUrl ||
    pathOrUrl.startsWith("http://") ||
    pathOrUrl.startsWith("https://") ||
    pathOrUrl.startsWith("/") ||
    pathOrUrl.startsWith("data:")
  );
}

function resolveMediaUrl(
  pathOrUrl: string,
  bucket = backendConfig.supabaseStorageBucket
): string {
  if (isDirectUrl(pathOrUrl)) return pathOrUrl;
  const client = requireClient();
  const cleanPath = pathOrUrl.replace(/^\/+/, "");
  const { data } = client.storage.from(bucket).getPublicUrl(cleanPath);
  return data.publicUrl;
}

function extractStoragePath(pathOrUrl: string, bucket: string): string | null {
  if (!pathOrUrl || pathOrUrl.startsWith("/") || pathOrUrl.startsWith("data:")) {
    return null;
  }
  if (!pathOrUrl.startsWith("http://") && !pathOrUrl.startsWith("https://")) {
    return pathOrUrl.replace(/^\/+/, "");
  }
  const marker = `/storage/v1/object/public/${bucket}/`;
  const idx = pathOrUrl.indexOf(marker);
  if (idx === -1) return null;
  return decodeURIComponent(pathOrUrl.slice(idx + marker.length));
}

async function uploadToBucket(
  file: File,
  bucket: string,
  folder: string,
  allowedTypes: Set<string>,
  maxBytes: number,
  maxLabel: string
): Promise<UploadImageResult> {
  if (!allowedTypes.has(file.type)) {
    throw new Error(`Unsupported file type "${file.type}".`);
  }
  if (file.size > maxBytes) {
    throw new Error(`File size must be ${maxLabel} or smaller.`);
  }

  const client = requireClient();
  const safeName = file.name.toLowerCase().replace(/[^a-z0-9._-]+/g, "-");
  const cleanFolder = folder.replace(/^\/+|\/+$/g, "");
  const objectPath = `${cleanFolder}/${Date.now()}-${safeName}`;

  const { data, error } = await client.storage.from(bucket).upload(objectPath, file, {
    cacheControl: "3600",
    upsert: false,
  });

  if (error) throw error;
  return {
    path: data.path,
    url: resolveMediaUrl(data.path, bucket),
  };
}

async function removeFromBucket(pathOrUrl: string, bucket: string): Promise<void> {
  const objectPath = extractStoragePath(pathOrUrl, bucket);
  if (!objectPath) return;

  const client = requireClient();
  const { error } = await client.storage.from(bucket).remove([objectPath]);
  if (error) throw error;
}

function mapCategory(row: CategoryRow): AdminCategory {
  return {
    id: String(row.id),
    name: row.name,
    slug: row.slug,
    gender: row.gender as Gender,
    image: resolveMediaUrl(row.image_url),
    itemCount: row.item_count,
    description: row.description ?? undefined,
    tagline: row.tagline ?? undefined,
    sortOrder: row.sort_order,
    isActive: row.is_active,
  };
}

function mapProduct(row: ProductRow): AdminProduct {
  const categoryInfo = Array.isArray(row.category) ? row.category[0] : row.category;

  return {
    id: String(row.id),
    categoryId: String(row.category_id),
    name: row.name,
    slug: row.slug,
    category: categoryInfo?.name ?? "",
    categorySlug: categoryInfo?.slug ?? "",
    gender: row.gender as Gender,
    price: Number(row.price),
    oldPrice: row.old_price !== null ? Number(row.old_price) : undefined,
    image: resolveMediaUrl(row.image_url),
    images: (row.images ?? []).map((img) => resolveMediaUrl(img)),
    description: row.description,
    fabric: row.fabric ?? undefined,
    work: row.work ?? undefined,
    sizes: row.sizes ?? [],
    colors: row.colors ?? [],
    featured: row.featured,
    bestSeller: row.best_seller,
    isNewArrival: row.is_new_arrival,
    inStock: row.in_stock,
    isActive: row.is_active,
  };
}

function mapReview(row: ReviewRow): AdminReview {
  return {
    id: String(row.id),
    productId: row.product_id !== null ? String(row.product_id) : undefined,
    author: row.author,
    location: row.location,
    rating: row.rating,
    comment: row.comment,
    productName: row.product_name,
    date: row.display_date,
    isPublished: row.is_published,
  };
}

function mapBanner(row: BannerRow): HeroBanner {
  return {
    id: String(row.id),
    badge: row.badge ?? undefined,
    title: row.title,
    subtitle: row.subtitle ?? undefined,
    image: resolveMediaUrl(row.image_url, backendConfig.supabaseBannerBucket),
    mediaType: (row.media_type === "video" ? "video" : "image") as BannerMediaType,
    ctaText: row.cta_text,
    ctaLink: row.cta_link,
    sortOrder: row.sort_order,
    isActive: row.is_active,
  };
}

function mapOrder(row: OrderRow): AdminOrder {
  const items: OrderItemSummary[] = (row.order_items ?? []).map((item) => ({
    productName: item.product_name,
    productImage: resolveMediaUrl(item.product_image),
    size: item.size ?? undefined,
    color: item.color ?? undefined,
    quantity: item.quantity,
    unitPrice: Number(item.unit_price),
    lineTotal: Number(item.line_total),
  }));

  return {
    id: String(row.id),
    userId: row.user_id ?? undefined,
    orderNumber: row.order_number,
    customerName: row.customer_name,
    customerPhone: row.customer_phone,
    deliveryArea: row.delivery_area as DeliveryArea,
    deliveryAddress: row.delivery_address,
    deliveryCharge: Number(row.delivery_charge),
    subtotal: Number(row.subtotal),
    totalAmount: Number(row.total_amount),
    status: row.status as OrderStatus,
    customerNote: row.customer_note ?? undefined,
    createdAt: row.created_at,
    items,
  };
}

function mapAuthUser(
  user: User,
  fullNameOverride?: string | null,
  phoneOverride?: string | null
): AuthUser {
  const appRole = user.app_metadata?.role === "admin" ? "admin" : "customer";
  const metaName =
    typeof user.user_metadata?.full_name === "string"
      ? user.user_metadata.full_name
      : undefined;

  return {
    id: user.id,
    email: user.email ?? "",
    fullName: fullNameOverride || metaName,
    phone: phoneOverride ?? undefined,
    role: appRole,
  };
}

async function resolveSessionUserWithRole(user: User | null): Promise<AuthUser | null> {
  if (!user) return null;
  const client = requireClient();

  const { data: profile } = await client
    .from("profiles")
    .select("role, full_name, phone")
    .eq("id", user.id)
    .maybeSingle();

  if (profile?.role === "admin" && user.app_metadata?.role !== "admin") {
    const { data: refreshed } = await client.auth.refreshSession();
    if (refreshed.user) {
      return mapAuthUser(refreshed.user, profile.full_name, profile.phone);
    }
  }

  return mapAuthUser(user, profile?.full_name, profile?.phone);
}

export const supabaseProvider: BackendAdapter = {
  name: "supabase",
  catalog: {
    async getProducts(filter?: FilterState): Promise<Product[]> {
      const client = requireClient();
      let query = client.from("products").select(PRODUCT_SELECT).eq("is_active", true);

      if (filter?.gender && filter.gender !== "all") {
        query = query.eq("gender", filter.gender);
      }

      if (filter?.category) {
        query = query.eq("category.slug", filter.category.toLowerCase());
      }

      if (filter?.minPrice !== undefined) {
        query = query.gte("price", filter.minPrice);
      }

      if (filter?.maxPrice !== undefined && filter.maxPrice > 0) {
        query = query.lte("price", filter.maxPrice);
      }

      if (filter?.searchQuery && filter.searchQuery.trim() !== "") {
        const safe = filter.searchQuery.trim().replace(/[(),]/g, " ");
        const { data: matchedCategories } = await client
          .from("categories")
          .select("id")
          .eq("is_active", true)
          .ilike("name", `%${safe}%`);

        const orFilters = [
          `name.ilike.%${safe}%`,
          `description.ilike.%${safe}%`,
          `fabric.ilike.%${safe}%`,
        ];

        if (matchedCategories && matchedCategories.length > 0) {
          const categoryIds = matchedCategories.map((c) => c.id).join(",");
          orFilters.push(`category_id.in.(${categoryIds})`);
        }

        query = query.or(orFilters.join(","));
      }

      switch (filter?.sortBy) {
        case "price-asc":
          query = query.order("price", { ascending: true });
          break;
        case "price-desc":
          query = query.order("price", { ascending: false });
          break;
        case "newest":
          query = query
            .order("is_new_arrival", { ascending: false })
            .order("created_at", { ascending: false });
          break;
        case "featured":
        default:
          query = query
            .order("featured", { ascending: false })
            .order("id", { ascending: true });
          break;
      }

      const { data, error } = await query;
      if (error) throw error;
      return (data ?? []).map((row) => mapProduct(row as ProductRow));
    },

    async getProductBySlug(slug: string): Promise<Product | undefined> {
      const client = requireClient();
      const { data, error } = await client
        .from("products")
        .select(PRODUCT_SELECT)
        .eq("slug", slug)
        .eq("is_active", true)
        .maybeSingle();

      if (error) throw error;
      return data ? mapProduct(data as ProductRow) : undefined;
    },

    async getProductsByCategory(categorySlug: string): Promise<Product[]> {
      return this.getProducts({ category: categorySlug });
    },

    async getLadiesProducts(): Promise<Product[]> {
      return this.getProducts({ gender: "women" });
    },

    async getMensProducts(): Promise<Product[]> {
      return this.getProducts({ gender: "men" });
    },

    async getFeaturedProducts(): Promise<Product[]> {
      const client = requireClient();
      const { data, error } = await client
        .from("products")
        .select(PRODUCT_SELECT)
        .eq("is_active", true)
        .eq("featured", true)
        .order("id", { ascending: true });

      if (error) throw error;
      return (data ?? []).map((row) => mapProduct(row as ProductRow));
    },

    async getBestSellers(): Promise<Product[]> {
      const client = requireClient();
      const { data, error } = await client
        .from("products")
        .select(PRODUCT_SELECT)
        .eq("is_active", true)
        .eq("best_seller", true)
        .order("id", { ascending: true });

      if (error) throw error;
      return (data ?? []).map((row) => mapProduct(row as ProductRow));
    },

    async getNewArrivals(limit?: number): Promise<Product[]> {
      const client = requireClient();
      let query = client
        .from("products")
        .select(PRODUCT_SELECT)
        .eq("is_active", true)
        .eq("is_new_arrival", true)
        .order("created_at", { ascending: false });

      if (limit) query = query.limit(limit);

      const { data, error } = await query;
      if (error) throw error;
      return (data ?? []).map((row) => mapProduct(row as ProductRow));
    },

    async getCategories(gender?: Gender): Promise<Category[]> {
      const client = requireClient();
      let query = client
        .from("categories")
        .select(CATEGORY_SELECT)
        .eq("is_active", true)
        .order("sort_order", { ascending: true })
        .order("id", { ascending: true });

      if (gender) query = query.eq("gender", gender);

      const { data, error } = await query;
      if (error) throw error;
      return (data ?? []).map((row) => mapCategory(row as CategoryRow));
    },

    async getCategoryBySlug(slug: string): Promise<Category | undefined> {
      const client = requireClient();
      const { data, error } = await client
        .from("categories")
        .select(CATEGORY_SELECT)
        .eq("slug", slug)
        .eq("is_active", true)
        .maybeSingle();

      if (error) throw error;
      return data ? mapCategory(data as CategoryRow) : undefined;
    },

    async getRelatedProducts(
      currentSlug: string,
      categorySlug: string,
      limit = 4
    ): Promise<Product[]> {
      const client = requireClient();
      const { data, error } = await client
        .from("products")
        .select(PRODUCT_SELECT)
        .eq("is_active", true)
        .neq("slug", currentSlug)
        .eq("category.slug", categorySlug.toLowerCase())
        .order("featured", { ascending: false })
        .limit(limit);

      if (error) throw error;
      return (data ?? []).map((row) => mapProduct(row as ProductRow));
    },
  },

  reviews: {
    async getReviews(): Promise<CustomerReview[]> {
      const client = requireClient();
      const { data, error } = await client
        .from("customer_reviews")
        .select(REVIEW_SELECT)
        .eq("is_published", true)
        .order("created_at", { ascending: false });

      if (error) throw error;
      return (data ?? []).map((row) => mapReview(row as ReviewRow));
    },
  },

  banners: {
    async getActiveBanners(): Promise<HeroBanner[]> {
      const client = requireClient();
      const { data, error } = await client
        .from("hero_banners")
        .select(BANNER_SELECT)
        .eq("is_active", true)
        .order("sort_order", { ascending: true })
        .order("id", { ascending: true });

      if (error) throw error;
      return (data ?? []).map((row) => mapBanner(row as BannerRow));
    },
  },

  orders: {
    async placeOrder(input: PlaceOrderInput): Promise<PlaceOrderResult> {
      const client = requireClient();
      const { data, error } = await client.rpc("place_order", {
        p_customer_name: input.customerName,
        p_customer_phone: input.customerPhone,
        p_delivery_area: input.deliveryArea,
        p_delivery_address: input.deliveryAddress,
        p_customer_note: input.customerNote ?? undefined,
        p_items: input.items,
      });

      if (error) throw new Error(error.message || "Failed to place order.");
      return data as unknown as PlaceOrderResult;
    },

    async trackOrdersByPhone(phone: string): Promise<TrackedOrder[]> {
      const client = requireClient();
      const { data, error } = await client.rpc("track_orders_by_phone", {
        p_phone: phone,
      });

      if (error) throw new Error(error.message || "Unable to look up orders.");
      const list = Array.isArray(data) ? (data as unknown as TrackedOrder[]) : [];
      return list.map((order) => ({
        ...order,
        items: (order.items ?? []).map((item) => ({
          ...item,
          productImage: resolveMediaUrl(item.productImage),
        })),
      }));
    },

    async getMyOrders(): Promise<AdminOrder[]> {
      const client = requireClient();
      const { data: userData } = await client.auth.getUser();
      if (!userData.user) return [];

      const { data, error } = await client
        .from("orders")
        .select(ORDER_SELECT)
        .eq("user_id", userData.user.id)
        .order("created_at", { ascending: false });

      if (error) throw error;
      return (data ?? []).map((row) => mapOrder(row as OrderRow));
    },
  },

  storage: {
    getPublicImageUrl(pathOrUrl: string): string {
      return resolveMediaUrl(pathOrUrl);
    },

    uploadProductImage(file: File, folder = "products"): Promise<UploadImageResult> {
      return uploadToBucket(
        file,
        backendConfig.supabaseStorageBucket,
        folder,
        ALLOWED_IMAGE_TYPES,
        MAX_IMAGE_BYTES,
        "5 MB"
      );
    },

    deleteProductImage(pathOrUrl: string): Promise<void> {
      return removeFromBucket(pathOrUrl, backendConfig.supabaseStorageBucket);
    },

    uploadBannerMedia(file: File, folder = "banners"): Promise<UploadImageResult> {
      return uploadToBucket(
        file,
        backendConfig.supabaseBannerBucket,
        folder,
        ALLOWED_BANNER_MEDIA_TYPES,
        MAX_BANNER_MEDIA_BYTES,
        "25 MB"
      );
    },

    deleteBannerMedia(pathOrUrl: string): Promise<void> {
      return removeFromBucket(pathOrUrl, backendConfig.supabaseBannerBucket);
    },
  },

  auth: {
    async getSessionUser(): Promise<AuthUser | null> {
      const client = requireClient();
      const { data, error } = await client.auth.getUser();
      if (error || !data.user) return null;
      return resolveSessionUserWithRole(data.user);
    },

    async refreshSessionUser(): Promise<AuthUser | null> {
      const client = requireClient();
      const { data, error } = await client.auth.refreshSession();
      if (error || !data.user) return null;
      return resolveSessionUserWithRole(data.user);
    },

    onAuthStateChange(callback: (user: AuthUser | null) => void): () => void {
      const client = requireClient();
      const { data } = client.auth.onAuthStateChange((_event, session) => {
        if (!session?.user) {
          callback(null);
          return;
        }
        resolveSessionUserWithRole(session.user)
          .then(callback)
          .catch(() => callback(mapAuthUser(session.user)));
      });

      return () => {
        data.subscription.unsubscribe();
      };
    },

    async signInWithPassword(email: string, password: string): Promise<AuthUser> {
      const client = requireClient();
      const { data, error } = await client.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) throw error;
      if (!data.user) throw new Error("Sign in did not return a user session.");

      const resolved = await resolveSessionUserWithRole(data.user);
      if (!resolved) throw new Error("Unable to load account profile.");
      return resolved;
    },

    async signUp(
      email: string,
      password: string,
      fullName?: string
    ): Promise<SignUpResult> {
      const client = requireClient();
      const { data, error } = await client.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: fullName?.trim() ? { full_name: fullName.trim() } : undefined,
        },
      });

      if (error) throw error;
      const needsEmailConfirmation = Boolean(data.user && !data.session);
      const user = data.session?.user
        ? await resolveSessionUserWithRole(data.session.user)
        : null;

      return { user, needsEmailConfirmation };
    },

    async signOut(): Promise<void> {
      const client = requireClient();
      const { error } = await client.auth.signOut();
      if (error) throw error;
    },
  },

  admin: {
    async getAllCategories(): Promise<AdminCategory[]> {
      const client = requireClient();
      const { data, error } = await client
        .from("categories")
        .select(CATEGORY_SELECT)
        .order("sort_order", { ascending: true })
        .order("id", { ascending: true });

      if (error) throw error;
      return (data ?? []).map((row) => mapCategory(row as CategoryRow));
    },

    async saveCategory(input: CategoryInput, id?: string): Promise<AdminCategory> {
      const client = requireClient();
      const payload = {
        name: input.name.trim(),
        slug: input.slug.trim().toLowerCase(),
        gender: input.gender,
        image_url: input.image.trim(),
        item_count: input.itemCount ?? 0,
        description: input.description?.trim() || null,
        tagline: input.tagline?.trim() || null,
        sort_order: input.sortOrder ?? 0,
        is_active: input.isActive,
      };

      const query = id
        ? client
            .from("categories")
            .update(payload)
            .eq("id", Number(id))
            .select(CATEGORY_SELECT)
            .single()
        : client.from("categories").insert(payload).select(CATEGORY_SELECT).single();

      const { data, error } = await query;
      if (error) throw error;
      return mapCategory(data as CategoryRow);
    },

    async deleteCategory(id: string): Promise<void> {
      const client = requireClient();
      const { error } = await client.from("categories").delete().eq("id", Number(id));
      if (error) throw error;
    },

    async getAllProducts(): Promise<AdminProduct[]> {
      const client = requireClient();
      const { data, error } = await client
        .from("products")
        .select(PRODUCT_SELECT)
        .order("created_at", { ascending: false });

      if (error) throw error;
      return (data ?? []).map((row) => mapProduct(row as ProductRow));
    },

    async saveProduct(input: ProductInput, id?: string): Promise<AdminProduct> {
      const client = requireClient();
      const normalizedImages = input.images.filter(Boolean);
      const primaryImage = input.image.trim() || normalizedImages[0] || "";
      const gallery =
        normalizedImages.length > 0
          ? normalizedImages
          : primaryImage
            ? [primaryImage]
            : [];

      const payload = {
        name: input.name.trim(),
        slug: input.slug.trim().toLowerCase(),
        category_id: Number(input.categoryId),
        gender: input.gender,
        price: input.price,
        old_price: input.oldPrice && input.oldPrice > 0 ? input.oldPrice : null,
        image_url: primaryImage,
        images: gallery,
        description: input.description.trim(),
        fabric: input.fabric?.trim() || null,
        work: input.work?.trim() || null,
        sizes: input.sizes,
        colors: input.colors,
        featured: input.featured,
        best_seller: input.bestSeller,
        is_new_arrival: input.isNewArrival,
        in_stock: input.inStock,
        is_active: input.isActive,
      };

      const query = id
        ? client
            .from("products")
            .update(payload)
            .eq("id", Number(id))
            .select(PRODUCT_SELECT)
            .single()
        : client.from("products").insert(payload).select(PRODUCT_SELECT).single();

      const { data, error } = await query;
      if (error) throw error;
      return mapProduct(data as ProductRow);
    },

    async deleteProduct(id: string): Promise<void> {
      const client = requireClient();
      const { error } = await client.from("products").delete().eq("id", Number(id));
      if (error) throw error;
    },

    async getAllReviews(): Promise<AdminReview[]> {
      const client = requireClient();
      const { data, error } = await client
        .from("customer_reviews")
        .select(REVIEW_SELECT)
        .order("created_at", { ascending: false });

      if (error) throw error;
      return (data ?? []).map((row) => mapReview(row as ReviewRow));
    },

    async saveReview(input: ReviewInput, id?: string): Promise<AdminReview> {
      const client = requireClient();
      const payload = {
        author: input.author.trim(),
        location: input.location.trim(),
        rating: input.rating,
        comment: input.comment.trim(),
        product_name: input.productName.trim(),
        display_date: input.date.trim() || "Just now",
        product_id: input.productId ? Number(input.productId) : null,
        is_published: input.isPublished,
      };

      const query = id
        ? client
            .from("customer_reviews")
            .update(payload)
            .eq("id", Number(id))
            .select(REVIEW_SELECT)
            .single()
        : client.from("customer_reviews").insert(payload).select(REVIEW_SELECT).single();

      const { data, error } = await query;
      if (error) throw error;
      return mapReview(data as ReviewRow);
    },

    async deleteReview(id: string): Promise<void> {
      const client = requireClient();
      const { error } = await client
        .from("customer_reviews")
        .delete()
        .eq("id", Number(id));
      if (error) throw error;
    },

    async getAllBanners(): Promise<HeroBanner[]> {
      const client = requireClient();
      const { data, error } = await client
        .from("hero_banners")
        .select(BANNER_SELECT)
        .order("sort_order", { ascending: true })
        .order("id", { ascending: true });

      if (error) throw error;
      return (data ?? []).map((row) => mapBanner(row as BannerRow));
    },

    async saveBanner(input: BannerInput, id?: string): Promise<HeroBanner> {
      const client = requireClient();
      const payload = {
        badge: input.badge?.trim() || null,
        title: input.title.trim(),
        subtitle: input.subtitle?.trim() || null,
        image_url: input.image.trim(),
        media_type: input.mediaType,
        cta_text: input.ctaText.trim() || "Shop Now",
        cta_link: input.ctaLink.trim() || "/products",
        sort_order: input.sortOrder ?? 0,
        is_active: input.isActive,
      };

      const query = id
        ? client
            .from("hero_banners")
            .update(payload)
            .eq("id", Number(id))
            .select(BANNER_SELECT)
            .single()
        : client.from("hero_banners").insert(payload).select(BANNER_SELECT).single();

      const { data, error } = await query;
      if (error) throw error;
      return mapBanner(data as BannerRow);
    },

    async deleteBanner(id: string): Promise<void> {
      const client = requireClient();
      const { error } = await client.from("hero_banners").delete().eq("id", Number(id));
      if (error) throw error;
    },

    async getAllOrders(): Promise<AdminOrder[]> {
      const client = requireClient();
      const { data, error } = await client
        .from("orders")
        .select(ORDER_SELECT)
        .order("created_at", { ascending: false });

      if (error) throw error;
      return (data ?? []).map((row) => mapOrder(row as OrderRow));
    },

    async updateOrderStatus(orderId: string, status: OrderStatus): Promise<void> {
      const client = requireClient();
      const { error } = await client
        .from("orders")
        .update({ status })
        .eq("id", Number(orderId));
      if (error) throw error;
    },

    async deleteOrder(orderId: string): Promise<void> {
      const client = requireClient();
      const { error } = await client.from("orders").delete().eq("id", Number(orderId));
      if (error) throw error;
    },

    async clearDummyProductsAndReviews(): Promise<void> {
      const client = requireClient();
      const revRes = await client.from("customer_reviews").delete().gt("id", 0);
      if (revRes.error) throw revRes.error;
      const prodRes = await client.from("products").delete().gt("id", 0);
      if (prodRes.error) throw prodRes.error;
    },

    async clearCatalogData(): Promise<void> {
      await this.clearDummyProductsAndReviews();
      const client = requireClient();
      const catRes = await client.from("categories").delete().gt("id", 0);
      if (catRes.error) throw catRes.error;
      const banRes = await client.from("hero_banners").delete().gt("id", 0);
      if (banRes.error) throw banRes.error;
    },
  },
};
