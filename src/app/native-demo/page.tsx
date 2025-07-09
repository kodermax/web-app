import NativeFeaturesDemo from '@/components/capacitor/native-features-demo'

export default function NativeDemoPage() {
    return (
        <div className="min-h-screen bg-gray-50">
            <div className="container mx-auto py-8">
                <div className="max-w-2xl mx-auto">
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">
                            Нативные функции
                        </h1>
                        <p className="text-gray-600">
                            Демонстрация возможностей Capacitor для создания нативных мобильных приложений
                        </p>
                    </div>

                    <NativeFeaturesDemo />

                    <div className="mt-8 p-6 bg-blue-50 rounded-lg">
                        <h2 className="text-xl font-semibold text-blue-900 mb-3">
                            О Capacitor
                        </h2>
                        <p className="text-blue-800 text-sm leading-relaxed">
                            Capacitor позволяет превратить веб-приложение Eleganter в полноценные нативные
                            iOS и Android приложения с доступом к функциям устройства: камера, геолокация,
                            push-уведомления, haptic feedback и многое другое.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
} 
