
import Footer from "@/components/footer"
import CartPage from "@/features/cart/components/cart-page"
import Breadcrumbs from "@/components/breadcrumbs"

export default function Cart() {
  const breadcrumbItems = [
    { label: "Главная", href: "/" },
    { label: "Корзина", href: "/cart" },
  ]

  return (
    <div className="min-h-screen">
      <main className="container mx-auto px-4 py-8">
        <Breadcrumbs items={breadcrumbItems} />
        <CartPage />
      </main>
      <Footer />
    </div>
  )
}
