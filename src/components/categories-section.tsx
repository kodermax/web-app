import Image from "next/image"
import Link from "next/link"

const categories = [
  {
    name: "Женская одежда",
    image: "/placeholder.svg?height=300&width=400",
    href: "/women/clothing",
  },
  {
    name: "Мужская одежда",
    image: "/placeholder.svg?height=300&width=400",
    href: "/men/clothing",
  },
  {
    name: "Обувь",
    image: "/placeholder.svg?height=300&width=400",
    href: "/shoes",
  },
  {
    name: "Аксессуары",
    image: "/placeholder.svg?height=300&width=400",
    href: "/accessories",
  },
  {
    name: "Красота",
    image: "/placeholder.svg?height=300&width=400",
    href: "/beauty",
  },
  {
    name: "Часы",
    image: "/placeholder.svg?height=300&width=400",
    href: "/watches",
  },
]

export default function CategoriesSection() {
  return (
    <section className="py-[10] bg-white border-black border-t-0">
      <div className="container mx-auto px-2.5 my-0 bg-white">
        <div className="text-center mb-12">
          <h2 className="font-playfair text-3xl md:text-4xl font-bold mb-3.5 mt-5">Категории</h2>
          <p className="text-muted-foreground">Исследуйте наши коллекции по категориям</p>
        </div>

        <div className="grid grid-cols-3 md:grid-cols-6 gap-4 py-0">
          {categories.map((category) => (
            <Link
              key={category.name}
              href={category.href}
              className="group relative overflow-hidden rounded-lg aspect-[3/2]"
            >
              <Image
                src={category.image || "/placeholder.svg"}
                alt={category.name}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors" />
              <div className="absolute inset-0 flex items-center justify-center p-4">
                <h3 className="text-white text-sm md:text-base text-center font-medium">{category.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
