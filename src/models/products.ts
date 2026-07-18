export interface BaseProduct {
  store_id: string;
  id: string;
}

export interface SearchProduct {
  name?: string;
  brand?: string;
  description?: string;
  code?: string;
  tags?: string[];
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
  name?: string;
  brand?: string;
  description?: string;
  descriptors?: Record<string, string>;
  code?: string;
  life_cicle?: LifeCicle;
  quantity?: number;
  measurement?: Measurement;
  tags?: string[];
}

export interface Product extends BaseProduct {
  name: string;
  brand: string;
  description: string;
  descriptors: Record<string, string>;
  code: string;
  life_cicle: LifeCicle;
  quantity: number;
  measurement: Measurement;
  tags: string[];
}