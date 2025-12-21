import type { Product } from "./Product.interface"
export default interface FetchProductListResponse {
  products: Array<Product>
}