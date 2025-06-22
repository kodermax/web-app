import Header from "@/src/components/header"
import Footer from "@/src/components/footer"
import SizeGuidePage from "@/src/components/size-guide-page"
import Breadcrumbs from "@/src/components/breadcrumbs"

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
