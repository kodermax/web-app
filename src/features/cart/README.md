# Интеграция API корзины

Этот модуль предоставляет полную интеграцию с API корзины через tRPC.

## Компоненты

### CartPage
Основной компонент страницы корзины с полным функционалом:
- Отображение товаров в корзине
- Изменение количества товаров
- Удаление товаров
- Расчет стоимости
- Переход к оформлению заказа

```tsx
import { CartPage } from "@/features/cart/components";

export default function Cart() {
  return (
    <div className="container mx-auto px-4 py-8">
      <CartPage />
    </div>
  );
}
```

### AddToCartButton
Компонент для добавления товара в корзину:
- Выбор количества
- Поддержка вариантов товаров
- Атрибуты товара
- Состояния загрузки

```tsx
import { AddToCartButton } from "@/features/cart/components";

<AddToCartButton
  productId="product-123"
  variantId="variant-456" // опционально
  attributes={{ size: "M", color: "red" }} // опционально
  size="lg"
  variant="default"
/>
```

### CartBadge
Компонент для отображения количества товаров в корзине:
- Бейдж с количеством
- Автоматическое обновление

```tsx
import { CartBadge } from "@/features/cart/components";

<CartBadge showCount={true} />
```

## Хуки

### useCart
Основной хук для работы с корзиной:

```tsx
import { useCart } from "@/features/cart/hooks/use-cart";

const {
  cart,           // данные корзины
  isLoading,      // состояние загрузки
  error,          // ошибка
  subtotal,       // стоимость товаров
  shipping,       // стоимость доставки
  total,          // общая стоимость
  itemCount,      // количество товаров
  addToCart,      // добавить в корзину
  updateQuantity, // изменить количество
  removeFromCart, // удалить из корзины
  clearCart,      // очистить корзину
  isAddingItem,   // добавление в процессе
  isUpdatingItem, // обновление в процессе
  isRemovingItem, // удаление в процессе
  isClearingCart, // очистка в процессе
} = useCart(cartId, sessionId);
```

### useFavorites
Хук для работы с избранным:

```tsx
import { useFavorites } from "@/features/favorites/hooks/use-favorites";

const {
  favorites,              // список избранных
  isLoading,             // состояние загрузки
  isFavorite,            // проверка избранного
  toggleFavorite,        // переключение избранного
  isAddingToFavorites,   // добавление в процессе
  isRemovingFromFavorites, // удаление в процессе
} = useFavorites();
```

## API Endpoints

### Корзина
- `GET /api/trpc/cart.getCart` - получение корзины
- `POST /api/trpc/cart.addItem` - добавление товара
- `POST /api/trpc/cart.updateItem` - обновление количества
- `POST /api/trpc/cart.removeItem` - удаление товара
- `POST /api/trpc/cart.clearCart` - очистка корзины

### Избранное
- `GET /api/trpc/account.getFavorites` - получение избранного
- `POST /api/trpc/account.addToFavorites` - добавление в избранное
- `POST /api/trpc/account.removeFromFavorites` - удаление из избранного

## Особенности

1. **Автоматическое кэширование** - данные корзины кэшируются и автоматически обновляются
2. **Оптимистичные обновления** - UI обновляется мгновенно, затем синхронизируется с сервером
3. **Обработка ошибок** - все ошибки обрабатываются и показываются пользователю
4. **Состояния загрузки** - показываются индикаторы загрузки для всех операций
5. **Типизация** - полная типизация TypeScript для всех компонентов и хуков

## Примеры использования

### Добавление товара в корзину
```tsx
const { addToCart } = useCart();

const handleAddToCart = () => {
  addToCart("product-123", 2, "variant-456", { size: "M" });
};
```

### Изменение количества
```tsx
const { updateQuantity } = useCart();

const handleQuantityChange = (cartItemId: string, newQuantity: number) => {
  updateQuantity(cartItemId, newQuantity);
};
```

### Удаление товара
```tsx
const { removeFromCart } = useCart();

const handleRemove = (cartItemId: string) => {
  removeFromCart(cartItemId);
};
```

### Переключение избранного
```tsx
const { toggleFavorite, isFavorite } = useFavorites();

const handleToggleFavorite = (productId: string) => {
  toggleFavorite(productId);
};
``` 