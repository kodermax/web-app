import Header from "@/src/components/header"
import Footer from "@/src/components/footer"
import HelpPage from "@/src/components/help-page"
import Breadcrumbs from "@/src/components/breadcrumbs"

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
