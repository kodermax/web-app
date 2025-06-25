import Header from "@/components/header"
import Footer from "@/components/footer"
import ReturnsPage from "@/components/returns-page"
import Breadcrumbs from "@/components/breadcrumbs"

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
