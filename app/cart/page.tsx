import Header from "@/src/components/header"
import Footer from "@/src/components/footer"
import CartPage from "@/src/features/cart/components/cart-page"
import Breadcrumbs from "@/src/components/breadcrumbs"

export default function Cart() {
  const breadcrumbItems = [
    { label: "Главная", href: "/" },
    { label: "Корзина", href: "/cart" },
  ]

  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <Breadcrumbs items={breadcrumbItems} />
        <CartPage />
      </main>
      <Footer />
    </div>
  )
}
