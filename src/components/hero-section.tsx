"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"

const slides = [
  {
    id: 1,
    image: "/placeholder.svg?height=800&width=1200&text=Новая+коллекция+CHANEL",
    title: "Новая коллекция CHANEL",
    subtitle: "ВЕСНА-ЛЕТО 2024",
    description: "Откройте для себя изысканные творения от легендарного французского дома моды",
    primaryButton: "Смотреть коллекцию",
    secondaryButton: "Узнать больше",
    primaryLink: "/women/new",
    secondaryLink: "/brands/chanel",
  },
  {
    id: 2,
    image: "/placeholder.svg?height=800&width=1200&text=Эксклюзивные+сумки+HERMÈS",
    title: "Эксклюзивные сумки HERMÈS",
    subtitle: "РУЧНАЯ РАБОТА",
    description: "Легендарные модели Birkin и Kelly от мастеров французского дома",
    primaryButton: "Посмотреть сумки",
    secondaryButton: "Записаться на консультацию",
    primaryLink: "/women/bags",
    secondaryLink: "/contact",
  },
  {
    id: 3,
    image: "/placeholder.svg?height=800&width=1200&text=Мужская+коллекция+GUCCI",
    title: "Мужская коллекция GUCCI",
    subtitle: "ИТАЛЬЯНСКИЙ СТИЛЬ",
    description: "Современная элегантность и традиционное мастерство в каждой детали",
    primaryButton: "Мужская коллекция",
    secondaryButton: "Все бренды",
    primaryLink: "/men",
    secondaryLink: "/brands",
  },
]

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  // Автоматическое переключение слайдов
  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlaying])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
    setIsAutoPlaying(false)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
    setIsAutoPlaying(false)
  }

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
    setIsAutoPlaying(false)
  }

  return (
    <section className="py-8">
      <div className="container mx-auto px-4">
        <div className="relative h-[50vh] md:h-[70vh] min-h-[400px] md:min-h-[500px] overflow-hidden rounded-lg">
          {/* Слайды */}
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-transform duration-700 ease-in-out ${
                index === currentSlide
                  ? "translate-x-0"
                  : index < currentSlide
                    ? "-translate-x-full"
                    : "translate-x-full"
              }`}
            >
              <div className="relative h-full flex items-center justify-center">
                <div className="absolute inset-0 z-0">
                  <Image
                    src={slide.image || "/placeholder.svg"}
                    alt={slide.title}
                    fill
                    className="object-cover"
                    priority={index === 0}
                  />
                  <div className="absolute inset-0 bg-black/30" />
                </div>
              </div>
            </div>
          ))}

          {/* Стрелки навигации */}
          <Button
            variant="secondary"
            size="icon"
            className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white/20 backdrop-blur-sm border-white/30 text-white hover:bg-white/30"
            onClick={prevSlide}
          >
            <ChevronLeft className="h-6 w-6" />
          </Button>

          <Button
            variant="secondary"
            size="icon"
            className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white/20 backdrop-blur-sm border-white/30 text-white hover:bg-white/30"
            onClick={nextSlide}
          >
            <ChevronRight className="h-6 w-6" />
          </Button>

          {/* Индикаторы слайдов */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex space-x-2">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide ? "bg-white scale-110" : "bg-white/50 hover:bg-white/70"
                }`}
              />
            ))}
          </div>

          {/* Прогресс бар */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
            <div
              className="h-full bg-white transition-all duration-300 ease-linear"
              style={{
                width: `${((currentSlide + 1) / slides.length) * 100}%`,
              }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
