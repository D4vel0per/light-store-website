import type { CURRENCIES } from "./stores";

export interface BaseDB {
  created_at: string;
  updated_at?: string | null;
}

export interface ProductDescriptor {
  quantity: number;
  price_per_unit: number;
  product_id: string;
  currency: CURRENCIES;
}