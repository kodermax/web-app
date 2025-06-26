"use client"

import { useTRPC } from "@/trpc/react"
import { useQuery } from "@tanstack/react-query"
import type { RouterOutputs } from "@qco/web-api"

type CategoryData = RouterOutputs["categories"]["getBySlug"]

export function useCategoryData(categorySlug?: string) {
  const trpc = useTRPC()
  
  const categoryQueryOptions = trpc.categories.getBySlug.queryOptions({
    slug: categorySlug || "",
  })

  const { data: categoryData, isLoading, error } = useQuery({
    ...categoryQueryOptions,
    enabled: !!categorySlug,
    staleTime: 1000 * 60 * 5, // 5 минут
  })

  return {
    categoryData,
    isLoading,
    error,
  }
} 