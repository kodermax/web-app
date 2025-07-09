'use client'
import { useTRPC } from "@/trpc/react"
import { useQuery } from "@tanstack/react-query"
import type { FeaturedBrand } from "../types"

interface UseFeaturedBrandsOptions {
  limit?: number
}

export function useFeaturedBrands(options: UseFeaturedBrandsOptions = {}) {
  const { limit = 6 } = options

  const trpc = useTRPC()

  const featuredBrandsQueryOptions = trpc.brands.getFeatured.queryOptions({ limit })

  const { data, isPending, error } = useQuery(featuredBrandsQueryOptions)

  return {
    brands: (data || []) as FeaturedBrand[],
    isLoading: isPending,
    error,
  }
} 
