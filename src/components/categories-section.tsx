"use client";

import type { RouterOutputs } from "@qco/web-api";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import Link from "next/link";
import { useTRPC } from "@/trpc/react";

type Category = RouterOutputs["categories"]["getRoot"][number];

export default function CategoriesSection() {
  const trpc = useTRPC();

  // Создаем опции запроса с помощью queryOptions
  const categoriesQueryOptions = trpc.categories.getRoot.queryOptions();

  // Используем опции с хуком useQuery
  const {
    data: categories,
    isPending,
    error,
  } = useQuery(categoriesQueryOptions);

  if (isPending) {
    return (
      <section className="py-[10] bg-white border-black border-t-0">
        <div className="container mx-auto px-2.5 my-0 bg-white">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-3xl md:text-4xl font-bold mb-3.5 mt-5">
              Категории
            </h2>
            <p className="text-muted-foreground">
              Исследуйте наши коллекции по категориям
            </p>
          </div>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-4 py-0">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={`category-skeleton-${index}`}
                className="aspect-[3/2] bg-gray-200 rounded-lg animate-pulse"
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-[10] bg-white border-black border-t-0">
        <div className="container mx-auto px-2.5 my-0 bg-white">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-3xl md:text-4xl font-bold mb-3.5 mt-5">
              Категории
            </h2>
            <p className="text-muted-foreground">Ошибка загрузки категорий</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-[10] bg-white border-black border-t-0">
      <div className="container mx-auto px-2.5 my-0 bg-white">
        <div className="text-center mb-12">
          <h2 className="font-playfair text-3xl md:text-4xl font-bold mb-3.5 mt-5">
            Категории
          </h2>
          <p className="text-muted-foreground">
            Исследуйте наши коллекции по категориям
          </p>
        </div>

        <div className="grid grid-cols-3 md:grid-cols-6 gap-4 py-0">
          {categories?.map((category: Category) => (
            <Link
              key={category.id}
              href={`/catalog/${category.slug}`}
              className="group relative overflow-hidden rounded-lg aspect-[3/2]"
            >
              <Image
                src={
                  category.imageUrl || "/placeholder.svg?height=300&width=400"
                }
                alt={category.name}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors" />
              <div className="absolute inset-0 flex items-center justify-center p-4">
                <h3 className="text-white text-sm md:text-base text-center font-medium">
                  {category.name}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
