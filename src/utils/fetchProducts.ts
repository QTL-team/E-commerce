import products from "../data/products.json"
import type {Product} from "../types/product"

export const fetchProducts = (): Product[] => {
  return products
}