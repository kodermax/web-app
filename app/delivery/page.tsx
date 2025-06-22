import Header from "@/src/components/header"
import Footer from "@/src/components/footer"
import DeliveryPage from "@/src/components/delivery-page"
import Breadcrumbs from "@/src/components/breadcrumbs"

export default function Delivery() {
  const breadcrumbItems = [
    { label: "Главная", href: "/" },
    { label: "Доставка и оплата", href: "/delivery" },
  ]

  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <Breadcrumbs items={breadcrumbItems} />
        <DeliveryPage />
      </main>
      <Footer />
    </div>
  )
}
