import { notFound } from "next/navigation"
import Header from "@/components/header"
import Footer from "@/components/footer"
import ProductDetail from "@/features/products/components/product-detail"
import ProductRecommendations from "@/features/products/components/product-recommendations"
import Breadcrumbs from "@/components/breadcrumbs"
import { getProduct } from "@/data/products"

interface ProductPageProps {
  params: {
    id: string
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  const product = getProduct(params.id)

  if (!product) {
    notFound()
  }

  const breadcrumbItems = [
    { label: "Главная", href: "/" },
    { label: product.category, href: "/women" },
    { label: product.subcategory, href: "/women/clothing" },
    { label: product.name, href: `/products/${product.id}` },
  ]

  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <Breadcrumbs items={breadcrumbItems} />
        <ProductDetail product={product} />
        <ProductRecommendations currentProductId={product.id} />
      </main>
      <Footer />
    </div>
  )
}
