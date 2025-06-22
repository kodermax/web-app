import Header from "@/src/components/header"
import Footer from "@/src/components/footer"
import BrandsPage from "@/src/components/brands-page"
import Breadcrumbs from "@/src/components/breadcrumbs"

export default function WomenBrandsPage() {
  const breadcrumbItems = [
    { label: "Главная", href: "/" },
    { label: "Женщинам", href: "/women" },
    { label: "Бренды", href: "/women/brands" },
  ]

  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <Breadcrumbs items={breadcrumbItems} />
        <BrandsPage category="women" />
      </main>
      <Footer />
    </div>
  )
}
