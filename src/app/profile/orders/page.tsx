import Footer from "@/components/footer"
import { ProfileLayout } from "@/features/user-auth/components/profile-layout"
import { AuthGuard } from "@/features/user-auth/components/auth-guard"
import OrdersHistory from "@/features/user-auth/components/orders-history"

export default function OrdersPage() {
  return (
    <AuthGuard>
      <div className="min-h-screen">
        <main className="container mx-auto px-4 py-8">
          <ProfileLayout>
            <OrdersHistory />
          </ProfileLayout>
        </main>
        <Footer />
      </div>
    </AuthGuard>
  )
}
