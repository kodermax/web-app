import Header from "@/components/header"
import Footer from "@/components/footer"
import { ProfileLayout } from "@/features/user-auth/components/profile-layout"
import { AddressesManagement } from "@/features/user-auth/components/addresses-management"
import { AuthGuard } from "@/features/user-auth/components/auth-guard"

export default function AddressesPage() {
    return (
        <AuthGuard>
            <div className="min-h-screen">
                <Header />
                <main className="container mx-auto px-4 py-8">
                    <ProfileLayout>
                        <AddressesManagement />
                    </ProfileLayout>
                </main>
                <Footer />
            </div>
        </AuthGuard>
    )
} 