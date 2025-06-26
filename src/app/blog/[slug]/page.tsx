import Header from "@/components/header"
import Footer from "@/components/footer"
import BlogPostLoader from "@/features/blog/components/blog-post-loader"

interface PageProps {
  params: {
    slug: string
  }
}

export default function Page({ params }: PageProps) {
  return (
    <>
      <Header />
      <BlogPostLoader slug={params.slug} />
      <Footer />
    </>
  )
}
