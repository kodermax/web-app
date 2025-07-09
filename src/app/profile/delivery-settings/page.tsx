import Footer from "@/components/footer"
import { ProfileLayout } from "@/features/user-auth/components/profile-layout"
import { AuthGuard } from "@/features/user-auth/components/auth-guard"
import { DeliverySettingsList } from "@/features/delivery-settings/components/delivery-settings-list"

export default function DeliverySettingsPage() {
    return (
        <AuthGuard>
            <div className="min-h-screen">
                <main className="container mx-auto px-4 py-8">
                    <ProfileLayout>
                        <DeliverySettingsList />
                    </ProfileLayout>
                </main>
                <Footer />
            </div>
        </AuthGuard>
    )
} 
