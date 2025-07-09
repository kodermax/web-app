'use client'

import { useEffect, useState, useCallback } from 'react'

interface CapacitorProviderProps {
    children: React.ReactNode
}

export default function CapacitorProvider({ children }: CapacitorProviderProps) {
    const [isNative, setIsNative] = useState(false)
    const [isReady, setIsReady] = useState(false)

    const initializeCapacitor = useCallback(async () => {
        try {
            // Проверяем, запущено ли приложение в нативной среде
            const isCapacitor = typeof window !== 'undefined' && (window as any).Capacitor
            setIsNative(!!isCapacitor)

            if (isCapacitor) {
                console.log('Running in native Capacitor app')
            } else {
                console.log('Running in web environment')
            }

        } catch (error) {
            console.log('Error initializing Capacitor:', error)
            setIsNative(false)
        } finally {
            setIsReady(true)
        }
    }, [])

    useEffect(() => {
        initializeCapacitor()
    }, [initializeCapacitor])

    // Функция для haptic feedback (заглушка)
    const triggerHaptic = useCallback(async (style = 'light') => {
        if (isNative && typeof window !== 'undefined') {
            try {
                // Здесь будет вызов Capacitor Haptics API
                console.log('Haptic feedback triggered:', style)
            } catch (error) {
                console.log('Haptics not available')
            }
        }
    }, [isNative])

    // Экспортируем функцию в глобальный объект для использования в других компонентах
    useEffect(() => {
        if (typeof window !== 'undefined') {
            (window as any).triggerHaptic = triggerHaptic
        }
    }, [triggerHaptic])

    if (!isReady) {
        return null
    }

    return (
        <div className={`capacitor-app ${isNative ? 'native' : 'web'}`}>
            {children}
        </div>
    )
} 
