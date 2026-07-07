import type { ProductDescriptor } from "./general";
import type { CURRENCIES } from "./stores";

export interface BaseSelling {
  transaction_id: string;
}

export interface SearchSelling {
  transaction_id?: string | null;
  total?: number | null;
  description?: string | null;
  currency?: CURRENCIES | null;
}

export interface PatchSelling {
  total?: number | null;
  description?: string | null;
  product?: ProductDescriptor | null;
  currency?: CURRENCIES | null;
}