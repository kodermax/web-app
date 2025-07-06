
import HeroSection from "@/components/hero-section"
import CategoriesSection from "@/components/categories-section"
import ProductGrid from "@/features/products/components/product-grid"
import Footer from "@/components/footer"
import BlogSection from "@/components/blog-section"
import { FeaturedBrands } from "@/features/brands"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <main>
        <HeroSection categorySlug="zhenschinam" />
        <CategoriesSection />
        <FeaturedBrands />
        <ProductGrid />
        <BlogSection />
      </main>
      <Footer />
    </div>
  )
}
