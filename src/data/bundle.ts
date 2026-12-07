export interface PriceData {
  current: number;
  original?: number;
  interval?: "month";
}

export interface QuantityData {
  value: number;
  minus?: string;
  plus?: string;
}

export interface ProductVariantData {
  id: string;
  label: string;
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  width?: number;
}

export type CatalogCategory = "cameras" | "plan" | "accessories" | "sensors";

export interface ProductData {
  id: string;
  category: CatalogCategory;
  name: string;
  description: string;
  image?: string;
  discount?: number;
  variants?: ProductVariantData[];
  quantity: QuantityData;
  price: PriceData;
}
