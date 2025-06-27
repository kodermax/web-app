import Header from "@/components/header"
import Footer from "@/components/footer"
import { ProfileLayout } from "@/features/user-auth/components/profile-layout"
import { AuthGuard } from "@/features/user-auth/components/auth-guard"

export default function OrdersPage() {
  return (
    <AuthGuard>
      <div className="min-h-screen">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <ProfileLayout>
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-2">Мои заказы</h2>
                <p className="text-muted-foreground">История ваших заказов</p>
              </div>
              {/* Здесь будет компонент OrdersHistory */}
              <div className="text-center py-8">
                <p className="text-gray-500">Компонент истории заказов будет добавлен позже</p>
              </div>
            </div>
          </ProfileLayout>
        </main>
        <Footer />
      </div>
    </AuthGuard>
  )
}
