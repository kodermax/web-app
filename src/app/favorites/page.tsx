import Header from "@/components/header"
import Footer from "@/components/footer"
import FavoritesPage from "@/features/favorites/components/favorites-page"
import Breadcrumbs from "@/components/breadcrumbs"

export default function Favorites() {
  const breadcrumbItems = [
    { label: "Главная", href: "/" },
    { label: "Избранное", href: "/favorites" },
  ]

  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <Breadcrumbs items={breadcrumbItems} />
        <FavoritesPage />
      </main>
      <Footer />
    </div>
  )
}
