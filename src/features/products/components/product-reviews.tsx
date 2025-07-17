"use client";

import { Avatar, AvatarFallback } from "@qco/ui/components/avatar";
import { Button } from "@qco/ui/components/button";
import { Separator } from "@qco/ui/components/separator";
import { Textarea } from "@qco/ui/components/textarea";
import { Star, ThumbsDown, ThumbsUp } from "lucide-react";
import { useState } from "react";

const sampleReviews = [
  {
    id: "1",
    author: "Анна К.",
    rating: 5,
    date: "15 декабря 2024",
    title: "Превосходное качество!",
    content:
      "Платье просто великолепное! Качество ткани на высшем уровне, сидит идеально. Получила множество комплиментов. Определенно рекомендую!",
    helpful: 12,
    size: "M",
    verified: true,
  },
  {
    id: "2",
    author: "Мария С.",
    rating: 4,
    date: "10 декабря 2024",
    title: "Красивое, но маломерит",
    content:
      "Очень красивое платье, качество отличное. Но размер немного маломерит, советую брать на размер больше. В остальном все прекрасно!",
    helpful: 8,
    size: "S",
    verified: true,
  },
  {
    id: "3",
    author: "Елена В.",
    rating: 5,
    date: "5 декабря 2024",
    title: "Идеально для особых случаев",
    content:
      "Купила для корпоратива - выглядела просто шикарно! Ткань приятная к телу, крой безупречный. Стоит своих денег.",
    helpful: 15,
    size: "L",
    verified: true,
  },
];

interface ProductReviewsProps {
  productId: string;
}

export default function ProductReviews({ productId }: ProductReviewsProps) {
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newReview, setNewReview] = useState("");
  const [newRating, setNewRating] = useState(0);

  const averageRating =
    sampleReviews.reduce((sum, review) => sum + review.rating, 0) /
    sampleReviews.length;

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Общая статистика */}
      <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
        <div className="space-y-3 sm:space-y-4">
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="text-2xl sm:text-3xl font-bold">
              {averageRating.toFixed(1)}
            </div>
            <div>
              <div className="flex items-center mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-3 w-3 sm:h-4 sm:w-4 ${
                      i < Math.floor(averageRating)
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-gray-300"
                    }`}
                  />
                ))}
              </div>
              <div className="text-xs sm:text-sm text-muted-foreground">
                Основано на {sampleReviews.length} отзывах
              </div>
            </div>
          </div>

          {/* Распределение оценок */}
          <div className="space-y-1.5 sm:space-y-2">
            {[5, 4, 3, 2, 1].map((rating) => {
              const count = sampleReviews.filter(
                (r) => r.rating === rating,
              ).length;
              const percentage = (count / sampleReviews.length) * 100;
              return (
                <div
                  key={rating}
                  className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm"
                >
                  <span className="w-2 sm:w-3">{rating}</span>
                  <Star className="h-2.5 w-2.5 sm:h-3 sm:w-3 fill-yellow-400 text-yellow-400" />
                  <div className="flex-1 bg-gray-200 rounded-full h-1.5 sm:h-2">
                    <div
                      className="bg-yellow-400 h-1.5 sm:h-2 rounded-full"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <span className="w-6 sm:w-8 text-muted-foreground">
                    {count}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col justify-center">
          <Button
            onClick={() => setShowReviewForm(!showReviewForm)}
            className="w-full text-sm sm:text-base h-10 sm:h-12"
          >
            Написать отзыв
          </Button>
        </div>
      </div>

      <Separator />

      {/* Форма нового отзыва */}
      {showReviewForm && (
        <div className="space-y-3 sm:space-y-4 p-3 sm:p-4 border rounded-lg bg-gray-50">
          <h3 className="font-semibold text-sm sm:text-base">Написать отзыв</h3>

          <div className="space-y-1.5 sm:space-y-2">
            <label className="text-xs sm:text-sm font-medium">
              Ваша оценка
            </label>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((rating) => (
                <button
                  key={rating}
                  onClick={() => setNewRating(rating)}
                  className="p-1"
                >
                  <Star
                    className={`h-5 w-5 sm:h-6 sm:w-6 ${rating <= newRating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5 sm:space-y-2">
            <label className="text-xs sm:text-sm font-medium">Ваш отзыв</label>
            <Textarea
              placeholder="Поделитесь своими впечатлениями о товаре..."
              value={newReview}
              onChange={(e) => setNewReview(e.target.value)}
              className="min-h-[80px] sm:min-h-[100px] text-xs sm:text-sm"
            />
          </div>

          <div className="flex gap-2">
            <Button size="sm" className="text-xs sm:text-sm h-8 sm:h-10">
              Опубликовать
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setShowReviewForm(false)}
              className="text-xs sm:text-sm h-8 sm:h-10"
            >
              Отмена
            </Button>
          </div>
        </div>
      )}

      {/* Список отзывов */}
      <div className="space-y-4 sm:space-y-6">
        {sampleReviews.map((review) => (
          <div key={review.id} className="space-y-2 sm:space-y-3">
            <div className="flex items-start gap-3 sm:gap-4">
              <Avatar className="h-8 w-8 sm:h-10 sm:w-10">
                <AvatarFallback className="text-xs sm:text-sm">
                  {review.author.charAt(0)}
                </AvatarFallback>
              </Avatar>

              <div className="flex-1 space-y-1.5 sm:space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
                  <span className="font-medium text-sm sm:text-base">
                    {review.author}
                  </span>
                  {review.verified && (
                    <span className="text-xs bg-green-100 text-green-800 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded">
                      Проверенная покупка
                    </span>
                  )}
                  <span className="text-xs sm:text-sm text-muted-foreground">
                    Размер: {review.size}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3 w-3 sm:h-4 sm:w-4 ${i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
                      />
                    ))}
                  </div>
                  <span className="text-xs sm:text-sm text-muted-foreground">
                    {review.date}
                  </span>
                </div>

                <div>
                  <h4 className="font-medium mb-1 text-sm sm:text-base">
                    {review.title}
                  </h4>
                  <p className="text-muted-foreground text-xs sm:text-sm">
                    {review.content}
                  </p>
                </div>

                <div className="flex items-center gap-3 sm:gap-4 text-xs sm:text-sm">
                  <button className="flex items-center gap-1 text-muted-foreground hover:text-foreground">
                    <ThumbsUp className="h-3 w-3 sm:h-4 sm:w-4" />
                    Полезно ({review.helpful})
                  </button>
                  <button className="flex items-center gap-1 text-muted-foreground hover:text-foreground">
                    <ThumbsDown className="h-3 w-3 sm:h-4 sm:w-4" />
                    Не полезно
                  </button>
                </div>
              </div>
            </div>
            <Separator />
          </div>
        ))}
      </div>
    </div>
  );
}
