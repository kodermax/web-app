import BlogPage from "@/src/components/blog-page"
import Breadcrumbs from "@/src/components/breadcrumbs"
import Header from "@/src/components/header"
import Footer from "@/src/components/footer"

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
