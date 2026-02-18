export interface Product {
  id: number
  name: string
  price: number
  image: string
}

export interface ProductsResponse {
  products: Product[]
  total: number
  totalPages: number
  currentPage: number
  limit: number
}
