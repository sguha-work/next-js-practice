import { ProductType } from "../types/product-type.type";

export interface Product {
  id: number;
  productName: string;
  title: string;
  type: ProductType;
  price: number;
  image: string;
  description: string;
}