import Header from "@/components/header"
import HeroSection from "@/components/hero-section"
import CategoriesSection from "@/components/categories-section"
import ProductGrid from "@/features/products/components/product-grid"
import StorySection from "@/components/story-section"
import Footer from "@/components/footer"
import BlogSection from "@/components/blog-section"
import { FeaturedBrands } from "@/features/brands"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <CategoriesSection />
        <FeaturedBrands />
        <ProductGrid />
        <StorySection />
        <BlogSection />
      </main>
      <Footer />
    </div>
  )
}
