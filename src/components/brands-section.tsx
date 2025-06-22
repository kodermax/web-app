import Image from "next/image"
import Link from "next/link"

const brands = [
  { name: "CHANEL", imageUrl: "/placeholder.svg?width=130&height=50", slug: "chanel" },
  { name: "HERMÈS", imageUrl: "/placeholder.svg?width=130&height=50", slug: "hermes" },
  { name: "GUCCI", imageUrl: "/placeholder.svg?width=130&height=50", slug: "gucci" },
  { name: "LOUIS VUITTON", imageUrl: "/placeholder.svg?width=130&height=50", slug: "louis-vuitton" },
  { name: "PRADA", imageUrl: "/placeholder.svg?width=130&height=50", slug: "prada" },
  { name: "DIOR", imageUrl: "/placeholder.svg?width=130&height=50", slug: "dior" },
  { name: "VERSACE", imageUrl: "/placeholder.svg?width=130&height=50", slug: "versace" },
  { name: "BURBERRY", imageUrl: "/placeholder.svg?width=130&height=50", slug: "burberry" },
  { name: "SAINT LAURENT", imageUrl: "/placeholder.svg?width=130&height=50", slug: "saint-laurent" },
  { name: "BOTTEGA VENETA", imageUrl: "/placeholder.svg?width=130&height=50", slug: "bottega-veneta" },
  { name: "BALENCIAGA", imageUrl: "/placeholder.svg?width=130&height=50", slug: "balenciaga" },
  { name: "VALENTINO", imageUrl: "/placeholder.svg?width=130&height=50", slug: "valentino" },
]

export default function BrandsSection() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-playfair text-3xl md:text-4xl font-bold mb-4">Наши бренды</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Мы гордимся сотрудничеством с ведущими мировыми домами моды, предлагая вам только лучшее.
          </p>
        </div>

        {/* Desktop Grid */}
        <div className="hidden md:grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-x-8 gap-y-12 items-center justify-items-center">
          {brands.map((brand) => (
            <Link
              key={brand.name}
              href={`/brands/${brand.slug}`}
              className="group block w-full"
              aria-label={`Перейти к бренду ${brand.name}`}
            >
              <div className="relative w-full h-20 flex items-center justify-center p-4 rounded-lg transition-all duration-300 ease-in-out hover:shadow-lg hover:bg-gray-50">
                <Image
                  src={brand.imageUrl || "/placeholder.svg"}
                  alt={`${brand.name} logo`}
                  width={130}
                  height={50}
                  className="object-contain max-h-10 w-auto group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            </Link>
          ))}
        </div>

        {/* Mobile Grid - Horizontal Scroll */}
        <div className="md:hidden">
          <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide -mx-4 px-4">
            {brands.slice(0, 9).map((brand) => (
              <Link
                key={`mobile-${brand.name}`}
                href={`/brands/${brand.slug}`}
                className="group block flex-shrink-0 w-36"
                aria-label={`Перейти к бренду ${brand.name}`}
              >
                <div className="relative h-20 flex items-center justify-center p-3 rounded-lg transition-all duration-300 ease-in-out group-hover:shadow-md">
                  <Image
                    src={brand.imageUrl || "/placeholder.svg"}
                    alt={`${brand.name} logo`}
                    width={100}
                    height={40}
                    className="object-contain max-h-8 w-auto group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
