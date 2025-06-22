import Image from "next/image"

const brands = [
  {
    name: "CHANEL",
    shape: "circle",
  },
  {
    name: "HERMÈS",
    shape: "square",
  },
  {
    name: "GUCCI",
    shape: "triangle",
  },
  {
    name: "LOUIS VUITTON",
    shape: "diamond",
  },
  {
    name: "PRADA",
    shape: "hexagon",
  },
  {
    name: "DIOR",
    shape: "circle",
  },
  {
    name: "VERSACE",
    shape: "square",
  },
  {
    name: "BURBERRY",
    shape: "triangle",
  },
  {
    name: "SAINT LAURENT",
    shape: "diamond",
  },
  {
    name: "BOTTEGA VENETA",
    shape: "hexagon",
  },
  {
    name: "BALENCIAGA",
    shape: "circle",
  },
  {
    name: "VALENTINO",
    shape: "square",
  },
]

const ShapeComponent = ({ shape, name }: { shape: string; name: string }) => {
  const baseClasses = "transition-all duration-300 group-hover:scale-110"

  switch (shape) {
    case "circle":
      return <div className={`w-12 h-12 bg-black rounded-full ${baseClasses}`} title={name} />
    case "square":
      return <div className={`w-12 h-12 bg-black ${baseClasses}`} title={name} />
    case "triangle":
      return (
        <div
          className={`w-0 h-0 border-l-6 border-r-6 border-b-12 border-l-transparent border-r-transparent border-b-black ${baseClasses}`}
          title={name}
        />
      )
    case "diamond":
      return <div className={`w-12 h-12 bg-black transform rotate-45 ${baseClasses}`} title={name} />
    case "hexagon":
      return (
        <div
          className={`w-12 h-12 bg-black ${baseClasses}`}
          style={{
            clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
          }}
          title={name}
        />
      )
    default:
      return <div className={`w-12 h-12 bg-black rounded-full ${baseClasses}`} title={name} />
  }
}

export default function BrandsSection() {
  return (
    <section className="py-16 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-playfair text-3xl md:text-4xl font-bold mb-4">Наши бренды</h2>
        </div>

        {/* Desktop Grid */}
        <div className="hidden md:grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-8 items-center justify-items-center">
          {brands.map((brand) => (
            <div
              key={brand.name}
              className="group relative w-full h-20 flex items-center justify-center p-4 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
            >
              <ShapeComponent shape={brand.shape} name={brand.name} />
            </div>
          ))}
        </div>

        {/* Mobile Grid */}
        <div className="md:hidden grid grid-cols-3 gap-4">
          {brands.slice(0, 9).map((brand) => (
            <div key={brand.name} className="group flex items-center justify-center p-4 rounded-lg bg-gray-50 h-16">
              <Image
                src="/logo.svg"
                alt="LUXE"
                width={60}
                height={20}
                className="h-6 w-auto opacity-70 group-hover:opacity-100 transition-opacity"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
