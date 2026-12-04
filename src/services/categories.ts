import { apiRequest } from "@/src/lib/api";

export type ApiSubcategory = {
  id: number;
  name: string;
  slug: string;
  description?: string | null;
  icon?: string | null;
  sort_order?: number;
  listings_count?: number;
  status?: boolean | string;
  field_schema?: string | null;
  children?: ApiSubcategory[];
};

export type ApiCategory = {
  id: number;
  name: string;
  slug: string;
  description?: string | null;
  icon?: string | null;
  image?: string | null;
  sort_order?: number;
  listings_count?: number;
  status?: boolean | string;
  field_schema?: string | null;
  subcategories: ApiSubcategory[];
};

export async function fetchCategories() {
  return apiRequest<ApiCategory[]>("/categories");
}

/** Subcategory slugs marked inactive in the admin. The public site hides these. */
export async function fetchInactiveSubcategorySlugs() {
  const slugs = await apiRequest<string[]>("/subcategories/inactive");
  return Array.isArray(slugs) ? slugs : [];
}
