import Header from "@/components/header"
import Footer from "@/components/footer"
import ProfileLayout from "@/features/user-auth/components/profile-layout"
import { OrdersHistory } from "@/features/user-auth/components/orders-history"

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
