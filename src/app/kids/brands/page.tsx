'use client'
import { Suspense } from "react"
import Footer from "@/components/footer"
import Breadcrumbs from "@/components/breadcrumbs"
import { BrandsByCategory } from "@/features/brands"

export default function KidsBrandsPage() {
    const breadcrumbItems = [
        { label: "Главная", href: "/" },
        { label: "Бренды", href: "/brands" },
        { label: "Бренды для детей", href: "/kids/brands" },
    ]

    return (
        <div className="min-h-screen">
            <main className="container mx-auto px-4 py-8">
                <Breadcrumbs items={breadcrumbItems} />

                <Suspense fallback={<div>Loading...</div>}>
                    <BrandsByCategory
                        categorySlug="detyam"
                        limit={12}
                        showViewAll={false}
                        showHeader={false}
                    />
                </Suspense>
            </main>
            <Footer />
        </div>
    )
} 
