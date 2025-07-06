# Checkout Components

Компоненты для страницы оформления заказа с поддержкой красивых скелетонов загрузки.

## Основные компоненты

### CheckoutPage
Главный компонент страницы оформления заказа. Автоматически отображает скелетон во время загрузки корзины.

```tsx
import { CheckoutPage } from "@/features/checkout/components"

// Использование
<CheckoutPage />
```

### CheckoutSkeleton
Полноценный скелетон для всей страницы оформления заказа. Включает:
- Анимированные элементы с плавными переходами
- Градиентные фоны для визуальной привлекательности
- Поэтапную анимацию появления элементов
- Имитацию всех секций формы

```tsx
import { CheckoutSkeleton } from "@/features/checkout/components"

// Использование
<CheckoutSkeleton />
```

### CheckoutSectionSkeleton
Скелетон для отдельных секций формы. Поддерживает различные типы:

```tsx
import { CheckoutSectionSkeleton } from "@/features/checkout/components"

// Типы секций
type SectionType = "contact" | "address" | "shipping" | "payment" | "legal" | "summary"

// Использование
<CheckoutSectionSkeleton type="contact" />
<CheckoutSectionSkeleton type="summary" className="lg:col-span-1" />
```

## Особенности

### Анимации
- `animate-pulse` - пульсирующая анимация для всех элементов скелетона
- `animate-in` - плавное появление с задержками
- `slide-in-from-left/right` - боковые анимации для колонок
- `fade-in` - плавное исчезновение

### Градиенты
- Градиентные фоны для карточек и секций
- Цветовые акценты для уведомлений о безопасности
- Тени для создания глубины

### Адаптивность
- Полная поддержка мобильных устройств
- Адаптивная сетка для разных размеров экрана
- Оптимизированные отступы и размеры

## Использование в других частях приложения

Скелетоны можно использовать в любых других частях приложения для создания единообразного UX:

```tsx
// Для загрузки списка товаров
<CheckoutSectionSkeleton type="summary" />

// Для загрузки форм
<CheckoutSectionSkeleton type="contact" />
<CheckoutSectionSkeleton type="address" />
``` 