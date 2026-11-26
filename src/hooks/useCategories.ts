import { useEffect, useState } from "react";
import { productService } from "@/services/productService";
import type { Category, Gender } from "@/types";

export function useCategories(gender?: Gender) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let active = true;

    productService
      .getCategories(gender)
      .then((data) => {
        if (!active) return;
        setCategories(data);
        setError(null);
      })
      .catch((err: unknown) => {
        if (!active) return;
        console.error("Failed to load categories:", err);
        setError(err instanceof Error ? err : new Error("Failed to load categories"));
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [gender]);

  return { categories, loading, error };
}
