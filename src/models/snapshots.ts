import type { CURRENCIES } from "./stores";

export interface BaseSnapshot {
  product_id: string;
  store_id: string;
}

export interface SearchSnapshot {
  product_id?: string | null;
  store_id?: string | null;
  production_cost?: number | null;
  selling_cost?: number | null;
  currency?: CURRENCIES | null;
}

export interface PatchSnapshot {
  production_cost?: number | null;
  selling_cost?: number | null;
  currency?: CURRENCIES | null;
}