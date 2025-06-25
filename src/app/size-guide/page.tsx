import Header from "@/components/header"
import Footer from "@/components/footer"
import SizeGuidePage from "@/components/size-guide-page"
import Breadcrumbs from "@/components/breadcrumbs"

export default function SizeGuide() {
  const breadcrumbItems = [
    { label: "Главная", href: "/" },
    { label: "Размерная сетка", href: "/size-guide" },
  ]

  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <Breadcrumbs items={breadcrumbItems} />
        <SizeGuidePage />
      </main>
      <Footer />
    </div>
  )
}
