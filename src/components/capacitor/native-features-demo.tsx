'use client'

import { useState } from 'react'
import { useCapacitor } from '@/hooks/use-capacitor'
import { Button } from '@qco/ui/components/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@qco/ui/components/card'
import { Badge } from '@qco/ui/components/badge'
import {
    Smartphone,
    Camera,
    MapPin,
    Share2,
    Zap,
    Vibrate,
    Globe,
    CheckCircle,
    XCircle
} from 'lucide-react'

export default function NativeFeaturesDemo() {
    const {
        isNative,
        platform,
        isReady,
        triggerHaptic,
        vibrate,
        share,
        takePhoto,
        getLocation
    } = useCapacitor()

    const [photo, setPhoto] = useState<string | null>(null)
    const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null)
    const [isLoading, setIsLoading] = useState(false)

    const handleTakePhoto = async () => {
        setIsLoading(true)
        try {
            const file = await takePhoto()
            if (file) {
                const url = URL.createObjectURL(file)
                setPhoto(url)
                await triggerHaptic('medium')
            }
        } catch (error) {
            console.error('Error taking photo:', error)
        } finally {
            setIsLoading(false)
        }
    }

    const handleGetLocation = async () => {
        setIsLoading(true)
        try {
            const position = await getLocation()
            if (position) {
                setLocation({
                    lat: position.coords.latitude,
                    lng: position.coords.longitude
                })
                await triggerHaptic('light')
            }
        } catch (error) {
            console.error('Error getting location:', error)
        } finally {
            setIsLoading(false)
        }
    }

    const handleShare = async () => {
        try {
            await share({
                title: 'Eleganter - Роскошный универмаг',
                text: 'Эксклюзивная коллекция одежды, обуви, аксессуаров и косметики',
                url: 'https://eleganter.shop'
            })
            await triggerHaptic('light')
        } catch (error) {
            console.error('Error sharing:', error)
        }
    }

    const handleHaptic = async (style: 'light' | 'medium' | 'heavy') => {
        await triggerHaptic(style)
    }

    const handleVibrate = async () => {
        await vibrate(500)
    }

    if (!isReady) {
        return (
            <Card className="w-full max-w-md mx-auto">
                <CardContent className="flex items-center justify-center p-6">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-black" />
                </CardContent>
            </Card>
        )
    }

    return (
        <div className="space-y-6 p-4">
            {/* Status Card */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Smartphone className="h-5 w-5" />
                        Статус приложения
                    </CardTitle>
                    <CardDescription>
                        Информация о текущей платформе и возможностях
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                        <span>Платформа:</span>
                        <Badge variant={isNative ? "default" : "secondary"}>
                            {platform.toUpperCase()}
                        </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                        <span>Нативное приложение:</span>
                        {isNative ? (
                            <CheckCircle className="h-5 w-5 text-green-500" />
                        ) : (
                            <XCircle className="h-5 w-5 text-red-500" />
                        )}
                    </div>
                    <div className="flex items-center justify-between">
                        <span>Режим:</span>
                        <Badge variant="outline">
                            {isNative ? 'Нативный' : 'Веб'}
                        </Badge>
                    </div>
                </CardContent>
            </Card>

            {/* Haptic Feedback */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Zap className="h-5 w-5" />
                        Haptic Feedback
                    </CardTitle>
                    <CardDescription>
                        Тактильная обратная связь для нативных устройств
                    </CardDescription>
                </CardHeader>
                <CardContent className="flex gap-2">
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleHaptic('light')}
                        disabled={!isNative}
                    >
                        Легкий
                    </Button>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleHaptic('medium')}
                        disabled={!isNative}
                    >
                        Средний
                    </Button>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleHaptic('heavy')}
                        disabled={!isNative}
                    >
                        Сильный
                    </Button>
                </CardContent>
            </Card>

            {/* Vibration */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Vibrate className="h-5 w-5" />
                        Вибрация
                    </CardTitle>
                    <CardDescription>
                        Вибрация устройства
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Button
                        onClick={handleVibrate}
                        disabled={!isNative}
                        className="w-full"
                    >
                        Вибрировать (500ms)
                    </Button>
                </CardContent>
            </Card>

            {/* Camera */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Camera className="h-5 w-5" />
                        Камера
                    </CardTitle>
                    <CardDescription>
                        Сделать фото с камеры устройства
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <Button
                        onClick={handleTakePhoto}
                        disabled={isLoading}
                        className="w-full"
                    >
                        {isLoading ? 'Съемка...' : 'Сделать фото'}
                    </Button>
                    {photo && (
                        <div className="mt-4">
                            <img
                                src={photo}
                                alt="Сделанное фото"
                                className="w-full h-48 object-cover rounded-lg"
                            />
                        </div>
                    )}
                </CardContent>
            </Card>

            {/* Location */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <MapPin className="h-5 w-5" />
                        Геолокация
                    </CardTitle>
                    <CardDescription>
                        Получить текущее местоположение
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <Button
                        onClick={handleGetLocation}
                        disabled={isLoading}
                        className="w-full"
                    >
                        {isLoading ? 'Получение...' : 'Получить местоположение'}
                    </Button>
                    {location && (
                        <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                            <p className="text-sm">
                                <strong>Широта:</strong> {location.lat.toFixed(6)}
                            </p>
                            <p className="text-sm">
                                <strong>Долгота:</strong> {location.lng.toFixed(6)}
                            </p>
                        </div>
                    )}
                </CardContent>
            </Card>

            {/* Share */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Share2 className="h-5 w-5" />
                        Поделиться
                    </CardTitle>
                    <CardDescription>
                        Поделиться ссылкой на приложение
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Button
                        onClick={handleShare}
                        className="w-full"
                    >
                        Поделиться Eleganter
                    </Button>
                </CardContent>
            </Card>

            {/* Info */}
            {!isNative && (
                <Card className="border-yellow-200 bg-yellow-50">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-yellow-800">
                            <Globe className="h-5 w-5" />
                            Веб-режим
                        </CardTitle>
                        <CardDescription className="text-yellow-700">
                            Некоторые функции доступны только в нативном приложении
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-yellow-700">
                            Для полного доступа к нативным функциям установите приложение через App Store или Google Play.
                        </p>
                    </CardContent>
                </Card>
            )}
        </div>
    )
} 
