import type { Metadata } from "next";
import { Suspense } from "react";
import Breadcrumbs from "@/components/breadcrumbs";
import Footer from "@/components/footer";
import type { SearchFilters } from "@/features/products/components/search-results-page";
import SearchResultsPage from "@/features/products/components/search-results-page";
import { CatalogSkeleton } from "@/features/catalog/components/catalog-skeleton";

interface SearchPageProps {
  searchParams: Promise<{
    q?: string;
    category?: string;
    brand?: string;
    minPrice?: string;
    maxPrice?: string;
    sort?: string;
  }>;
}

export async function generateMetadata({
  searchParams,
}: SearchPageProps): Promise<Metadata> {
  const query = (await searchParams).q || "";

  return {
    title: query
      ? `Поиск: "${query}" - Eleganter`
      : "Поиск товаров - Eleganter",
    description: query
      ? `Результаты поиска по запросу "${query}". Найдите лучшие товары в каталоге Eleganter.`
      : "Поиск товаров в каталоге Eleganter. Найдите то, что ищете среди тысяч товаров.",
    openGraph: {
      title: query ? `Поиск: "${query}"` : "Поиск товаров",
      description: "Поиск товаров в интернет-магазине Eleganter",
    },
  };
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const params = await searchParams;
  const query = params.q || "";
  const filters = {
    category: params.category,
    brand: params.brand,
    minPrice: params.minPrice ? Number.parseInt(params.minPrice) : undefined,
    maxPrice: params.maxPrice ? Number.parseInt(params.maxPrice) : undefined,
    sort: (params.sort as SearchFilters["sort"]) || "relevance",
  };

  const breadcrumbItems = [
    { label: "Главная", href: "/" },
    { label: "Поиск", href: "/search" },
  ];

  if (query) {
    breadcrumbItems.push({
      label: `"${query}"`,
      href: `/search?q=${encodeURIComponent(query)}`,
    });
  }

  return (
    <div className="min-h-screen">
      <main className="container mx-auto px-4 py-8">
        <Breadcrumbs items={breadcrumbItems} />
        <Suspense fallback={<SearchPageSkeleton />}>
          <SearchResultsPage searchQuery={query} filters={filters} />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

function SearchPageSkeleton() {
  return (
    <div className="space-y-6">
      {/* Поисковая строка */}
      <div className="bg-white rounded-lg border p-6">
        <div className="flex gap-4">
          <div className="relative flex-1">
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 bg-gray-200 rounded" />
            <div className="h-10 w-full bg-gray-200 rounded-md pl-10" />
          </div>
          <div className="h-10 w-20 bg-gray-200 rounded-md" />
        </div>
      </div>

      {/* Заголовок результатов */}
      <div className="flex items-center justify-between">
        <div>
          <div className="h-8 w-64 bg-gray-200 rounded mb-2" />
          <div className="h-4 w-32 bg-gray-200 rounded" />
        </div>
        <div className="h-10 w-48 bg-gray-200 rounded" />
      </div>

      {/* Результаты поиска */}
      <CatalogSkeleton count={8} showTitle={false} />
    </div>
  );
}
