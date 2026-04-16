// types/product.ts
export interface Product {
  id: number
  barcode: string
  name: string
  description: string | null
  price: string
  cost: string
  stock: number
  categoryId: number
  createdAt: string
  updatedAt: string
  category: {
    id: number
    name: string
    description: string
    createdAt: string
    updatedAt: string
  }
}

export interface Category {
  id: number
  name: string
  description: string
  createdAt: string
  updatedAt: string
  _count: {
    products: number
  }
}

export interface CategoriesResponse {
  data: Category[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
    hasNext: boolean
    hasPrev: boolean
  }
}
