export interface BaseProduct {
  store_id: string;
}

export interface SearchProduct {
  name?: string | null;
  brand?: string | null;
  description?: string | null;
  code?: string | null;
  tags?: string[] | null;
}

export interface LifeCicle {
  production: string;
  expiration: string;
}

export interface Measurement {
  singular: string;
  plural: string;
}

export interface PatchProduct {
  name?: string | null;
  brand?: string | null;
  description?: string | null;
  descriptors?: Record<string, string> | null;
  code?: string | null;
  life_cicle?: LifeCicle | null;
  quantity?: number | null;
  measurement?: Measurement | null;
  tags?: string[] | null;
}