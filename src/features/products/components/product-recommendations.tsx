import ProductCard from "./product-card"
import { products } from "@/src/data/products"

interface ProductRecommendationsProps {
  currentProductId: string
}

export default function ProductRecommendations({ currentProductId }: ProductRecommendationsProps) {
  const recommendedProducts = products.filter((product) => product.id !== currentProductId).slice(0, 4)

  return (
    <section className="mt-16">
      <div className="text-center mb-8">
        <h2 className="font-playfair text-2xl md:text-3xl font-bold mb-2">Вам также может понравиться</h2>
        <p className="text-muted-foreground">Похожие товары из нашей коллекции</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {recommendedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}
