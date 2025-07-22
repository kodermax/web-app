"use client";

import { Button } from "@qco/ui/components/button";
import { Skeleton } from "@qco/ui/components/skeleton";
import { ChevronRight, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useCategoryTree } from "@/hooks/use-category-tree";

type CategoryNode = {
  id: string;
  name: string;
  slug: string;
  productsCount: number;
  hasChildren: boolean;
  level: number;
  children?: CategoryNode[];
};

// Функция для получения статических категорий с учетом раздела
function getStaticCategories(section: "women" | "men" | "kids") {
  const basePath =
    section === "women" ? "/women" : section === "men" ? "/men" : "/kids";
  return [
    {
      id: "new",
      name: "Новинки",
      slug: "new",
      href: `${basePath}/new`,
      hasChildren: false,
      productsCount: 0,
      level: 0,
      isStatic: true,
    },
    {
      id: "sale",
      name: "Sale",
      slug: "sale",
      href: `${basePath}/sale`,
      hasChildren: false,
      productsCount: 0,
      level: 0,
      isStatic: true,
    },
    {
      id: "brands",
      name: "Бренды",
      slug: "brands",
      href: `${basePath}/brands`,
      hasChildren: false,
      productsCount: 0,
      level: 0,
      isStatic: true,
    },
  ];
}

// Маппинг родительских категорий для каждого раздела
const PARENT_CATEGORY_MAP = {
  women: "zhenschinam",
  men: "muzhchinam",
  kids: "detyam",
};

function getSectionByPath(pathname: string): "women" | "men" | "kids" {
  if (pathname.startsWith("/men")) return "men";
  if (pathname.startsWith("/kids")) return "kids";
  return "women";
}

// Компонент для отображения отдельной категории
function CategoryItem({
  category,
  expandedCategories,
  toggleCategory,
  level = 0,
}: {
  category: CategoryNode & { href?: string; isStatic?: boolean };
  expandedCategories: Set<string>;
  toggleCategory: (categoryId: string) => void;
  level?: number;
}) {
  const pathname = usePathname();
  const isExpanded = expandedCategories.has(category.id);
  const hasChildren = category.children && category.children.length > 0;
  const href = category.href || `/catalog/${category.slug}`;
  const isActive = pathname === href;

  const paddingLeft = level * 20 + 16;

  return (
    <div className="w-full">
      {/* Основная категория */}
      <div
        className={`flex items-center w-full group transition-colors duration-200 ${isActive
          ? "bg-primary/10 text-primary"
          : "hover:bg-gray-50 text-gray-700"
          }`}
        style={{ paddingLeft: `${paddingLeft}px` }}
      >
        {/* Стрелка для раскрытия */}
        {hasChildren && (
          <Button
            variant="ghost"
            size="sm"
            className="p-1 h-8 w-8 mr-2 hover:bg-transparent"
            onClick={(e) => {
              e.preventDefault();
              toggleCategory(category.id);
            }}
          >
            <ChevronRight
              className={`h-4 w-4 transition-transform duration-200 ${isExpanded ? "rotate-90" : ""
                }`}
            />
          </Button>
        )}

        {/* Иконка для категорий без детей */}
        {!hasChildren && (
          <div className="h-8 w-8 mr-2 flex items-center justify-center">
            <ShoppingBag className="h-3 w-3 text-gray-400" />
          </div>
        )}

        {/* Ссылка на категорию */}
        <Link
          href={href}
          className="flex-1 py-3 pr-4 flex items-center justify-between hover:no-underline"
        >
          <span
            className={`font-medium transition-colors duration-200 ${isActive
              ? "text-primary font-semibold"
              : "group-hover:text-gray-900"
              }`}
          >
            {category.name}
          </span>

          {/* Количество товаров */}
          {!category.isStatic && category.productsCount > 0 && (
            <span className="text-xs text-gray-400 ml-2">
              {category.productsCount}
            </span>
          )}
        </Link>
      </div>

      {/* Подкатегории с анимацией */}
      {hasChildren && (
        <div
          className={`overflow-hidden transition-all duration-300 ease-in-out ${isExpanded ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
            }`}
        >
          {category.children?.map((child) => (
            <CategoryItem
              key={child.id}
              category={child}
              expandedCategories={expandedCategories}
              toggleCategory={toggleCategory}
              level={level + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export function CategoryDropdown() {
  const pathname = usePathname();
  const section = getSectionByPath(pathname);
  const parentCategorySlug = PARENT_CATEGORY_MAP[section];

  // Получаем полное дерево категорий
  const { categoryTree, isLoading: isLoadingTree } = useCategoryTree();

  // Состояние для отслеживания развернутых категорий
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(
    new Set()
  );

  // Функция для переключения состояния категории
  const toggleCategory = (categoryId: string) => {
    setExpandedCategories((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(categoryId)) {
        newSet.delete(categoryId);
      } else {
        newSet.add(categoryId);
      }
      return newSet;
    });
  };

  if (isLoadingTree) {
    return (
      <div className="hidden md:block border-b bg-white w-full">
        <div className="px-4 max-w-[1168px] mx-auto">
          <div className="py-4 space-y-2">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="flex items-center space-x-3">
                <Skeleton className="h-4 w-4" />
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-4 w-8 ml-auto" />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Получаем статические категории для текущего раздела
  const staticCategories = getStaticCategories(section);

  // Фильтруем динамические категории для текущего раздела
  const sectionCategories = categoryTree?.filter((category) => {
    // Для корневых категорий проверяем slug родителя
    return category.slug === parentCategorySlug;
  });

  // Находим категорию раздела и получаем её детей
  const sectionCategory = sectionCategories?.[0];
  const dynamicCategories = sectionCategory?.children || [];

  // Объединяем статические и динамические категории
  const allCategories = [
    ...staticCategories,
    ...dynamicCategories.map((cat) => ({
      ...cat,
      href: `/catalog/${cat.slug}`,
    })),
  ];

  return (
    <div className="hidden md:block bg-white w-full border-b">
      <div className="px-4 max-w-[1168px] mx-auto">
        <div className="py-4">
          {/* Заголовок раздела */}
          <div className="mb-4 pb-2 border-b">
            <h3 className="text-lg font-semibold text-gray-900 capitalize">
              {section === "women" ? "Женщинам" : section === "men" ? "Мужчинам" : "Детям"}
            </h3>
          </div>

          {/* Категории */}
          <div className="space-y-1">
            {allCategories.map((category) => (
              <CategoryItem
                key={category.id}
                category={category}
                expandedCategories={expandedCategories}
                toggleCategory={toggleCategory}
                level={0}
              />
            ))}
          </div>

          {/* Кнопка "Показать все" */}
          <div className="mt-6 pt-4 border-t">
            <Link
              href={`/catalog`}
              className="inline-flex items-center text-sm font-medium text-primary hover:text-primary/80 transition-colors"
            >
              Показать все категории
              <ChevronRight className="ml-1 h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
