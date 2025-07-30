'use client'
import { useEffect, useRef } from "react";
import { UseFormReturn } from "react-hook-form";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useTRPC } from "~/trpc/react";
import { useCart } from "~/features/cart/hooks/use-cart";
import { CheckoutFormValues } from "@qco/web-validators";
import { debounce, getDirtyFields } from "~/lib/utils";

interface UseCheckoutDraftProps {
  form: UseFormReturn<CheckoutFormValues>;
}

/**
 * Хук для управления автосохранением черновика оформления заказа
 */
export const useCheckoutDraft = ({ form }: UseCheckoutDraftProps) => {
  const trpc = useTRPC();
  const queryClient = useQueryClient();
  const { cart, isLoading: isCartLoading } = useCart();

  // Опции запроса для получения черновика
  const getDraftQueryOptions = trpc.checkout.getDraft.queryOptions({
    customerId: cart?.id,
    sessionId: cart?.sessionId,
  });

  // Получаем данные черновика
  const { data: draftData, isLoading: isDraftLoading } = useQuery({
    ...getDraftQueryOptions,
    enabled: !isCartLoading && (Boolean(cart?.id) || Boolean(cart?.sessionId)),
  });

  // Опции мутации для сохранения черновика
  const saveDraftMutationOptions = trpc.checkout.saveDraft.mutationOptions({
    onSuccess: (data) => {
      // Инвалидируем кэш запроса черновика
      queryClient.invalidateQueries({
        queryKey: trpc.checkout.getDraft.queryKey({
          customerId: cart?.id,
          sessionId: cart?.sessionId,
        }),
      });
    },
    onError: (error) => {
      console.error("Ошибка при сохранении черновика:", error);
    },
  });

  // Инициализируем мутацию
  const saveDraftMutation = useMutation(saveDraftMutationOptions);

  // Функция для сохранения черновика с отправкой только измененных полей
  const saveDraft = () => {
    if (!cart?.id && !cart?.sessionId) {
      console.error("Не удалось сохранить черновик: отсутствует ID корзины или сессии");
      return;
    }

    // Получаем только измененные поля из React Hook Form
    const dirtyFields = form.formState.dirtyFields;
    const formValues = form.getValues();
    const changedFields = getDirtyFields(dirtyFields, formValues);

    // Если нет изменений, не отправляем запрос
    if (Object.keys(changedFields).length === 0) {
      return;
    }

    saveDraftMutation.mutate({
      customerId: cart?.id,
      sessionId: cart?.sessionId,
      draftData: changedFields,
    });
  };

  // Загружаем данные черновика в форму при монтировании
  useEffect(() => {
    if (draftData?.draftData) {
      // Сбрасываем форму с данными черновика и очищаем dirtyFields
      form.reset(draftData.draftData);
    }
  }, [draftData, form]);

  // Автосохранение при изменении формы
  useEffect(() => {
    // Подписываемся на изменения формы
    const subscription = form.watch(() => {
      // Вызываем автосохранение только если есть измененные поля
      if (Object.keys(form.formState.dirtyFields).length > 0) {
        autoSave();
      }
    });

    return () => subscription.unsubscribe();
  }, [form]);


  // Функция для автосохранения с debounce
  const autoSave = useRef(
    debounce(() => {
      saveDraft();
    }, 1000)
  ).current;

  // Функция для принудительного сохранения всех данных (например, при отправке формы)
  const saveFullDraft = (data: CheckoutFormValues) => {
    if (!cart?.id && !cart?.sessionId) {
      console.error("Не удалось сохранить черновик: отсутствует ID корзины или сессии");
      return;
    }

    saveDraftMutation.mutate({
      customerId: cart?.id,
      sessionId: cart?.sessionId,
      draftData: data,
    });
  };

  return {
    draft: draftData,
    isDraftLoading,
    saveDraft, // Ручное сохранение только измененных полей
    saveFullDraft, // Полное сохранение всех данных
    isSaving: saveDraftMutation.isPending,
  };
};
