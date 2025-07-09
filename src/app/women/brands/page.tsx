'use client'
import { Suspense } from "react"
import Footer from "@/components/footer"
import Breadcrumbs from "@/components/breadcrumbs"
import { BrandsByCategory } from "@/features/brands"

export default function WomenBrandsPage() {
    const breadcrumbItems = [
        { label: "Главная", href: "/" },
        { label: "Бренды", href: "/brands" },
        { label: "Бренды для женщин", href: "/women/brands" },
    ]

    return (
        <div className="min-h-screen">
            <main className="container mx-auto px-4 py-8">
                <Breadcrumbs items={breadcrumbItems} />

                <Suspense fallback={<div>Loading...</div>}>
                    <BrandsByCategory
                        categorySlug="zhenshchinam"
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
