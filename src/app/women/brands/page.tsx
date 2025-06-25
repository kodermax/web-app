import Header from "@/components/header"
import Footer from "@/components/footer"
import BrandsPage from "@/components/brands-page"
import Breadcrumbs from "@/components/breadcrumbs"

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
