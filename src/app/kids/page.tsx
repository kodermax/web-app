import { FeaturedBrands } from "@/features/brands" 
import StorySection from "@/components/story-section"
import BlogSection from "@/components/blog-section"
import Footer from "@/components/footer"
import ProductGridKids from "@/features/products/components/product-grid-kids"

export default function KidsPage() {
  return (
    <div className="min-h-screen">
      <main>
        <ProductGridKids />
        <FeaturedBrands />
        <StorySection />
        <BlogSection />
      </main>
      <Footer />
    </div>
  )
}
