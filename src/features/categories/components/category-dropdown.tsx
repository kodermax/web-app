import Link from "next/link"
import { usePathname } from "next/navigation"
import { useSubcategories, useCategoryIds } from "../hooks/use-categories"
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import { Skeleton } from "@/components/ui/skeleton"

// Статические категории
const STATIC_CATEGORIES = [
    { id: 'new', name: 'Новинки', slug: 'new', href: '/catalog/new', hasDropdown: true },
    { id: 'brands', name: 'Бренды', slug: 'brands', href: '/brands', hasDropdown: false },
    { id: 'clothing', name: 'Одежда', slug: 'zhenskaya-odezhda', href: '/catalog/zhenskaya-odezhda', hasDropdown: true },
    { id: 'shoes', name: 'Обувь', slug: 'zhenskaya-obuv', href: '/catalog/zhenskaya-obuv', hasDropdown: true },
    { id: 'bags', name: 'Сумки', slug: 'zhenskie-sumki', href: '/catalog/zhenskie-sumki', hasDropdown: true },
    { id: 'accessories', name: 'Аксессуары', slug: 'zhenskie-aksessuary', href: '/catalog/zhenskie-aksessuary', hasDropdown: true },
]

// Slug'ы категорий, для которых нужно загружать подкатегории
const CATEGORIES_WITH_SUBCATEGORIES = ['zhenskaya-odezhda', 'zhenskaya-obuv', 'zhenskie-sumki', 'zhenskie-aksessuary']

export function CategoryDropdown() {
    const pathname = usePathname()

    // Функция для определения динамической ссылки брендов
    const getBrandsHref = () => {
        if (pathname.includes('/men')) {
            return '/men/brands'
        }
        if (pathname.includes('/kids')) {
            return '/kids/brands'
        }
        return '/brands'
    }

    // Функция для определения динамической ссылки новинок
    const getNewHref = () => {
        if (pathname.includes('/men')) {
            return '/men/new'
        }
        if (pathname.includes('/kids')) {
            return '/kids/new'
        }
        return '/catalog/new'
    }
    // Получаем ID категорий по slug'ам
    const { data: categoryIds, isLoading: isLoadingIds } = useCategoryIds(CATEGORIES_WITH_SUBCATEGORIES)

    if (isLoadingIds) {
        return (
            <div className="hidden md:block border-b bg-white">
                <div className="container mx-auto px-4">
                    <div className="flex space-x-8">
                        {Array.from({ length: 6 }).map((_, i) => (
                            <Skeleton key={i} className="h-6 w-20" />
                        ))}
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="hidden md:block border-b bg-white">
            <div className="container mx-auto px-4">
                <NavigationMenu>
                    <NavigationMenuList className="space-x-8">
                        {STATIC_CATEGORIES.map((category) => (
                            <NavigationMenuItem key={category.id}>
                                {category.hasDropdown ? (
                                    <CategoryWithDropdown
                                        category={category}
                                        categoryId={categoryIds?.[category.slug]}
                                    />
                                ) : (
                                    <NavigationMenuLink asChild>
                                        <Link
                                            href={
                                                category.slug === 'brands' ? getBrandsHref() :
                                                    category.slug === 'new' ? getNewHref() :
                                                        category.href
                                            }
                                            className={`text-sm font-medium transition-colors ${(category.slug === 'brands' && (pathname === '/brands' || pathname === '/men/brands' || pathname === '/kids/brands')) ||
                                                (category.slug === 'new' && (pathname === '/catalog/new' || pathname === '/men/new' || pathname === '/kids/new')) ||
                                                (category.slug !== 'brands' && category.slug !== 'new' && pathname === category.href)
                                                ? "text-primary font-semibold underline underline-offset-4"
                                                : "hover:text-primary"
                                                }`}
                                        >
                                            {category.name}
                                        </Link>
                                    </NavigationMenuLink>
                                )}
                            </NavigationMenuItem>
                        ))}
                    </NavigationMenuList>
                </NavigationMenu>
            </div>
        </div>
    )
}

function CategoryWithDropdown({
    category,
    categoryId
}: {
    category: typeof STATIC_CATEGORIES[0]
    categoryId?: string
}) {
    const pathname = usePathname()
    const { data: subcategories, isLoading } = useSubcategories(categoryId || '')

    // Статические подкатегории для "Новинки"
    const getStaticSubcategories = () => {
        if (category.slug === 'new') {
            return [
                { id: 'new-all', name: 'Все новинки', slug: 'new', href: '/catalog/new' },
                { id: 'new-men', name: 'Новинки для мужчин', slug: 'men', href: '/men/new' },
                { id: 'new-kids', name: 'Новинки для детей', slug: 'kids', href: '/kids/new' },
            ]
        }
        return []
    }

    const staticSubcategories = getStaticSubcategories()
    const hasStaticSubcategories = staticSubcategories.length > 0

    // Если ID категории не найден и нет статических подкатегорий, показываем только ссылку на основную категорию
    if (!categoryId && !hasStaticSubcategories) {
        return (
            <NavigationMenuLink asChild>
                <Link
                    href={category.href}
                    className={`text-sm font-medium transition-colors ${pathname === category.href
                        ? "text-primary font-semibold underline underline-offset-4"
                        : "hover:text-primary"
                        }`}
                >
                    {category.name}
                </Link>
            </NavigationMenuLink>
        )
    }

    return (
        <>
            <NavigationMenuTrigger className="text-sm font-medium transition-colors hover:text-primary bg-transparent [&>svg]:hidden">
                {category.name}
            </NavigationMenuTrigger>
            <NavigationMenuContent>
                <div className="w-[600px] p-6">
                    <div className="grid grid-cols-2 gap-8">
                        <div>
                            <h3 className="font-medium text-base mb-4 uppercase tracking-wide">
                                {category.name}
                            </h3>
                            <div className="mb-3">
                                <NavigationMenuLink asChild>
                                    <Link
                                        href={category.href}
                                        className="block text-sm text-muted-foreground hover:text-foreground transition-colors py-1"
                                    >
                                        Все категории
                                    </Link>
                                </NavigationMenuLink>
                            </div>
                            <div className="space-y-1">
                                {hasStaticSubcategories ? (
                                    // Статические подкатегории для "Новинки" и "Бренды"
                                    staticSubcategories.map((subcategory) => (
                                        <NavigationMenuLink key={subcategory.id} asChild>
                                            <Link
                                                href={subcategory.href}
                                                className="block text-sm text-foreground hover:text-primary transition-colors py-1"
                                            >
                                                {subcategory.name}
                                            </Link>
                                        </NavigationMenuLink>
                                    ))
                                ) : isLoading ? (
                                    // Скелетон для загрузки подкатегорий
                                    Array.from({ length: 6 }).map((_, i) => (
                                        <Skeleton key={i} className="h-4 w-32" />
                                    ))
                                ) : (
                                    subcategories?.map((subcategory) => (
                                        <NavigationMenuLink key={subcategory.id} asChild>
                                            <Link
                                                href={`${category.href}/${subcategory.slug}`}
                                                className="block text-sm text-foreground hover:text-primary transition-colors py-1"
                                            >
                                                {subcategory.name}
                                            </Link>
                                        </NavigationMenuLink>
                                    ))
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </NavigationMenuContent>
        </>
    )
} 