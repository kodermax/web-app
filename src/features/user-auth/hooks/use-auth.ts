import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "@qco/web-auth/client";
import type { LoginFormValues, RegisterFormValues } from "@qco/web-validators";
import { useTRPC } from "~/trpc/react";
import { useQuery } from "@tanstack/react-query";

export function useAuth() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const trpc = useTRPC();

  // Получение сессии через tRPC
  const sessionQueryOptions = trpc.auth.getSession.queryOptions();
  const { data: session, isLoading: isSessionLoading } = useQuery(sessionQueryOptions);

  // Вход в систему
  const signIn = async (data: LoginFormValues) => {
    await authClient.signIn.email(
      {
        email: data.email,
        password: data.password,
      },
      {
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
        onError: (ctx: any) => {
          if (ctx.error.status === 403) {
            toast.error("Подтвердите email", {
              description: "Пожалуйста, подтвердите свой адрес электронной почты перед входом.",
            });
          } else {
            toast.error("Ошибка входа", {
              description: ctx.error.message || "Неверный email или пароль. Пожалуйста, попробуйте снова.",
            });
          }
        },
      }
    );
  };

  // Регистрация
  const signUp = async (data: RegisterFormValues) => {
    await authClient.signUp.email(
      {
        email: data.email,
        password: data.password,
        name: `${data.firstName} ${data.lastName}`,
      },
      {
        onSuccess: () => {
          toast.success("Регистрация успешна", {
            description: "Пожалуйста, проверьте вашу почту для подтверждения email.",
          });
          router.push("/auth/verify-request");
        },
        onError: (ctx: any) => {
          toast.error("Ошибка регистрации", {
            description: ctx.error.message || "Произошла ошибка при регистрации.",
          });
        },
      }
    );
  };

  // Выход из системы
  const signOut = async () => {
    await authClient.signOut({
      onSuccess: () => {
        toast.success("Выход выполнен", {
          description: "Вы успешно вышли из системы",
        });
        router.push("/");
      },
      onError: (ctx: any) => {
        toast.error("Ошибка выхода", {
          description: ctx.error.message || "Произошла ошибка при выходе из системы",
        });
      },
    });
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