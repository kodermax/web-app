import Header from "@/src/components/header"
import Footer from "@/src/components/footer"
import AboutPage from "@/src/components/about-page"
import Breadcrumbs from "@/src/components/breadcrumbs"

export default function About() {
  const breadcrumbItems = [
    { label: "Главная", href: "/" },
    { label: "О компании", href: "/about" },
  ]

  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <Breadcrumbs items={breadcrumbItems} />
        <AboutPage />
      </main>
      <Footer />
    </div>
  )
}
