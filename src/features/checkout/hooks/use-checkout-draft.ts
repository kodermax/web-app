import { useMutation, useQuery } from "@tanstack/react-query";
import { useEffect, useRef } from "react";
import { UseFormReturn } from "react-hook-form";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useTRPC } from "~/trpc/react";
import { useCart } from "~/features/cart/hooks/use-cart";
import { CheckoutFormValues } from "@qco/validators";
import { debounce } from "~/lib/utils";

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
  
  // Получаем данные черновика
  const { data: draftData, isLoading: isDraftLoading } = useQuery({
    queryKey: ["checkout", "draft", cart?.id, cart?.sessionId],
    queryFn: async () => {
      if (!cart?.id && !cart?.sessionId) return null;
      
      const result = await trpc.checkout.getDraft.query({
        customerId: cart?.id,
        sessionId: cart?.sessionId,
      });
      
      return result;
    },
    enabled: !isCartLoading && (Boolean(cart?.id) || Boolean(cart?.sessionId)),
  });

  // Мутация для сохранения черновика
  const saveDraftMutation = trpc.checkout.saveDraft.useMutation({
    onSuccess: () => {
      // Инвалидируем кэш запроса черновика
      queryClient.invalidateQueries({
        queryKey: ["checkout", "draft", cart?.id, cart?.sessionId],
      });
    },
    onError: (error) => {
      console.error("Ошибка при сохранении черновика:", error);
    },
  });

  // Загружаем данные черновика в форму при монтировании
  useEffect(() => {
    if (draftData?.draftData) {
      form.reset(draftData.draftData);
    }
  }, [draftData, form]);

  // Функция автосохранения с debounce
  const autoSave = useRef(
    debounce((data: Partial<CheckoutFormValues>) => {
      if (!cart?.id && !cart?.sessionId) return;
      
      saveDraftMutation.mutate({
        customerId: cart?.id,
        sessionId: cart?.sessionId,
        draftData: data,
      });
    }, 1000) // Задержка 1 секунда
  ).current;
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
