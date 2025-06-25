import Header from "@/components/header"
import Footer from "@/components/footer"
import ProfileLayout from "@/features/user-auth/components/profile-layout"
import { ProfileOverview } from "@/features/user-auth/components/profile-overview"

export default function ProfilePage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <ProfileLayout>
          <ProfileOverview />
        </ProfileLayout>
      </main>
      <Footer />
    </div>
  )
}
