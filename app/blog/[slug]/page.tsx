import { notFound } from "next/navigation"
import { blogPosts } from "@/src/data/blog-posts"
import Breadcrumbs from "@/src/components/breadcrumbs"
import BlogPostDetailPage from "@/src/components/blog-post-detail-page"
import Header from "@/src/components/header" // Добавлено
import Footer from "@/src/components/footer" // Добавлено

interface PageProps {
  params: {
    slug: string
  }
}

// Эта функция помогает Next.js заранее сгенерировать статические страницы для каждого поста
export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }))
}

export default function Page({ params }: PageProps) {
  const post = blogPosts.find((p) => p.slug === params.slug)

  if (!post) {
    notFound()
  }

  return (
    <>
      <Header /> {/* Добавлено */}
      <Breadcrumbs
        items={[
          { label: "Главная", href: "/" },
          { label: "Блог", href: "/blog" },
          { label: post.title, href: `/blog/${post.slug}` },
        ]}
      />
      <main>
        {" "}
        {/* Добавлено */}
        <BlogPostDetailPage post={post} />
      </main>{" "}
      {/* Добавлено */}
      <Footer /> {/* Добавлено */}
    </>
  )
}
