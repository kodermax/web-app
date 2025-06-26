import BlogList from "@/features/blog/components/blog-list"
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
        <BlogList />
      </main>
      <Footer />
    </>
  )
}
