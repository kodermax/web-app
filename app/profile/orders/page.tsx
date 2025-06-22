import Header from "@/src/components/header"
import Footer from "@/src/components/footer"
import ProfileLayout from "@/src/features/user-auth/components/profile-layout"
import OrdersHistory from "@/src/features/user-auth/components/orders-history"

export default function OrdersPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <ProfileLayout>
          <OrdersHistory />
        </ProfileLayout>
      </main>
      <Footer />
    </div>
  )
}
