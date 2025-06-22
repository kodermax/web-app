import type { BlogPost } from "@/src/data/blog-posts"
import Image from "next/image"
import { CalendarDays, UserCircle } from "lucide-react"

interface BlogPostDetailPageProps {
  post: BlogPost
}

export default function BlogPostDetailPage({ post }: BlogPostDetailPageProps) {
  return (
    <article className="container mx-auto px-4 py-8 md:py-16 max-w-4xl">
      <div className="mb-8">
        <h1 className="font-playfair text-3xl md:text-5xl font-bold mb-4 text-center">{post.title}</h1>
        <div className="text-sm text-muted-foreground flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
          <span className="flex items-center">
            <CalendarDays className="w-4 h-4 mr-2" />
            {post.date}
          </span>
          <span className="flex items-center">
            <UserCircle className="w-4 h-4 mr-2" />
            {post.author}
          </span>
        </div>
      </div>

      <div className="aspect-[16/9] relative overflow-hidden rounded-xl mb-8 shadow-lg">
        <Image src={post.imageUrl || "/placeholder.svg"} alt={post.title} fill className="object-cover" priority />
      </div>

      <div className="prose prose-lg max-w-none" dangerouslySetInnerHTML={{ __html: post.content }} />
    </article>
  )
}
