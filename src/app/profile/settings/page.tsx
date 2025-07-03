import Footer from "@/components/footer"
import { ProfileLayout } from "@/features/user-auth/components/profile-layout"
import { AuthGuard } from "@/features/user-auth/components/auth-guard"

export default function SettingsPage() {
    return (
        <AuthGuard>
            <div className="min-h-screen">
                <main className="container mx-auto px-4 py-8">
                    <ProfileLayout>
                        <div className="space-y-6">
                            <div>
                                <h2 className="text-2xl font-bold mb-2">Настройки</h2>
                                <p className="text-muted-foreground">Настройки аккаунта</p>
                            </div>
                            <div className="text-center py-8">
                                <p className="text-gray-500">Компонент настроек будет добавлен позже</p>
                            </div>
                        </div>
                    </ProfileLayout>
                </main>
                <Footer />
            </div>
        </AuthGuard>
    )
} 