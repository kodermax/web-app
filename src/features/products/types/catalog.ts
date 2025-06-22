export interface CatalogFilters {
  brands: string[]
  priceRange: [number, number]
  sizes: string[]
  colors: string[]
  categories: string[]
  inStock: boolean
}

export interface SortOption {
  value: string
  label: string
}

export interface CatalogPageProps {
  category?: string
  subcategory?: string
  searchQuery?: string
}

export type ViewMode = "grid" | "list"

export interface FilterOption {
  id: string
  name: string
  count: number
}
