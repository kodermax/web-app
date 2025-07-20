import type {
  BrandListItem as ApiBrandListItem,
  BrandDetail,
  BrandsList,
  FeaturedBrand,
  FeaturedBrandsList,
  ProductItem,
} from "@qco/web-validators";

// Упрощенный тип для отображения в списке
export interface BrandListItem {
  id: string;
  name: string;
  slug: string;
  logo?: string | null;
  country?: string | null;
  isFeatured?: boolean;
}

export interface BrandDetailData {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription?: string;
  logo?: string;
  foundedYear?: string;
  countryOfOrigin?: string;
  isFeatured?: boolean;
  website?: string;
  email?: string;
  phone?: string;
  brandColor?: string;
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string[];
}

export interface BrandProductsData {
  products: ProductItem[];
  totalCount: number;
  page: number;
  limit: number;
  totalPages: number;
}

export type {
  FeaturedBrand,
  FeaturedBrandsList,
  ApiBrandListItem,
  BrandsList,
  BrandDetail,
};
