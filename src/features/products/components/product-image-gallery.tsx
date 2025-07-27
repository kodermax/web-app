"use client";

import { Button } from "@qco/ui/components/button";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@qco/ui/components/dialog";
import { Expand, X } from "lucide-react";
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

  const handleModalOpen = (open: boolean) => {
    setIsModalOpen(open);
    if (!open) {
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
          <DialogContent className="max-w-none max-h-none w-screen h-screen p-0 bg-white border-0 shadow-none z-[150] overflow-hidden fixed inset-0 !m-0 !rounded-none">
            <div className="relative w-full h-full flex bg-white">
              {/* Кнопка закрытия */}
              <Button
                size="icon"
                variant="secondary"
                className="absolute top-4 right-4 z-30 bg-white/80 hover:bg-white text-gray-800 border border-gray-200 h-10 w-10"
                onClick={() => setIsModalOpen(false)}
              >
                <X className="h-5 w-5" />
              </Button>

              {/* Вертикальная панель миниатюр слева */}
              {images.length > 1 && (
                <div className="w-20 h-full bg-gray-50 border-r border-gray-200 flex flex-col gap-2 p-2 overflow-y-auto">
                  {images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImage(index)}
                      className={`relative w-full aspect-square rounded-md overflow-hidden border-2 transition-all flex-shrink-0 ${index === currentImage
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

              {/* Основная область с изображением */}
              <div className="flex-1 flex items-center justify-center bg-white p-4">
                <div className="relative w-full h-full flex items-center justify-center">
                  <Image
                    src={images[currentImage] || "/placeholder.svg"}
                    alt={`${productName} - изображение ${currentImage + 1}`}
                    width={800}
                    height={1000}
                    className="max-w-full max-h-full object-contain"
                    priority
                  />
                </div>
              </div>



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
                className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full transition-colors ${index === currentImage ? "bg-white" : "bg-white/50"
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
              className={`relative aspect-square bg-gray-100 rounded-md overflow-hidden border-2 transition-colors ${index === currentImage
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
