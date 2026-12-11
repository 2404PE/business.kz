import { CATEGORIES, LISTING_TYPES } from "../types";

export const SORTS = ["newest", "priceAsc", "priceDesc", "profit"] as const;
export type Sort = (typeof SORTS)[number];

export interface Filters {
  search: string;
  type: string;
  category: string;
  sort: Sort;
}

export const DEFAULT_FILTERS: Filters = { search: "", type: "", category: "", sort: "newest" };

const SORT_QUERY: Record<Sort, [field: string, order: "asc" | "desc"]> = {
  newest: ["createdAt", "desc"],
  priceAsc: ["price", "asc"],
  priceDesc: ["price", "desc"],
  profit: ["monthlyProfit", "desc"],
};

function oneOf<T extends string>(allowed: readonly T[], value: string | null): T | undefined {
  return allowed.find((item) => item === value);
}

/** Reads filters from the address bar; unknown values are dropped. */
export function parseFilters(params: URLSearchParams): Filters {
  return {
    search: params.get("search") ?? "",
    type: oneOf(LISTING_TYPES, params.get("type")) ?? "",
    category: oneOf(CATEGORIES, params.get("category")) ?? "",
    sort: oneOf(SORTS, params.get("sort")) ?? "newest",
  };
}

/** Address-bar form of the filters, without default values. */
export function filtersToParams(filters: Filters): URLSearchParams {
  const params = new URLSearchParams();
  if (filters.search.trim()) params.set("search", filters.search.trim());
  if (filters.type) params.set("type", filters.type);
  if (filters.category) params.set("category", filters.category);
  if (filters.sort !== "newest") params.set("sort", filters.sort);
  return params;
}

/** json-server request for the filters. */
export function listingsPath(filters: Filters): string {
  const params = new URLSearchParams();
  if (filters.search.trim()) params.set("q", filters.search.trim());
  if (filters.type) params.set("type", filters.type);
  if (filters.category) params.set("category", filters.category);
  const [field, order] = SORT_QUERY[filters.sort];
  params.set("_sort", field);
  params.set("_order", order);
  return `/listings?${params}`;
}
