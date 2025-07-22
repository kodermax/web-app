"use client";

import { Alert, AlertDescription } from "@qco/ui/components/alert";
import { Button } from "@qco/ui/components/button";
import { Mail, X } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../hooks/use-auth";

interface EmailVerificationBannerProps {
    email: string;
    onDismiss?: () => void;
}

export function EmailVerificationBanner({
    email,
    onDismiss
}: EmailVerificationBannerProps) {
    const [isDismissed, setIsDismissed] = useState(false);
    const [isResending, setIsResending] = useState(false);
    const { requestEmailVerification } = useAuth();

    const handleDismiss = () => {
        setIsDismissed(true);
        onDismiss?.();
    };

    const handleResendEmail = async () => {
        setIsResending(true);
        try {
            await requestEmailVerification(email);
        } catch (error) {
            console.error("Failed to resend verification email:", error);
        } finally {
            setIsResending(false);
        }
    };

    if (isDismissed) {
        return null;
    }

    return (
        <Alert className="border-yellow-200 bg-yellow-50 text-yellow-800 mb-6">
            <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                <div className="flex-1">
                    <AlertDescription className="text-sm">
                        <strong>Подтвердите ваш email адрес</strong>
                        <br />
                        Мы отправили письмо с подтверждением на {email}.
                        Пожалуйста, проверьте вашу почту и перейдите по ссылке для подтверждения.
                    </AlertDescription>
                    <div className="flex gap-2 mt-3">
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={handleResendEmail}
                            disabled={isResending}
                            className="border-yellow-300 text-yellow-700 hover:bg-yellow-100"
                        >
                            {isResending ? "Отправка..." : "Отправить повторно"}
                        </Button>
                    </div>
                </div>
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleDismiss}
                    className="text-yellow-600 hover:text-yellow-800 hover:bg-yellow-100 p-1 h-auto"
                >
                    <X className="h-4 w-4" />
                </Button>
            </div>
        </Alert>
    );
} 