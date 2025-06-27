# Модуль избранного

Этот модуль предоставляет функциональность для работы с избранными товарами, используя tRPC API из `@qco/web-api`.

## Компоненты

### FavoritesPage
Основная страница избранного с поддержкой сеточного и спискового отображения.

```tsx
import { FavoritesPage } from "@/features/favorites"

export default function Page() {
  return <FavoritesPage />
}
```

### FavoriteButton
Кнопка для добавления/удаления товара из избранного.

```tsx
import { FavoriteButton } from "@/features/favorites"

export function ProductCard({ productId }: { productId: string }) {
  return (
    <FavoriteButton 
      productId={productId}
      variant="ghost"
      size="icon"
      showText={false}
    />
  )
}
```

### FavoritesCount
Компонент для отображения количества избранных товаров (например, в навигации).

```tsx
import { FavoritesCount } from "@/features/favorites"

export function Navigation() {
  return (
    <nav>
      <Link href="/favorites">
        <FavoritesCount showBadge={true} />
      </Link>
    </nav>
  )
}
```

## Хуки

### useFavorites
Основной хук для работы с избранным.

```tsx
import { useFavorites } from "@/features/favorites"

export function ProductCard({ productId }: { productId: string }) {
  const { 
    favorites, 
    isFavorite, 
    toggleFavorite, 
    isLoading,
    isAddingToFavorites,
    isRemovingFromFavorites 
  } = useFavorites()

  const isProductFavorite = isFavorite(productId)

  return (
    <button onClick={() => toggleFavorite(productId)}>
      {isProductFavorite ? "Удалить из избранного" : "Добавить в избранное"}
    </button>
  )
}
```

### useFavoritesCount
Хук для получения только количества избранных товаров.

```tsx
import { useFavoritesCount } from "@/features/favorites"

export function FavoritesBadge() {
  const { favoritesCount, isLoading } = useFavoritesCount()

  return (
    <span>
      {isLoading ? "..." : favoritesCount} избранных
    </span>
  )
}
```

### useFavoritesSafe
Безопасная версия хука для использования вне TRPCProvider.

```tsx
import { useFavoritesSafe } from "@/features/favorites"

export function SafeComponent() {
  const { isFavorite, toggleFavorite } = useFavoritesSafe()
  
  // Возвращает fallback значения если tRPC недоступен
  return <div>...</div>
}
```

## API Endpoints

Модуль использует следующие tRPC endpoints из `@qco/web-api`:

### GET /api/trpc/account.getFavorites
Получение списка избранных товаров пользователя.

**Ответ:**
```typescript
Array<{
  id: string
  productId: string
  name: string
  price: number
  image?: string
  addedAt: Date
  inStock: boolean
}>
```

### POST /api/trpc/account.addToFavorites
Добавление товара в избранное.

**Параметры:**
```typescript
{
  productId: string
}
```

**Ответ:**
```typescript
{
  success: boolean
  message: string
}
```

### POST /api/trpc/account.removeFromFavorites
Удаление товара из избранного.

**Параметры:**
```typescript
{
  productId: string
}
```

**Ответ:**
```typescript
{
  success: boolean
  message: string
}
```

## Особенности реализации

### Кэширование
- Используется React Query для кэширования данных
- `staleTime`: 5 минут
- `gcTime`: 10 минут
- `refetchOnWindowFocus`: false

### Инвалидация кэша
При добавлении/удалении из избранного автоматически инвалидируются:
- Кэш списка избранного
- Кэш статистики аккаунта

### Обработка ошибок
- Все ошибки отображаются через toast уведомления
- Поддерживается fallback для случаев, когда tRPC недоступен

### Состояния загрузки
- `isLoading` - загрузка списка избранного
- `isAddingToFavorites` - добавление в избранное
- `isRemovingFromFavorites` - удаление из избранного

## Требования

- Должен быть настроен `TRPCProvider` в корне приложения
- Пользователь должен быть авторизован для работы с API
- Необходим пакет `@qco/web-api` с настроенными роутерами избранного 