export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  __InternalSupabase: {
    PostgrestVersion: "17.1";
  };
  public: {
    Tables: {
      categories: {
        Row: {
          created_at: string;
          description: string | null;
          gender: string;
          id: number;
          image_url: string;
          is_active: boolean;
          item_count: number;
          name: string;
          slug: string;
          sort_order: number;
          tagline: string | null;
          updated_at: string;
        };
        Insert: {
          created_at?: string;
          description?: string | null;
          gender: string;
          id?: never;
          image_url: string;
          is_active?: boolean;
          item_count?: number;
          name: string;
          slug: string;
          sort_order?: number;
          tagline?: string | null;
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          description?: string | null;
          gender?: string;
          id?: never;
          image_url?: string;
          is_active?: boolean;
          item_count?: number;
          name?: string;
          slug?: string;
          sort_order?: number;
          tagline?: string | null;
          updated_at?: string;
        };
        Relationships: [];
      };
      customer_reviews: {
        Row: {
          author: string;
          comment: string;
          created_at: string;
          display_date: string;
          id: number;
          is_published: boolean;
          location: string;
          product_id: number | null;
          product_name: string;
          rating: number;
        };
        Insert: {
          author: string;
          comment: string;
          created_at?: string;
          display_date: string;
          id?: never;
          is_published?: boolean;
          location: string;
          product_id?: number | null;
          product_name: string;
          rating: number;
        };
        Update: {
          author?: string;
          comment?: string;
          created_at?: string;
          display_date?: string;
          id?: never;
          is_published?: boolean;
          location?: string;
          product_id?: number | null;
          product_name?: string;
          rating?: number;
        };
        Relationships: [
          {
            foreignKeyName: "customer_reviews_product_id_fkey";
            columns: ["product_id"];
            isOneToOne: false;
            referencedRelation: "products";
            referencedColumns: ["id"];
          },
        ];
      };
      hero_banners: {
        Row: {
          badge: string | null;
          created_at: string;
          cta_link: string;
          cta_text: string;
          id: number;
          image_url: string;
          is_active: boolean;
          sort_order: number;
          subtitle: string | null;
          title: string;
          updated_at: string;
        };
        Insert: {
          badge?: string | null;
          created_at?: string;
          cta_link?: string;
          cta_text?: string;
          id?: never;
          image_url: string;
          is_active?: boolean;
          sort_order?: number;
          subtitle?: string | null;
          title: string;
          updated_at?: string;
        };
        Update: {
          badge?: string | null;
          created_at?: string;
          cta_link?: string;
          cta_text?: string;
          id?: never;
          image_url?: string;
          is_active?: boolean;
          sort_order?: number;
          subtitle?: string | null;
          title?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      products: {
        Row: {
          best_seller: boolean;
          category_id: number;
          colors: string[];
          created_at: string;
          description: string;
          fabric: string | null;
          featured: boolean;
          gender: string;
          id: number;
          image_url: string;
          images: string[];
          in_stock: boolean;
          is_active: boolean;
          is_new_arrival: boolean;
          name: string;
          old_price: number | null;
          price: number;
          sizes: string[];
          slug: string;
          updated_at: string;
          work: string | null;
        };
        Insert: {
          best_seller?: boolean;
          category_id: number;
          colors?: string[];
          created_at?: string;
          description: string;
          fabric?: string | null;
          featured?: boolean;
          gender: string;
          id?: never;
          image_url: string;
          images?: string[];
          in_stock?: boolean;
          is_active?: boolean;
          is_new_arrival?: boolean;
          name: string;
          old_price?: number | null;
          price: number;
          sizes?: string[];
          slug: string;
          updated_at?: string;
          work?: string | null;
        };
        Update: {
          best_seller?: boolean;
          category_id?: number;
          colors?: string[];
          created_at?: string;
          description?: string;
          fabric?: string | null;
          featured?: boolean;
          gender?: string;
          id?: never;
          image_url?: string;
          images?: string[];
          in_stock?: boolean;
          is_active?: boolean;
          is_new_arrival?: boolean;
          name?: string;
          old_price?: number | null;
          price?: number;
          sizes?: string[];
          slug?: string;
          updated_at?: string;
          work?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "products_category_id_fkey";
            columns: ["category_id"];
            isOneToOne: false;
            referencedRelation: "categories";
            referencedColumns: ["id"];
          },
        ];
      };
      profiles: {
        Row: {
          created_at: string;
          email: string;
          full_name: string | null;
          id: string;
          role: string;
          updated_at: string;
        };
        Insert: {
          created_at?: string;
          email: string;
          full_name?: string | null;
          id: string;
          role?: string;
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          email?: string;
          full_name?: string | null;
          id?: string;
          role?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};
