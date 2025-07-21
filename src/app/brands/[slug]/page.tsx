import { Suspense } from "react";
import Breadcrumbs from "@/components/breadcrumbs";
import Footer from "@/components/footer";
import { BrandDetailPage } from "@/features/brands";
import { CatalogSkeleton } from "@/features/catalog/components/catalog-skeleton";

interface BrandPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function BrandPage({ params }: BrandPageProps) {
  const { slug } = await params;

  const breadcrumbItems = [
    { label: "Главная", href: "/" },
    { label: "Бренды", href: "/brands" },
    { label: slug, href: `/brands/${slug}` },
  ];

  return (
    <div className="min-h-screen">
      <main className="container mx-auto px-4 py-8">
        <Breadcrumbs items={breadcrumbItems} />
        <Suspense fallback={<BrandPageSkeleton />}>
          <BrandDetailPage slug={slug} />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

function BrandPageSkeleton() {
  return (
    <div className="space-y-6">
      {/* Заголовок бренда */}
      <div className="text-center py-8">
        <div className="h-16 w-16 bg-gray-200 rounded-full mx-auto mb-4" />
        <div className="h-8 w-48 bg-gray-200 rounded mx-auto mb-2" />
        <div className="h-4 w-64 bg-gray-200 rounded mx-auto" />
      </div>

      {/* Описание бренда */}
      <div className="max-w-2xl mx-auto text-center">
        <div className="h-4 w-full bg-gray-200 rounded mb-2" />
        <div className="h-4 w-3/4 bg-gray-200 rounded mx-auto" />
      </div>

      {/* Фильтры и сортировка */}
      <div className="flex items-center justify-between">
        <div className="h-10 w-32 bg-gray-200 rounded" />
        <div className="h-10 w-48 bg-gray-200 rounded" />
      </div>

      {/* Продукты бренда */}
      <CatalogSkeleton count={8} showTitle={false} />
    </div>
  );
}
