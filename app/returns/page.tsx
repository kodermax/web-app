import Header from "@/src/components/header"
import Footer from "@/src/components/footer"
import ReturnsPage from "@/src/components/returns-page"
import Breadcrumbs from "@/src/components/breadcrumbs"

export default function Returns() {
  const breadcrumbItems = [
    { label: "Главная", href: "/" },
    { label: "Возврат и обмен", href: "/returns" },
  ]

  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <Breadcrumbs items={breadcrumbItems} />
        <ReturnsPage />
      </main>
      <Footer />
    </div>
  )
}
