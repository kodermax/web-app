"use client";

import { useState } from "react";
import Image from "next/image";
import { Heart, Star, ShoppingCart, ZoomIn, X } from "lucide-react";
import { Button } from "@qco/ui/components/button";
import { Badge } from "@qco/ui/components/badge";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@qco/ui/components/dialog";

interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  colors: { name: string; value: string }[];
  sizes: string[];
  images: string[];
  description: string;
  features: string[];
}

export default function ProductCard({ product }: { product: Product }) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleModalOpen = (open: boolean) => {
    setIsModalOpen(open);
    if (!open) {
      setSelectedImage(0);
    }
  };

  return (
    <>
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden max-w-4xl w-full">
        <div className="grid md:grid-cols-2 gap-0">
          {/* Image Gallery Section */}
          <div className="relative">
            {/* Main Image Display */}
            <div className="relative aspect-square bg-gray-100 overflow-hidden group">
              <Image
                src={product.images[selectedImage] || "/placeholder.svg"}
                alt={product.name}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                priority
              />

              {/* Zoom Button */}
              <Dialog open={isModalOpen} onOpenChange={handleModalOpen}>
                <DialogTrigger asChild>
                  <Button
                    size="icon"
                    variant="secondary"
                    className="absolute top-4 right-4 bg-white/80 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-white h-10 w-10"
                  >
                    <ZoomIn className="w-5 h-5" />
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-none max-h-none w-screen h-screen p-0 bg-white border-0 shadow-none z-[150] overflow-hidden fixed inset-0 !m-0 !rounded-none">
                  <div className="relative w-full h-full flex bg-white">
                    {/* Close Button */}
                    <Button
                      size="icon"
                      variant="secondary"
                      className="absolute top-4 right-4 z-30 bg-white/80 hover:bg-white text-gray-800 border border-gray-200 h-10 w-10"
                      onClick={() => setIsModalOpen(false)}
                    >
                      <X className="h-5 w-5" />
                    </Button>

                    {/* Thumbnail Column */}
                    {product.images.length > 1 && (
                      <div className="w-20 h-full bg-gray-50 border-r border-gray-200 flex flex-col gap-2 p-2 overflow-y-auto">
                        {product.images.map((image, index) => (
                          <button
                            key={index}
                            onClick={() => setSelectedImage(index)}
                            className={`relative w-full aspect-square rounded-md overflow-hidden border-2 transition-all flex-shrink-0 ${selectedImage === index
                                ? "border-black"
                                : "border-transparent hover:border-gray-300"
                              }`}
                          >
                            <Image
                              src={image || "/placeholder.svg"}
                              alt={`${product.name} - thumbnail ${index + 1}`}
                              fill
                              className="object-cover"
                            />
                          </button>
                        ))}
                      </div>
                    )}

                    {/* Main Large Image */}
                    <div className="flex-1 flex items-center justify-center bg-white p-4">
                      <div className="relative w-full h-full flex items-center justify-center">
                        <Image
                          src={product.images[selectedImage] || "/placeholder.svg"}
                          alt={product.name}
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

              {/* Discount Badge */}
              {discount > 0 && (
                <Badge className="absolute top-4 left-4 bg-red-500 hover:bg-red-600">
                  -{discount}%
                </Badge>
              )}

              {/* Wishlist Button */}
              <button
                onClick={() => setIsWishlisted(!isWishlisted)}
                className="absolute bottom-4 right-4 bg-white/80 backdrop-blur-sm rounded-full p-2 opacity-0 group-hover:opacity-100 transition-all duration-200 hover:bg-white"
              >
                <Heart
                  className={`w-5 h-5 transition-colors ${isWishlisted ? "fill-red-500 text-red-500" : "text-gray-600"
                    }`}
                />
              </button>
            </div>

            {/* Thumbnail Gallery */}
            <div className="p-4 bg-gray-50">
              <div className="flex gap-2 overflow-x-auto scrollbar-hide">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`relative flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${selectedImage === index ? "border-black shadow-md" : "border-gray-200 hover:border-gray-300"
                      }`}
                  >
                    <Image
                      src={image || "/placeholder.svg"}
                      alt={`${product.name} view ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Product Details Section */}
          <div className="p-6 flex flex-col">
            {/* Product Title & Rating */}
            <div className="mb-4">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">{product.name}</h1>
              <div className="flex items-center gap-2 mb-2">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                        }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-gray-600">
                  {product.rating} ({product.reviewCount} reviews)
                </span>
              </div>
            </div>

            {/* Price */}
            <div className="mb-6">
              <div className="flex items-center gap-2">
                <span className="text-3xl font-bold text-gray-900">${product.price}</span>
                {product.originalPrice && (
                  <span className="text-lg text-gray-500 line-through">${product.originalPrice}</span>
                )}
              </div>
            </div>

            {/* Color Selection */}
            <div className="mb-6">
              <h3 className="text-sm font-medium text-gray-900 mb-3">
                Color: {product.colors[selectedColor].name}
              </h3>
              <div className="flex gap-2">
                {product.colors.map((color, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedColor(index)}
                    className={`w-8 h-8 rounded-full border-2 transition-all ${selectedColor === index ? "border-gray-900 scale-110" : "border-gray-300 hover:border-gray-400"
                      }`}
                    style={{ backgroundColor: color.value }}
                    title={color.name}
                  />
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div className="mb-6">
              <h3 className="text-sm font-medium text-gray-900 mb-3">Size</h3>
              <div className="grid grid-cols-3 gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-2 px-3 text-sm font-medium rounded-lg border transition-all ${selectedSize === size
                        ? "border-gray-900 bg-gray-900 text-white"
                        : "border-gray-300 text-gray-700 hover:border-gray-400"
                      }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mb-6">
              <h3 className="text-sm font-medium text-gray-900 mb-3">Quantity</h3>
              <div className="flex items-center border border-gray-300 rounded-lg w-fit">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2 text-gray-600 hover:text-gray-900"
                >
                  -
                </button>
                <span className="px-4 py-2 border-x border-gray-300 min-w-[3rem] text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-2 text-gray-600 hover:text-gray-900"
                >
                  +
                </button>
              </div>
            </div>

            {/* Add to Cart Button */}
            <Button size="lg" className="w-full mb-4 bg-gray-900 hover:bg-gray-800" disabled={!selectedSize}>
              <ShoppingCart className="w-5 h-5 mr-2" />
              Add to Cart - ${(product.price * quantity).toFixed(2)}
            </Button>

            {/* Product Description */}
            <div className="mb-4">
              <p className="text-gray-600 text-sm leading-relaxed">{product.description}</p>
            </div>

            {/* Features */}
            <div>
              <h3 className="text-sm font-medium text-gray-900 mb-2">Features</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex items-center">
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full mr-2" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
