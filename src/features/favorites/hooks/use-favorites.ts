"use client"

import { useState, useEffect } from "react"

export function useFavorites() {
  const [favoriteIds, setFavoriteIds] = useState<string[]>([])

  // Загрузка избранного из localStorage при инициализации
  useEffect(() => {
    const saved = localStorage.getItem("favorites")
    if (saved) {
      setFavoriteIds(JSON.parse(saved))
    }
  }, [])

  // Сохранение в localStorage при изменении
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favoriteIds))
  }, [favoriteIds])

  const addToFavorites = (productId: string) => {
    setFavoriteIds((prev) => [...prev, productId])
  }

  const removeFromFavorites = (productId: string) => {
    setFavoriteIds((prev) => prev.filter((id) => id !== productId))
  }

  const toggleFavorite = (productId: string) => {
    if (favoriteIds.includes(productId)) {
      removeFromFavorites(productId)
    } else {
      addToFavorites(productId)
    }
  }

  const isFavorite = (productId: string) => {
    return favoriteIds.includes(productId)
  }

  const clearFavorites = () => {
    setFavoriteIds([])
  }

  return {
    favoriteIds,
    addToFavorites,
    removeFromFavorites,
    toggleFavorite,
    isFavorite,
    clearFavorites,
    favoritesCount: favoriteIds.length,
  }
}
