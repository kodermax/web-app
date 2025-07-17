"use client";

import { Button } from "@qco/ui/components/button";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@qco/ui/components/dialog";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

interface ProductImageGalleryProps {
  images: string[];
  productName: string;
}

export default function ProductImageGallery({
  images,
  productName,
}: ProductImageGalleryProps) {
  const [currentImage, setCurrentImage] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleModalOpen = (open: boolean) => {
    setIsModalOpen(open);
    if (!open) {
      // Сброс к исходному изображению при закрытии модального окна
      setCurrentImage(0);
    }
  };

  return (
    <div className="space-y-3 sm:space-y-4">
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
              className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8 sm:h-10 sm:w-10"
              onClick={prevImage}
            >
              <ChevronLeft className="h-3 w-3 sm:h-4 sm:w-4" />
            </Button>
            <Button
              size="icon"
              variant="secondary"
              className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8 sm:h-10 sm:w-10"
              onClick={nextImage}
            >
              <ChevronRight className="h-3 w-3 sm:h-4 sm:w-4" />
            </Button>
          </>
        )}

        {/* Кнопка увеличения */}
        <Dialog open={isModalOpen} onOpenChange={handleModalOpen}>
          <DialogTrigger asChild>
            <Button
              size="icon"
              variant="secondary"
              className="absolute top-2 sm:top-4 right-2 sm:right-4 opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8 sm:h-10 sm:w-10"
            >
              <Expand className="h-3 w-3 sm:h-4 sm:w-4" />
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-none max-h-none w-screen h-screen p-0 bg-black/95 border-0 shadow-none z-[150]">
            <div className="relative w-full h-full flex items-center justify-center">
              {/* Кнопка закрытия */}
              <Button
                size="icon"
                variant="secondary"
                className="absolute top-4 sm:top-6 right-4 sm:right-6 z-20 bg-black/50 hover:bg-black/70 text-white border-0 h-10 w-10 sm:h-12 sm:w-12"
                onClick={() => setIsModalOpen(false)}
              >
                <X className="h-5 w-5 sm:h-6 sm:w-6" />
              </Button>

              {/* Навигационные кнопки */}
              {images.length > 1 && (
                <>
                  <Button
                    size="icon"
                    variant="secondary"
                    className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-20 bg-black/50 hover:bg-black/70 text-white border-0 h-10 w-10 sm:h-12 sm:w-12"
                    onClick={prevImage}
                  >
                    <ChevronLeft className="h-6 w-6 sm:h-10 sm:w-10" />
                  </Button>
                  <Button
                    size="icon"
                    variant="secondary"
                    className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-20 bg-black/50 hover:bg-black/70 text-white border-0 h-10 w-10 sm:h-12 sm:w-12"
                    onClick={nextImage}
                  >
                    <ChevronRight className="h-6 w-6 sm:h-10 sm:w-10" />
                  </Button>
                </>
              )}

              {/* Увеличенное изображение */}
              <div className="relative w-11/12 sm:w-3/4 h-3/4 flex items-center justify-center p-4 sm:p-8">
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
                <div className="absolute bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 flex gap-2 sm:gap-3 z-20">
                  {images.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImage(index)}
                      className={`w-3 h-3 sm:w-4 sm:h-4 rounded-full transition-colors ${
                        index === currentImage
                          ? "bg-white"
                          : "bg-white/50 hover:bg-white/75"
                      }`}
                    />
                  ))}
                </div>
              )}

              {/* Счетчик изображений */}
              {images.length > 1 && (
                <div className="absolute top-4 sm:top-6 left-4 sm:left-6 z-20 text-white text-base sm:text-lg bg-black/50 px-2 sm:px-3 py-1 sm:py-2 rounded">
                  {currentImage + 1} / {images.length}
                </div>
              )}
            </div>
          </DialogContent>
        </Dialog>

        {/* Индикатор */}
        {images.length > 1 && (
          <div className="absolute bottom-2 sm:bottom-4 left-1/2 -translate-x-1/2 flex gap-1 sm:gap-2">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImage(index)}
                className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full transition-colors ${
                  index === currentImage ? "bg-white" : "bg-white/50"
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Миниатюры */}
      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
          {images.map((image, index) => (
            <button
              key={index}
              onClick={() => setCurrentImage(index)}
              className={`relative aspect-square bg-gray-100 rounded-md overflow-hidden border-2 transition-colors ${
                index === currentImage
                  ? "border-black"
                  : "border-transparent hover:border-gray-300"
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
  );
}
