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
  name?: string;
  tax_doc?: string;
  phone_number?: string;
  address?: Address;
}

export interface SearchStore {
  name?: string;
  tax_doc?: string;
  phone_number?: string;
}

export type CURRENCIES = "USD" | "VES";