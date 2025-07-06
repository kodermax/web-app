import Link from "next/link"
import { useCategoryMenu } from "../hooks/use-categories"
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import { Skeleton } from "@/components/ui/skeleton"

export function CategoryDropdown() {
    const { data: categories, isLoading, error } = useCategoryMenu()

    if (isLoading) {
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

    if (error || !categories) {
        return null
    }

    return (
        <div className="hidden md:block border-b bg-white">
            <div className="container mx-auto px-4">
                <NavigationMenu>
                    <NavigationMenuList className="space-x-8">
                        {categories.map((category) => (
                            <NavigationMenuItem key={category.id}>
                                {category.hasDropdown ? (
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
                                                            {category.subcategories?.map((subcategory) => (
                                                                <NavigationMenuLink key={subcategory.id} asChild>
                                                                    <Link
                                                                        href={subcategory.href}
                                                                        className="block text-sm text-foreground hover:text-primary transition-colors py-1"
                                                                    >
                                                                        {subcategory.name}
                                                                    </Link>
                                                                </NavigationMenuLink>
                                                            ))}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </NavigationMenuContent>
                                    </>
                                ) : (
                                    <NavigationMenuLink asChild>
                                        <Link
                                            href={category.href}
                                            className="text-sm font-medium transition-colors hover:text-primary"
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