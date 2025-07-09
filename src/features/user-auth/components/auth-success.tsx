"use client"

import { Alert, AlertDescription } from "@qco/ui/components/alert"
import { CheckCircle } from "lucide-react"

interface AuthSuccessProps {
    title: string
    message: string
    onAction?: () => void
    actionText?: string
}

export function AuthSuccess({ title, message, onAction, actionText }: AuthSuccessProps) {
    return (
        <div className="text-center space-y-6">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
                <CheckCircle className="h-6 w-6 text-green-600" />
            </div>

            <div className="space-y-2">
                <h2 className="text-xl font-semibold text-gray-900">
                    {title}
                </h2>
                <p className="text-sm text-gray-600">
                    {message}
                </p>
            </div>

            {onAction && actionText && (
                <button
                    onClick={onAction}
                    className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2"
                >
                    {actionText}
                </button>
            )}
        </div>
    )
} 
