'use client'
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import type { LoginFormValues, RegisterFormValues } from "@qco/web-validators";
import { useSession } from "./use-session";
import { authClient } from "@/lib/auth-client";


export function useAuth() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { session, sessionLoading: isSessionLoading } = useSession();

  // Вход в систему
  const signIn = async (data: LoginFormValues): Promise<void> => {
    try {
      await authClient.signIn.email({
        email: data.email,
        password: data.password,
        callbackURL: "/profile",
        rememberMe: false,
      }, {
        onSuccess: () => {
          toast.success("Вход выполнен", {
            description: "Добро пожаловать в Eleganter!",
          });

          // Проверяем, есть ли параметр redirect
          const redirectTo = searchParams.get("redirect");
          if (redirectTo) {
            router.push(redirectTo);
          } else {
            router.push("/profile");
          }
        },
        onError: (ctx) => {
          if (ctx.error.status === 403) {
            throw { status: 403, message: "Пожалуйста, подтвердите ваш email перед входом в систему" };
          } else {
            throw { status: 401, message: "Неверный email или пароль. Пожалуйста, проверьте введенные данные и попробуйте снова" };
          }
        },
      });
    } catch (error: any) {
      throw error;
    }
  };

  // Регистрация
  const signUp = async (data: RegisterFormValues) => {
    try {
      const fullName = data.lastName ? `${data.firstName} ${data.lastName}` : data.firstName;

      await authClient.signUp.email({
        email: data.email,
        password: data.password,
        name: fullName,
        callbackURL: "/auth/verify-request",
      }, {
        onSuccess: () => {
          toast.success("Регистрация успешна", {
            description: "Пожалуйста, проверьте вашу почту для подтверждения email.",
          });
          router.push("/auth/verify-request");
        },
        onError: (ctx) => {
          toast.error("Ошибка регистрации", {
            description: ctx.error.message || "Произошла ошибка при регистрации.",
          });
        },
      });
    } catch (error: any) {
      toast.error("Ошибка регистрации", {
        description: error.message || "Произошла ошибка при регистрации.",
      });
    }
  };

  // Выход из системы
  const signOut = async () => {
    try {
      await authClient.signOut({
        fetchOptions: {
          onSuccess: () => {
            toast.success("Выход выполнен", {
              description: "Вы успешно вышли из системы.",
            });
            router.push("/auth/login");
          },
          onError: () => {
            toast.error("Ошибка при выходе", {
              description: "Произошла ошибка при выходе из системы.",
            });
          },
        },
      });
    } catch (error) {
      toast.error("Ошибка при выходе", {
        description: "Произошла ошибка при выходе из системы.",
      });
    }
  };

  return {
    session,
    isSessionLoading,
    signIn,
    signUp,
    signOut,
    isAuthenticated: !!session?.user,
  };
} 