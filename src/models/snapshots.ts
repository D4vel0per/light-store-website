import type { BaseDB } from "./general";
import type { CURRENCIES } from "./stores";

export interface BaseSnapshot extends BaseDB {
  product_id: string;
  store_id: string;
  id: string;
}

export interface SearchSnapshot {
  product_id?: string;
  store_id?: string;
  production_cost?: number;
  selling_cost?: number;
  currency?: CURRENCIES;
}

export interface PatchSnapshot {
  production_cost?: number;
  selling_cost?: number;
  currency?: CURRENCIES;
}

export interface Snapshot extends BaseSnapshot {
  production_cost: number;
  selling_cost: number;
  currency: CURRENCIES;
}