import type { ProductDescriptor } from "./general";
import type { CURRENCIES } from "./stores";

export interface BaseBilling {
  transaction_id: string;
}

export interface PatchBilling {
  total?: number | null;
  description?: string | null;
  product?: ProductDescriptor | null;
  currency?: CURRENCIES | null;
}

export interface SearchBilling {
  total?: number | null;
  description?: string | null;
  product_id?: string | null;
  currency?: CURRENCIES | null;
}