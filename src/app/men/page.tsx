import { FeaturedBrands } from "@/features/brands" // Исправлен импорт: именованный экспорт
import StorySection from "@/components/story-section"
import BlogSection from "@/components/blog-section"
import Footer from "@/components/footer"
import ProductGridMen from "@/features/products/components/product-grid-men"
import HeroSection from "@/components/hero-section"

export default function MenPage() {
  return (
    <div className="min-h-screen">
      <main>
        <HeroSection categorySlug="muzhchinam" />
        <ProductGridMen />
        <FeaturedBrands />
        <StorySection />
        <BlogSection />
      </main>
      <Footer />
    </div>
  )
}