import Image from "next/image"
import Link from "next/link"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@qco/ui/components/card"
import { Button } from "@qco/ui/components/button"
import { CalendarDays, UserCircle, Eye, Heart, MessageCircle } from "lucide-react"
import { format } from "date-fns"
import { ru } from "date-fns/locale"
import type { BlogPost } from "@/types/blog"

interface BlogPostCardProps {
  post: BlogPost
}

export default function BlogPostCard({ post }: BlogPostCardProps) {
  return (
    <Card className="overflow-hidden flex flex-col h-full group">
      <CardHeader className="p-0">
        <Link href={`/blog/${post.slug}`} aria-label={`Читать статью: ${post.title}`}>
          <div className="aspect-[16/10] relative overflow-hidden">
            <Image
              src={post.featuredImage?.url || "/placeholder.svg"}
              alt={`Изображение для статьи: ${post.title}`}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        </Link>
      </CardHeader>
      <CardContent className="p-4 sm:p-6 flex-grow">
        <Link href={`/blog/${post.slug}`} aria-label={`Читать статью: ${post.title}`}>
          <CardTitle className="text-lg md:text-xl font-playfair mb-2 group-hover:text-primary transition-colors">
            {post.title}
          </CardTitle>
        </Link>
        <div className="text-xs text-muted-foreground mb-3 flex flex-wrap gap-x-3 gap-y-1">
          <span className="flex items-center">
            <CalendarDays className="w-3.5 h-3.5 mr-1.5" />
            {format(new Date(post.publishedAt), "dd MMM yyyy", { locale: ru })}
          </span>
          {post.author && (
            <span className="flex items-center">
              <UserCircle className="w-3.5 h-3.5 mr-1.5" />
              {post.author.name}
            </span>
          )}
          <span className="flex items-center">
            <Eye className="w-3.5 h-3.5 mr-1.5" />
            {post.viewCount}
          </span>
          <span className="flex items-center">
            <Heart className="w-3.5 h-3.5 mr-1.5" />
            {post.likeCount}
          </span>
          <span className="flex items-center">
            <MessageCircle className="w-3.5 h-3.5 mr-1.5" />
            {post.commentCount}
          </span>
        </div>
        <p className="text-sm text-muted-foreground line-clamp-3">{post.excerpt}</p>
      </CardContent>
      <CardFooter className="p-4 sm:p-6 pt-0">
        <Button variant="outline" asChild className="w-full sm:w-auto">
          <Link href={`/blog/${post.slug}`}>Читать далее</Link>
        </Button>
      </CardFooter>
    </Card>
  )
}
