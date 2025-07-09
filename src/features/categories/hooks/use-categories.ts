import { useQuery } from '@tanstack/react-query'
import { useTRPC } from '@/trpc/react'
import { categoryListInputV2, categoryIdInputV2, categorySlugInputV2 } from '@qco/web-validators'
import { z } from 'zod'

export function useCategories(options?: {
    limit?: number
    offset?: number
    parentId?: string
    includeChildren?: boolean
}) {
    const trpc = useTRPC()
    const queryOptions = trpc.category.list.queryOptions(
        categoryListInputV2.parse({
            limit: options?.limit ?? 10,
            offset: options?.offset ?? 0,
            parentId: options?.parentId,
            includeChildren: options?.includeChildren ?? false,
        }),
        {
            staleTime: 5 * 60 * 1000, // 5 minutes
        }
    )

    return useQuery(queryOptions)
}

export function useCategoryById(id: string) {
    const trpc = useTRPC()
    const queryOptions = trpc.category.getById.queryOptions(
        categoryIdInputV2.parse({ id }),
        {
            staleTime: 5 * 60 * 1000, // 5 minutes
        }
    )

    return useQuery(queryOptions)
}

export function useCategoryBySlug(slug: string) {
    const trpc = useTRPC()
    const queryOptions = trpc.category.getBySlug.queryOptions(
        categorySlugInputV2.parse({ slug }),
        {
            staleTime: 5 * 60 * 1000, // 5 minutes
        }
    )

    return useQuery(queryOptions)
}

export function useCategoryMenu() {
    const trpc = useTRPC()
    const queryOptions = trpc.category.getMenu.queryOptions(undefined, {
        staleTime: 10 * 60 * 1000, // 10 minutes
    })

    return useQuery(queryOptions)
}

export function useSubcategories(parentId: string) {
    const trpc = useTRPC()
    const queryOptions = trpc.category.list.queryOptions(
        categoryListInputV2.parse({
            parentId,
            limit: 50,
            offset: 0,
            includeChildren: false,
        }),
        {
            staleTime: 5 * 60 * 1000, // 5 minutes
        }
    )

    return useQuery(queryOptions)
}

export function useCategoryIds(slugs: string[]) {
    const trpc = useTRPC()
    const queryOptions = trpc.category.getCategoryIds.queryOptions(
        z.object({ slugs: z.array(z.string()) }).parse({ slugs }),
        {
            staleTime: 10 * 60 * 1000, // 10 minutes
        }
    )

    return useQuery(queryOptions)
}

export function useChildrenByParentSlug(parentSlug: string) {
    const trpc = useTRPC()
    const queryOptions = trpc.category.getChildrenByParentSlug.queryOptions(
        z.object({ parentSlug: z.string() }).parse({ parentSlug }),
        {
            staleTime: 5 * 60 * 1000, // 5 minutes
        }
    )

    return useQuery(queryOptions)
} 
