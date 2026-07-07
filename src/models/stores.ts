export interface Address {
  region: string;
  city: string;
  country_code: string;
}

export interface Store {
  id: string;
  name: string;
  tax_doc: string;
  phone_number: string;
  address: Address;
}

export interface PatchStore {
  name?: string | null;
  tax_doc?: string | null;
  phone_number?: string | null;
  address?: Address | null;
}

export interface SearchStore {
  name?: string | null;
  tax_doc?: string | null;
  phone_number?: string | null;
}

export type CURRENCIES = "USD" | "VES";