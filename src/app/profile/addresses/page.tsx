import Header from "@/components/header"
import Footer from "@/components/footer"
import ProfileLayout from "@/features/user-auth/components/profile-layout"
import { AddressesManagement } from "@/features/user-auth/components/addresses-management"

export default function AddressesPage() {
    return (
        <div className="min-h-screen">
            <Header />
            <main className="container mx-auto px-4 py-8">
                <ProfileLayout>
                    <AddressesManagement />
                </ProfileLayout>
            </main>
            <Footer />
        </div>
    )
} 