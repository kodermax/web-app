import Footer from "@/components/footer";
import { AuthGuard } from "@/features/user-auth/components/auth-guard";
import { FavoritesList } from "@/features/user-auth/components/favorites-list";
import { ProfileLayout } from "@/features/user-auth/components/profile-layout";

export default function FavoritesPage() {
  return (
    <AuthGuard>
      <div className="min-h-screen">
        <main className="container mx-auto px-4 py-8">
          <ProfileLayout>
            <FavoritesList />
          </ProfileLayout>
        </main>
        <Footer />
      </div>
    </AuthGuard>
  );
}
