import type { BaseDB, ProductDescriptor } from "./general";
import type { CURRENCIES } from "./stores";

export interface BaseSelling extends BaseDB {
  transaction_id: string;
  id: string;
}

export interface SearchSelling {
  transaction_id?: string;
  total?: number;
  description?: string;
  currency?: CURRENCIES;
}

export interface PatchSelling {
  total?: number;
  description?: string;
  product?: ProductDescriptor;
  currency?: CURRENCIES;
}

export interface Selling extends BaseSelling {
  total: number;
  description: string;
  product?: ProductDescriptor;
  currency: CURRENCIES;
}