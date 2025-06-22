import Header from "@/src/components/header"
import Footer from "@/src/components/footer"
import CheckoutPage from "@/src/features/checkout/components/checkout-page"
import Breadcrumbs from "@/src/components/breadcrumbs"

export default function Checkout() {
  const breadcrumbItems = [
    { label: "Главная", href: "/" },
    { label: "Корзина", href: "/cart" },
    { label: "Оформление заказа", href: "/checkout" },
  ]

  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <Breadcrumbs items={breadcrumbItems} />
        <CheckoutPage />
      </main>
      <Footer />
    </div>
  )
}
