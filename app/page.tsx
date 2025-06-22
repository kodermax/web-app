import Header from "@/src/components/header"
import HeroSection from "@/src/components/hero-section"
import CategoriesSection from "@/src/components/categories-section"
import ProductGrid from "@/src/features/products/components/product-grid"
import StorySection from "@/src/components/story-section"
import Footer from "@/src/components/footer"
import BlogSection from "@/src/components/blog-section"
import BrandsSection from "@/src/components/brands-section"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <CategoriesSection />
        <BrandsSection />
        <ProductGrid />
        <StorySection />
        <BlogSection />
      </main>
      <Footer />
    </div>
  )
}
