import Link from "next/link"
import { usePathname } from "next/navigation"
import { useSubcategories, useChildrenByParentSlug } from "../hooks/use-categories"
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
} from "@qco/ui/components/navigation-menu"
import { Skeleton } from "@qco/ui/components/skeleton"

// Функция для получения статических категорий с учетом раздела
function getStaticCategories(section: 'women' | 'men' | 'kids') {
    const basePath = section === 'women' ? '/women' : section === 'men' ? '/men' : '/kids'
    return [
        { id: 'new', name: 'Новинки', slug: 'new', href: `${basePath}/new`, hasDropdown: false },
        { id: 'brands', name: 'Бренды', slug: 'brands', href: `${basePath}/brands`, hasDropdown: false },
    ]
}

// Маппинг родительских категорий для каждого раздела
const PARENT_CATEGORY_MAP = {
    women: 'zhenschinam',
    men: 'muzhchinam',
    kids: 'detyam',
}

function getSectionByPath(pathname: string): 'women' | 'men' | 'kids' {
    if (pathname.startsWith('/men')) return 'men'
    if (pathname.startsWith('/kids')) return 'kids'
    return 'women'
}

export function CategoryDropdown() {
    const pathname = usePathname()
    const section = getSectionByPath(pathname)
    const parentCategorySlug = PARENT_CATEGORY_MAP[section]

    // Получаем динамические подкатегории из базы данных
    const { data: dynamicCategories, isLoading: isLoadingDynamic } = useChildrenByParentSlug(parentCategorySlug)

    if (isLoadingDynamic) {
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

    // Получаем статические категории для текущего раздела
    const staticCategories = getStaticCategories(section)

    // Объединяем статические и динамические категории
    const allCategories = [
        ...staticCategories,
        ...(dynamicCategories?.map(cat => ({
            id: cat.id,
            name: cat.name,
            slug: cat.slug,
            href: cat.href,
            hasDropdown: true,
        })) || [])
    ]

    return (
        <div className="hidden md:block border-b bg-white">
            <div className="container mx-auto px-4">
                <NavigationMenu>
                    <NavigationMenuList className="space-x-8">
                        {allCategories.map((category) => (
                            <NavigationMenuItem key={category.id}>
                                {category.hasDropdown ? (
                                    <CategoryWithDropdown
                                        category={category}
                                        categoryId={category.id}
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
    category: {
        id: string
        name: string
        slug: string
        href: string
        hasDropdown: boolean
    }
    categoryId: string
}) {
    const { data: subcategories, isLoading } = useSubcategories(categoryId)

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
                                        href={`/catalog/${category.slug}`}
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
                                                href={`/catalog/${subcategory.slug}`}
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
