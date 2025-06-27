'use client'
import { Suspense } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import Breadcrumbs from "@/components/breadcrumbs"
import { BrandDetailPage } from "@/features/brands"

interface BrandPageProps {
    params: Promise<{
        slug: string
    }>
}

export default async function BrandPage({ params }: BrandPageProps) {
    const { slug } = await params

    const breadcrumbItems = [
        { label: "Главная", href: "/" },
        { label: "Бренды", href: "/brands" },
        { label: slug, href: `/brands/${slug}` },
    ]

    return (
        <div className="min-h-screen">
            <Header />
            <main className="container mx-auto px-4 py-8">
                <Breadcrumbs items={breadcrumbItems} />
                <Suspense fallback={<div>Loading...</div>}>
                    <BrandDetailPage slug={slug} />
                </Suspense>
            </main>
            <Footer />
        </div>
    )
} 