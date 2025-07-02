"use client"

import { useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog"

interface ProductImageGalleryProps {
  images: string[]
  productName: string
}

export default function ProductImageGallery({ images, productName }: ProductImageGalleryProps) {
  const [currentImage, setCurrentImage] = useState(0)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % images.length)
  }

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + images.length) % images.length)
  }

  const handleModalOpen = (open: boolean) => {
    setIsModalOpen(open)
    if (!open) {
      // Сброс к исходному изображению при закрытии модального окна
      setCurrentImage(0)
    }
  }

  return (
    <div className="space-y-4">
      {/* Основное изображение */}
      <div className="relative aspect-[4/5] bg-gray-100 rounded-lg overflow-hidden group">
        <Image
          src={images[currentImage] || "/placeholder.svg"}
          alt={`${productName} - изображение ${currentImage + 1}`}
          fill
          className="object-cover"
          priority
        />

        {/* Навигация */}
        {images.length > 1 && (
          <>
            <Button
              size="icon"
              variant="secondary"
              className="absolute left-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity"
              onClick={prevImage}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              variant="secondary"
              className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity"
              onClick={nextImage}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </>
        )}

        {/* Кнопка увеличения */}
        <Dialog open={isModalOpen} onOpenChange={handleModalOpen}>
          <DialogTrigger asChild>
            <Button
              size="icon"
              variant="secondary"
              className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <Expand className="h-4 w-4" />
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-6xl max-h-[90vh] p-0 bg-transparent border-0 shadow-none">
            <div className="relative w-full h-full flex items-center justify-center">
              {/* Кнопка закрытия */}
              <Button
                size="icon"
                variant="secondary"
                className="absolute top-4 right-4 z-10 bg-black/50 hover:bg-black/70 text-white border-0"
                onClick={() => setIsModalOpen(false)}
              >
                <X className="h-4 w-4" />
              </Button>

              {/* Навигационные кнопки */}
              {images.length > 1 && (
                <>
                  <Button
                    size="icon"
                    variant="secondary"
                    className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-black/50 hover:bg-black/70 text-white border-0"
                    onClick={prevImage}
                  >
                    <ChevronLeft className="h-6 w-6" />
                  </Button>
                  <Button
                    size="icon"
                    variant="secondary"
                    className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-black/50 hover:bg-black/70 text-white border-0"
                    onClick={nextImage}
                  >
                    <ChevronRight className="h-6 w-6" />
                  </Button>
                </>
              )}

              {/* Увеличенное изображение */}
              <div className="relative w-full h-full flex items-center justify-center p-8">
                <Image
                  src={images[currentImage] || "/placeholder.svg"}
                  alt={`${productName} - изображение ${currentImage + 1}`}
                  width={800}
                  height={1000}
                  className="max-w-full max-h-full object-contain"
                  priority
                />
              </div>

              {/* Индикаторы в модальном окне */}
              {images.length > 1 && (
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                  {images.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImage(index)}
                      className={`w-3 h-3 rounded-full transition-colors ${index === currentImage ? "bg-white" : "bg-white/50 hover:bg-white/75"
                        }`}
                    />
                  ))}
                </div>
              )}

              {/* Счетчик изображений */}
              {images.length > 1 && (
                <div className="absolute top-4 left-4 z-10 text-white text-sm bg-black/50 px-2 py-1 rounded">
                  {currentImage + 1} / {images.length}
                </div>
              )}
            </div>
          </DialogContent>
        </Dialog>

        {/* Индикатор */}
        {images.length > 1 && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImage(index)}
                className={`w-2 h-2 rounded-full transition-colors ${index === currentImage ? "bg-white" : "bg-white/50"
                  }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Миниатюры */}
      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-2">
          {images.map((image, index) => (
            <button
              key={index}
              onClick={() => setCurrentImage(index)}
              className={`relative aspect-square bg-gray-100 rounded-md overflow-hidden border-2 transition-colors ${index === currentImage ? "border-black" : "border-transparent hover:border-gray-300"
                }`}
            >
              <Image
                src={image || "/placeholder.svg"}
                alt={`${productName} - миниатюра ${index + 1}`}
                fill
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
