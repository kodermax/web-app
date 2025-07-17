import type { Metadata } from "next";
import { Suspense } from "react";
import Breadcrumbs from "@/components/breadcrumbs";
import Footer from "@/components/footer";
import type { SearchFilters } from "@/features/products/components/search-results-page";
import SearchResultsPage from "@/features/products/components/search-results-page";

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
        <Suspense fallback={<div>Загрузка результатов поиска...</div>}>
          <SearchResultsPage searchQuery={query} filters={filters} />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
