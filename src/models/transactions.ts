import type { BaseDB } from "./general";
import type { CURRENCIES } from "./stores";

export interface BaseTransaction extends BaseDB {
  store_id: string;
  id: string;
}

export interface SearchTransaction {
  store_id?: string;
  balance?: number;
  description?: string;
  currency?: CURRENCIES;
}

export interface PatchTransaction {
  balance?: number;
  description?: string;
  currency?: CURRENCIES;
}

export interface Transaction extends BaseTransaction {
  balance: number;
  description: string;
  currency: CURRENCIES;
}