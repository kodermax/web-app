import { FeaturedBrands } from "@/features/brands"
import StorySection from "@/components/story-section"
import BlogSection from "@/components/blog-section"
import Footer from "@/components/footer"
import ProductGridKids from "@/features/products/components/product-grid-kids"
import HeroSection from "@/components/hero-section"

export default function KidsPage() {
  return (
    <div className="min-h-screen">
      <main>
        <HeroSection categorySlug="detyam" />
        <ProductGridKids />
        <FeaturedBrands />
        <StorySection />
        <BlogSection />
      </main>
      <Footer />
    </div>
  )
}
