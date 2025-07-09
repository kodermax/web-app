import type { 
  FeaturedBrand, 
  FeaturedBrandsList, 
  BrandListItem as ApiBrandListItem, 
  BrandsList, 
  BrandDetail 
} from "@qco/web-validators"

// Упрощенный тип для отображения в списке
export interface BrandListItem {
  id: string
  name: string
  slug: string
  logo?: string | null
  country?: string | null
  isFeatured?: boolean
}

export interface BrandDetailData {
  id: string
  name: string
  slug: string
  description: string
  shortDescription?: string
  logo?: string
  foundedYear?: number
  countryOfOrigin?: string
  isFeatured?: boolean
}

export interface BrandProductsData {
  products: any[]
  totalCount: number
  page: number
  limit: number
  totalPages: number
}

export type { 
  FeaturedBrand, 
  FeaturedBrandsList, 
  ApiBrandListItem, 
  BrandsList, 
  BrandDetail 
} 
