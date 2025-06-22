import { notFound } from "next/navigation"
import Header from "@/src/components/header"
import Footer from "@/src/components/footer"
import ProductDetail from "@/src/features/products/components/product-detail"
import ProductRecommendations from "@/src/features/products/components/product-recommendations"
import Breadcrumbs from "@/src/components/breadcrumbs"
import { getProduct } from "@/src/data/products"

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
