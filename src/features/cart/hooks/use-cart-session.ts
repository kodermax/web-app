"use client";

import { useEffect, useCallback, useState } from "react";

const CART_SESSION_ID_KEY = "cart_session_id";
const CART_ID_KEY = "cart_id";

/**
 * Хук для управления идентификатором сессии корзины
 * @returns Объект с идентификатором сессии корзины и идентификатором корзины
 */
export function useCartSession() {
  const [sessionId, setSessionIdState] = useState<string>("");
  const [cartId, setCartIdState] = useState<string>("");

  // Получаем ID сессии из localStorage
  const getSessionId = useCallback((): string => {
    if (typeof window === "undefined") return "";

    try {
      const stored = localStorage.getItem(CART_SESSION_ID_KEY);
      return stored || "";
    } catch (error) {
      console.error("Ошибка при получении cart_session_id из localStorage:", error);
      return "";
    }
  }, []);

  // Получаем ID корзины из localStorage
  const getCartId = useCallback((): string => {
    if (typeof window === "undefined") return "";

    try {
      const stored = localStorage.getItem(CART_ID_KEY);
      return stored || "";
    } catch (error) {
      console.error("Ошибка при получении cart_id из localStorage:", error);
      return "";
    }
  }, []);

  // Устанавливаем ID сессии в localStorage
  const setSessionId = useCallback((newSessionId: string): void => {
    try {
      if (typeof window !== "undefined") {
        localStorage.setItem(CART_SESSION_ID_KEY, newSessionId);
        setSessionIdState(newSessionId);
      }
    } catch (error) {
      console.error("Ошибка при сохранении cart_session_id в localStorage:", error);
    }
  }, []);

  // Устанавливаем ID корзины в localStorage
  const setCartId = useCallback((newCartId: string): void => {
    try {
      if (typeof window !== "undefined") {
        localStorage.setItem(CART_ID_KEY, newCartId);
        setCartIdState(newCartId);
      }
    } catch (error) {
      console.error("Ошибка при сохранении cart_id в localStorage:", error);
    }
  }, []);

  // Инициализация при загрузке
  useEffect(() => {
    const currentSessionId = getSessionId();
    const currentCartId = getCartId();

    setSessionIdState(currentSessionId);
    setCartIdState(currentCartId);

    // Инициализируем sessionId, если его нет
    if (!currentSessionId) {
      const newSessionId = crypto.randomUUID();
      setSessionId(newSessionId);
    }
  }, [getSessionId, getCartId, setSessionId]);

  /**
   * Обновляет ID корзины, если он изменился
   * @param newCartId Новый ID корзины
   */
  const updateCartId = useCallback(
    (newCartId: string): void => {
      if (newCartId !== cartId) {
        setCartId(newCartId);
      }
    },
    [cartId, setCartId],
  );

  return {
    sessionId: sessionId || undefined,
    cartId: cartId || undefined,
    setCartId,
    updateCartId,
  };
} 