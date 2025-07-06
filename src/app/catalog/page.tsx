"use client";

import Footer from "@/components/footer";
import {
  CatalogHeader,
  CatalogBanners,
  CatalogCategories,
  CatalogBrands,
  CatalogLoading,
  CatalogNewProducts
} from "@/features/catalog/components";
import { useCatalogData } from "@/features/catalog/hooks/use-catalog-data";

export default function CatalogPage() {
  const { categories, brands, banners, isLoading } = useCatalogData();

  if (isLoading) {
    return <CatalogLoading />;
  }

  return (
    <div className="min-h-screen">
      <main className="container mx-auto px-4 py-8">
        <CatalogHeader />

        <CatalogBanners banners={banners || []} />
        <CatalogCategories categories={categories || []} />
        <CatalogBrands brands={brands || []} />
        <CatalogNewProducts />
      </main>
      <Footer />
    </div>
  );
}
