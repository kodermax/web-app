import Header from "@/components/header"
import Footer from "@/components/footer"
import DeliveryPage from "@/components/delivery-page"
import Breadcrumbs from "@/components/breadcrumbs"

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
