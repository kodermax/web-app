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

// Универсальные категории для женщин, мужчин и детей
const CATEGORY_MAP = {
    women: [
        { id: 'new', name: 'Новинки', slug: 'new', href: '/women/new', hasDropdown: false },
        { id: 'brands', name: 'Бренды', slug: 'brands', href: '/women/brands', hasDropdown: false },
        { id: 'clothing', name: 'Одежда', slug: 'zhenskaya-odezhda', href: '/catalog/zhenskaya-odezhda', hasDropdown: true },
        { id: 'shoes', name: 'Обувь', slug: 'zhenskaya-obuv', href: '/catalog/zhenskaya-obuv', hasDropdown: true },
        { id: 'bags', name: 'Сумки', slug: 'zhenskie-sumki', href: '/catalog/zhenskie-sumki', hasDropdown: true },
        { id: 'accessories', name: 'Аксессуары', slug: 'zhenskie-aksessuary', href: '/catalog/zhenskie-aksessuary', hasDropdown: true },
    ],
    men: [
        { id: 'new', name: 'Новинки', slug: 'new', href: '/men/new', hasDropdown: false },
        { id: 'brands', name: 'Бренды', slug: 'brands', href: '/men/brands', hasDropdown: false },
        { id: 'clothing', name: 'Одежда', slug: 'muzhskaya-odezhda', href: '/catalog/muzhskaya-odezhda', hasDropdown: true },
        { id: 'shoes', name: 'Обувь', slug: 'muzhskaya-obuv', href: '/catalog/muzhskaya-obuv', hasDropdown: true },
        { id: 'bags', name: 'Сумки', slug: 'muzhskie-sumki', href: '/catalog/muzhskie-sumki', hasDropdown: true },
        { id: 'accessories', name: 'Аксессуары', slug: 'muzhskie-aksessuary', href: '/catalog/muzhskie-aksessuary', hasDropdown: true },
    ],
    kids: [
        { id: 'new', name: 'Новинки', slug: 'new', href: '/kids/new', hasDropdown: false },
        { id: 'brands', name: 'Бренды', slug: 'brands', href: '/kids/brands', hasDropdown: false },
        { id: 'clothing', name: 'Одежда', slug: 'detskaya-odezhda', href: '/catalog/detskaya-odezhda', hasDropdown: true },
        { id: 'shoes', name: 'Обувь', slug: 'detskaya-obuv', href: '/catalog/detskaya-obuv', hasDropdown: true },
        { id: 'bags', name: 'Сумки', slug: 'detskie-sumki', href: '/catalog/detskie-sumki', hasDropdown: true },
        { id: 'accessories', name: 'Аксессуары', slug: 'detskie-aksessuary', href: '/catalog/detskie-aksessuary', hasDropdown: true },
    ],
}

function getSectionByPath(pathname: string): 'women' | 'men' | 'kids' {
    if (pathname.startsWith('/men')) return 'men'
    if (pathname.startsWith('/kids')) return 'kids'
    return 'women'
}

// Slug'ы категорий, для которых нужно загружать подкатегории (объединяем все варианты)
const CATEGORIES_WITH_SUBCATEGORIES = [
    'zhenskaya-odezhda', 'zhenskaya-obuv', 'zhenskie-sumki', 'zhenskie-aksessuary',
    'muzhskaya-odezhda', 'muzhskaya-obuv', 'muzhskie-sumki', 'muzhskie-aksessuary',
    'detskaya-odezhda', 'detskaya-obuv', 'detskie-sumki', 'detskie-aksessuary',
]

export function CategoryDropdown() {
    const pathname = usePathname()
    const section = getSectionByPath(pathname)
    const STATIC_CATEGORIES = CATEGORY_MAP[section]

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
                                            href={category.href}
                                            className={`text-sm font-medium transition-colors ${pathname === category.href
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
    category: typeof CATEGORY_MAP['women'][0]
    categoryId?: string
}) {
    const pathname = usePathname()
    const { data: subcategories, isLoading } = useSubcategories(categoryId || '')

    // Если ID категории не найден, показываем только ссылку на основную категорию
    if (!categoryId) {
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
                                {isLoading ? (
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