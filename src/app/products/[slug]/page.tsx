import Header from "@/components/header"
import Footer from "@/components/footer"
import ProductDetailPage from "@/features/products/components/product-detail-page"
import ProductRecommendations from "@/features/products/components/product-recommendations"
import Breadcrumbs from "@/components/breadcrumbs"

interface ProductPageProps {
  params: Promise<{
    slug: string
  }>
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params
  const breadcrumbItems = [
    { label: "Главная", href: "/" },
    { label: "Продукты", href: "/catalog" },
    { label: "Загрузка...", href: "#" },
  ]

  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <Breadcrumbs items={breadcrumbItems} />
        <ProductDetailPage slug={slug} />
        <ProductRecommendations currentProductId={slug} />
      </main>
      <Footer />
    </div>
  )
}
