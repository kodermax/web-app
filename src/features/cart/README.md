# Интеграция API корзины

Этот модуль предоставляет полную интеграцию с API корзины через tRPC.

## Компоненты

### CartPage
Основной компонент страницы корзины. Отображает список товаров, их опции, цены и общую сумму заказа.

### CartItemOptions
Компонент для отображения опций товара в корзине.

**Особенности:**
- Отображает опции только для товаров с вариантами
- Показывает опции из базы данных (цвет, размер и т.д.)
- Показывает название варианта, если опций нет
- Поддерживает fallback на атрибуты, если опции не найдены
- Использует Badge компоненты для красивого отображения

**Пропсы:**
```typescript
interface CartItemOptionsProps {
  options?: { name: string; value: string }[];
  variant?: {
    id: string;
    name: string;
    sku: string;
    price: number | string;
    compareAtPrice: number | string | null;
    stock: number;
    isDefault: boolean;
  } | null;
  attributes?: Record<string, string> | null;
}
```

### CartItemVariantInfo
Компонент для отображения информации о варианте товара.

**Отображает:**
- Название варианта

### CartItemPrice
Компонент для отображения цены товара с учетом вариантов и скидок.

**Особенности:**
- Учитывает цену варианта, если он есть
- Показывает скидочную цену продукта
- Отображает зачеркнутую цену для сравнения
- Рассчитывает общую стоимость с учетом количества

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

## Тестирование

Компоненты протестированы с различными сценариями:

- Товары с вариантами и опциями
- Товары без вариантов
- Товары с вариантами, но без опций

## База данных

### Таблицы
- `product_variants` - варианты товаров
- `product_attributes` - атрибуты товаров
- `product_attribute_values` - значения атрибутов
- `product_variant_attribute_values` - связи вариантов с атрибутами

### Связи
Варианты могут быть связаны с атрибутами через таблицу `product_variant_attribute_values`, что позволяет автоматически формировать опции для товаров в корзине.

### Формирование опций

API корзины автоматически формирует опции товаров из следующих источников:

1. **Атрибуты товара в корзине** - если товар добавлен с атрибутами (цвет, размер)
2. **Связи вариантов с атрибутами** - если вариант связан с атрибутами в базе данных
3. **Название варианта** - если у варианта есть название, но нет других опций

### Структура данных

```typescript
interface ServerCartItemWithDetails {
  id: string;
  quantity: number;
  productId: string;
  variantId?: string | null;
  price: number | string;
  attributes: Record<string, string> | null;
  product: {
    // ... информация о продукте
  };
  variant?: {
    // ... информация о варианте
  };
  options: { name: string; value: string }[];
}
```

## Примеры использования

### Товар с вариантом и опциями
```typescript
const item = {
  variant: {
    id: "var1",
    name: "Красная футболка M",
    // ...
  },
  options: [
    { name: "Цвет", value: "Красный" },
    { name: "Размер", value: "M" }
  ]
};
```

### Товар без варианта
```typescript
const item = {
  variant: null,
  options: [] // Опции не отображаются для товаров без вариантов
};
```

### Товар с вариантом, но без опций
```typescript
const item = {
  variant: {
    id: "var2",
    name: "Черная куртка L",
    // ...
  },
  options: [] // Будет показано название варианта как опция
};
``` 