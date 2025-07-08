import Footer from "@/components/footer"
import CatalogPageLayout from "@/features/products/components/catalog-page-layout"
import { Suspense } from "react"
import { Skeleton } from "@/components/ui/skeleton"
import { CategoryBreadcrumbs } from "@/features/products/components/category-breadcrumbs"

interface SubcategoryPageProps {
    params: Promise<{
        slug: string
        subslug: string
    }>
}

export default async function SubcategoryPage({ params }: SubcategoryPageProps) {
    const { slug, subslug } = await params

    return (
        <div className="min-h-screen">
            <main className="container mx-auto px-4 py-8">
                <Suspense fallback={<BreadcrumbsSkeleton />}>
                    <CategoryBreadcrumbs categorySlug={slug} subcategorySlug={subslug} />
                </Suspense>
                <Suspense fallback={<CategoryPageSkeleton />}>
                    <CatalogPageLayout category={slug} subcategory={subslug} />
                </Suspense>
            </main>
            <Footer />
        </div>
    )
}

function BreadcrumbsSkeleton() {
    return (
        <div className="flex items-center space-x-2 mb-8">
            <Skeleton className="h-4 w-16" />
            <Skeleton className="h-4 w-4" />
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-4 w-4" />
            <Skeleton className="h-4 w-24" />
        </div>
    )
}

function CategoryPageSkeleton() {
    return (
        <div className="space-y-6">
            <div>
                <Skeleton className="h-10 w-64 mb-2" />
                <Skeleton className="h-4 w-48" />
            </div>

            <div className="flex items-center justify-between">
                <Skeleton className="h-10 w-32" />
                <div className="flex items-center gap-4">
                    <Skeleton className="h-10 w-40" />
                    <Skeleton className="h-10 w-20" />
                </div>
            </div>

            <div className="grid lg:grid-cols-4 gap-8">
                <div className="hidden lg:block space-y-8">
                    <Skeleton className="h-96 w-full" />
                    <Skeleton className="h-px w-full" />
                    <Skeleton className="h-64 w-full" />
                </div>

                <div className="lg:col-span-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                        {Array.from({ length: 9 }).map((_, i) => (
                            <Skeleton key={i} className="h-96 w-full" />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
} 