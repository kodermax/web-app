import { toast } from "sonner";
import { authClient } from "@qco/web-auth/client";
import type { PasswordResetFormValues } from "@qco/web-validators";

export function usePasswordReset() {
  const resetPassword = async (data: PasswordResetFormValues) => {
    await authClient.resetPassword.email(
      {
        email: data.email,
      },
      {
        onSuccess: () => {
          toast.success("Инструкции отправлены", {
            description: "Проверьте вашу почту для сброса пароля",
          });
        },
        onError: (ctx: any) => {
          toast.error("Ошибка отправки", {
            description: ctx.error.message || "Не удалось отправить инструкции по сбросу пароля",
          });
        },
      }
    );
  };

  return {
    resetPassword,
  };
} 