import type { FilterState, Product } from "@/types";

export function applyProductFilter(products: Product[], filter?: FilterState): Product[] {
  let result = [...products];

  if (!filter) return result;

  if (filter.gender && filter.gender !== "all") {
    result = result.filter((p) => p.gender === filter.gender);
  }

  if (filter.category) {
    const targetCategory = filter.category.toLowerCase();
    result = result.filter((p) => p.categorySlug.toLowerCase() === targetCategory);
  }

  if (filter.minPrice !== undefined) {
    result = result.filter((p) => p.price >= (filter.minPrice ?? 0));
  }

  if (filter.maxPrice !== undefined && filter.maxPrice > 0) {
    result = result.filter((p) => p.price <= (filter.maxPrice ?? Infinity));
  }

  if (filter.searchQuery && filter.searchQuery.trim() !== "") {
    const q = filter.searchQuery.toLowerCase().trim();
    result = result.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        (p.fabric ? p.fabric.toLowerCase().includes(q) : false)
    );
  }

  if (filter.sortBy) {
    switch (filter.sortBy) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "newest":
        result.sort((a, b) => (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0));
        break;
      case "featured":
      default:
        result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
        break;
    }
  }

  return result;
}
