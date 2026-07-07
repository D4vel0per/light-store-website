import type { CURRENCIES } from "./stores";

export interface BaseTransaction {
  store_id: string;
}

export interface SearchTransaction {
  store_id?: string | null;
  balance?: number | null;
  description?: string | null;
  currency?: CURRENCIES | null;
}

export interface PatchTransaction {
  balance?: number | null;
  description?: string | null;
  currency?: CURRENCIES | null;
}