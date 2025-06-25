import Header from "@/components/header"
import Footer from "@/components/footer"
import HelpPage from "@/components/help-page"
import Breadcrumbs from "@/components/breadcrumbs"

export default function Help() {
  const breadcrumbItems = [
    { label: "Главная", href: "/" },
    { label: "Помощь", href: "/help" },
  ]

  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <Breadcrumbs items={breadcrumbItems} />
        <HelpPage />
      </main>
      <Footer />
    </div>
  )
}
