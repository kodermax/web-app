'use client'

import { useState } from 'react'
import { sendNotification } from '@/app/actions'

export default function TestNotification() {
    const [message, setMessage] = useState('')
    const [isLoading, setIsLoading] = useState(false)

    const handleSendNotification = async () => {
        if (!message.trim()) return

        setIsLoading(true)
        try {
            const result = await sendNotification(message)
            if (result.success) {
                alert('Уведомление отправлено!')
                setMessage('')
            } else {
                alert('Ошибка отправки уведомления')
            }
        } catch (error) {
            alert('Ошибка отправки уведомления')
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="fixed bottom-4 left-4 z-50 bg-white p-4 rounded-lg shadow-lg border">
            <h3 className="font-medium mb-2">Тест уведомлений</h3>
            <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Введите сообщение"
                className="w-full p-2 border rounded mb-2"
            />
            <button
                onClick={handleSendNotification}
                disabled={isLoading || !message.trim()}
                className="w-full bg-black text-white p-2 rounded hover:bg-gray-800 disabled:opacity-50"
            >
                {isLoading ? 'Отправка...' : 'Отправить уведомление'}
            </button>
        </div>
    )
} 