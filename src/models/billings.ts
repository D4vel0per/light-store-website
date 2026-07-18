import type { BaseDB, ProductDescriptor } from "./general";
import type { CURRENCIES } from "./stores";

export interface BaseBilling extends BaseDB {
  transaction_id: string;
  id: string;
}

export interface PatchBilling {
  total?: number;
  description?: string;
  product?: ProductDescriptor;
  currency?: CURRENCIES;
}

export interface SearchBilling {
  total?: number;
  description?: string;
  product_id?: string;
  currency?: CURRENCIES;
}

export interface Billing extends BaseBilling {
  total: number;
  description: string;
  product?: ProductDescriptor;
  currency?: CURRENCIES;
}