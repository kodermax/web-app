import { blogPosts } from "@/src/data/blog-posts"
import BlogPostCard from "./blog-post-card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function BlogSection() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 pr-[0]">
        <div className="text-center mb-12">
          <h2 className="font-playfair text-3xl md:text-4xl font-bold mb-4">Наш Блог</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Последние новости из мира моды, советы стилистов и эксклюзивные обзоры коллекций.
          </p>
        </div>
        {/* Mobile version - horizontal scroll */}
        <div className="md:hidden">
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
            {blogPosts.slice(0, 2).map((post) => (
              <div key={`mobile-${post.id}`} className="w-[80vw] max-w-sm flex-shrink-0">
                <BlogPostCard post={post} />
              </div>
            ))}
          </div>
        </div>

        {/* Desktop version - grid */}
        <div className="hidden md:grid md:grid-cols-2 gap-8">
          {blogPosts.slice(0, 2).map((post) => (
            <BlogPostCard key={`desktop-${post.id}`} post={post} />
          ))}
        </div>
        {blogPosts.length > 2 && (
          <div className="text-center mt-12">
            <Button variant="secondary" size="lg" asChild>
              <Link href="/blog">Все статьи</Link>
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}
