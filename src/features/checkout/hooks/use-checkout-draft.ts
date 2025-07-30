import { useMutation, useQuery } from "@tanstack/react-query";
import { useEffect, useRef } from "react";
import type { CheckoutFormValues } from "@qco/web-validators";
import { useTRPC } from "@/trpc/react";
import { getCartIdForApi } from "@/lib/cart-utils";

/**
 * Хук для управления автосохранением черновика оформления заказа
 */
export const useCheckoutDraft = (form: any) => {
  const trpc = useTRPC();
  const cartParams = getCartIdForApi();
  
  // Получаем существующий черновик
  const { data: draft, isPending: isDraftLoading } = useQuery(
    trpc.checkout.getDraft.queryOptions({
      customerId: cartParams.cartId, // Для авторизованных пользователей
      sessionId: cartParams.sessionId, // Для неавторизованных пользователей
    }, {
      // Загружаем черновик только если есть customerId или sessionId
      enabled: !!cartParams.cartId || !!cartParams.sessionId,
    })
  );

  // Мутация для сохранения черновика
  const saveDraftMutation = useMutation(
    trpc.checkout.saveDraft.mutationOptions()
  );

  // Ссылка на таймер для debounce
  const saveTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Загружаем данные черновика в форму при инициализации
  useEffect(() => {
    if (draft?.data && !isDraftLoading) {
      // Заполняем форму данными из черновика
      form.reset(draft.data);
    }
  }, [draft, isDraftLoading, form]);

  // Функция для автосохранения
  const autoSave = (data: CheckoutFormValues) => {
    // Очищаем предыдущий таймер
    if (saveTimerRef.current) {
      clearTimeout(saveTimerRef.current);
    }

    // Устанавливаем новый таймер (debounce 1 секунда)
    saveTimerRef.current = setTimeout(() => {
      // Проверяем, что есть customerId или sessionId
      if (cartParams.cartId || cartParams.sessionId) {
        saveDraftMutation.mutate({
          customerId: cartParams.cartId, // Для авторизованных пользователей
          sessionId: cartParams.sessionId, // Для неавторизованных пользователей
          data,
        });
      }
    }, 1000);
  };

  // Очищаем таймер при размонтировании
  useEffect(() => {
    return () => {
      if (saveTimerRef.current) {
        clearTimeout(saveTimerRef.current);
      }
    };
  }, []);

  return {
    draft,
    isDraftLoading,
    autoSave,
    isSaving: saveDraftMutation.isPending,
  };
};
