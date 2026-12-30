export type Category = "cameras" | "sensors" | "accessories" | "plan";
export interface Variant {
  id: string;
  label: string;
  swatch: string;
  image?: string;
}
export interface Product {
  id: string;
  name: string;
  description: string;
  category: Category;
  price: number;
  compareAt?: number;
  badge?: string;
  image: string;
  variants?: Variant[];
  learnMore?: string;
  included?: boolean;
  initialQuantity?: number;
}
export interface CartLine {
  productId: string;
  variantId?: string;
  quantity: number;
}
