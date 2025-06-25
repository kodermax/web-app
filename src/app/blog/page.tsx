import BlogPage from "@/components/blog-page"
import Breadcrumbs from "@/components/breadcrumbs"
import Header from "@/components/header"
import Footer from "@/components/footer"

export default function BlogListingPage() {
  return (
    <>
      <Header />
      <Breadcrumbs
        items={[
          { label: "Главная", href: "/" },
          { label: "Блог", href: "/blog" },
        ]}
      />
      <main>
        <BlogPage />
      </main>
      <Footer />
    </>
  )
}
