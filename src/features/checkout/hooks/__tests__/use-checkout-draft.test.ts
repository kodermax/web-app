import { renderHook, act } from "@testing-library/react";
import { useForm } from "react-hook-form";
import { useCheckoutDraft } from "../use-checkout-draft";
import { beforeEach, describe, expect, it, vi } from "vitest";

// Мокаем зависимости
vi.mock("~/trpc/react", () => ({
  useTRPC: () => ({
    checkout: {
      getDraft: {
        queryOptions: vi.fn().mockReturnValue({
          queryKey: ["checkout", "getDraft"],
        }),
      },
      saveDraft: {
        mutationOptions: vi.fn().mockReturnValue({
          mutateAsync: vi.fn().mockResolvedValue({}),
        }),
      },
    },
  }),
}));

vi.mock("@tanstack/react-query", () => ({
  useQuery: vi.fn().mockReturnValue({
    data: null,
    isLoading: false,
    error: null,
  }),
  useQueryClient: vi.fn().mockReturnValue({
    invalidateQueries: vi.fn(),
  }),
}));

// Мокаем useCart
vi.mock("~/features/cart/hooks/use-cart", () => ({
  useCart: () => ({
    cart: {
      id: "cart_123",
    },
    isLoading: false,
  }),
}));

describe("useCheckoutDraft", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("должен инициализировать хук без ошибок", () => {
    const { result } = renderHook(() => {
      const form = useForm();
      return useCheckoutDraft(form);
    });

    expect(result.current).toBeDefined();
    expect(result.current.isDraftLoading).toBe(false);
  });

  it("должен вызывать автосохранение при изменении данных формы", async () => {
    const mockSaveDraft = vi.fn().mockResolvedValue({});
    
    // Мокаем useQuery для возврата данных черновика
    const useQueryMock = vi.fn().mockReturnValue({
      data: null,
      isLoading: false,
      error: null,
    });
    
    vi.mocked(useQuery).mockImplementation(useQueryMock);

    const { result } = renderHook(() => {
      const form = useForm();
      return useCheckoutDraft(form);
    });

    // Вызываем автосохранение
    await act(async () => {
      await result.current.autoSave({
        firstName: "Иван",
        lastName: "Иванов",
        email: "ivan@example.com",
        // Другие поля формы
      });
    });

    // Проверяем, что функция автосохранения была вызвана
    expect(mockSaveDraft).toHaveBeenCalled();
  });
});
