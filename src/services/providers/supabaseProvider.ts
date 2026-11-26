import { backendConfig } from "@/services/config";
import type { BackendAdapter, UploadImageResult } from "@/services/contracts";
import { supabase } from "@/services/supabaseClient";
import type { Database } from "@/services/providers/supabaseTypes";
import type { Category, CustomerReview, FilterState, Gender, Product } from "@/types";

type CategoryRow = Pick<
  Database["public"]["Tables"]["categories"]["Row"],
  "id" | "slug" | "name" | "gender" | "image_url" | "item_count" | "description" | "tagline"
>;

type ProductRow = Pick<
  Database["public"]["Tables"]["products"]["Row"],
  | "id"
  | "slug"
  | "name"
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
> & {
  category: { name: string; slug: string } | { name: string; slug: string }[] | null;
};

type ReviewRow = Pick<
  Database["public"]["Tables"]["customer_reviews"]["Row"],
  "id" | "author" | "location" | "rating" | "comment" | "product_name" | "display_date"
>;

const PRODUCT_SELECT =
  "id, slug, name, gender, price, old_price, image_url, images, description, fabric, work, sizes, colors, featured, best_seller, is_new_arrival, in_stock, category:categories!inner(name, slug)";

const ALLOWED_IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
]);
const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

function requireClient() {
  if (!supabase) {
    throw new Error(
      "Supabase is selected as the backend provider, but VITE_SUPABASE_URL or VITE_SUPABASE_PUBLISHABLE_KEY is missing."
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

function resolveImageUrl(pathOrUrl: string): string {
  if (isDirectUrl(pathOrUrl)) return pathOrUrl;
  const client = requireClient();
  const cleanPath = pathOrUrl.replace(/^\/+/, "");
  const { data } = client.storage
    .from(backendConfig.supabaseStorageBucket)
    .getPublicUrl(cleanPath);
  return data.publicUrl;
}

function mapCategory(row: CategoryRow): Category {
  return {
    id: String(row.id),
    name: row.name,
    slug: row.slug,
    gender: row.gender as Gender,
    image: resolveImageUrl(row.image_url),
    itemCount: row.item_count,
    description: row.description ?? undefined,
    tagline: row.tagline ?? undefined,
  };
}

function mapProduct(row: ProductRow): Product {
  const categoryInfo = Array.isArray(row.category) ? row.category[0] : row.category;

  return {
    id: String(row.id),
    name: row.name,
    slug: row.slug,
    category: categoryInfo?.name ?? "",
    categorySlug: categoryInfo?.slug ?? "",
    gender: row.gender as Gender,
    price: Number(row.price),
    oldPrice: row.old_price !== null ? Number(row.old_price) : undefined,
    image: resolveImageUrl(row.image_url),
    images: (row.images ?? []).map(resolveImageUrl),
    description: row.description,
    fabric: row.fabric ?? undefined,
    work: row.work ?? undefined,
    sizes: row.sizes ?? [],
    colors: row.colors ?? [],
    featured: row.featured,
    bestSeller: row.best_seller,
    isNewArrival: row.is_new_arrival,
    inStock: row.in_stock,
  };
}

function mapReview(row: ReviewRow): CustomerReview {
  return {
    id: String(row.id),
    author: row.author,
    location: row.location,
    rating: row.rating,
    comment: row.comment,
    productName: row.product_name,
    date: row.display_date,
  };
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
        .select("id, slug, name, gender, image_url, item_count, description, tagline")
        .eq("is_active", true)
        .order("sort_order", { ascending: true })
        .order("id", { ascending: true });

      if (gender) query = query.eq("gender", gender);

      const { data, error } = await query;
      if (error) throw error;
      return (data ?? []).map(mapCategory);
    },

    async getCategoryBySlug(slug: string): Promise<Category | undefined> {
      const client = requireClient();
      const { data, error } = await client
        .from("categories")
        .select("id, slug, name, gender, image_url, item_count, description, tagline")
        .eq("slug", slug)
        .eq("is_active", true)
        .maybeSingle();

      if (error) throw error;
      return data ? mapCategory(data) : undefined;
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
        .select("id, author, location, rating, comment, product_name, display_date")
        .eq("is_published", true)
        .order("created_at", { ascending: false });

      if (error) throw error;
      return (data ?? []).map(mapReview);
    },
  },

  storage: {
    getPublicImageUrl(pathOrUrl: string): string {
      return resolveImageUrl(pathOrUrl);
    },

    async uploadProductImage(file: File, folder = "products"): Promise<UploadImageResult> {
      if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
        throw new Error("Only JPEG, PNG, WebP, and AVIF images are allowed.");
      }
      if (file.size > MAX_IMAGE_BYTES) {
        throw new Error("Product image size must be 5 MB or smaller.");
      }

      const client = requireClient();
      const safeName = file.name.toLowerCase().replace(/[^a-z0-9._-]+/g, "-");
      const cleanFolder = folder.replace(/^\/+|\/+$/g, "");
      const objectPath = `${cleanFolder}/${Date.now()}-${safeName}`;

      const { data, error } = await client.storage
        .from(backendConfig.supabaseStorageBucket)
        .upload(objectPath, file, {
          cacheControl: "3600",
          upsert: false,
        });

      if (error) throw error;
      return {
        path: data.path,
        url: resolveImageUrl(data.path),
      };
    },

    async deleteProductImage(path: string): Promise<void> {
      const client = requireClient();
      const { error } = await client.storage
        .from(backendConfig.supabaseStorageBucket)
        .remove([path]);

      if (error) throw error;
    },
  },
};
