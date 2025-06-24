import Header from "@/src/components/header"
import Footer from "@/src/components/footer"
import ProfileLayout from "@/src/features/user-auth/components/profile-layout"
import { ProfileOverview } from "@/src/features/user-auth/components/profile-overview"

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
