"use client"

import { useState } from "react"
import Header from "@/src/components/header"
import Footer from "@/src/components/footer"
import MobileSearchOverlay from "@/src/components/mobile-search-overlay"

export default function SearchPage() {
  const [isSearchOpen, setIsSearchOpen] = useState(true)

  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="hidden md:block">
          <h1 className="text-2xl font-bold mb-6">Поиск товаров</h1>
          {/* Desktop search content */}
        </div>
      </main>
      <Footer />

      {/* Mobile Search Overlay */}
      <MobileSearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </div>
  )
}
