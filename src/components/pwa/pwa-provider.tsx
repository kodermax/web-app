'use client'

import PushNotificationManager from './push-notification-manager'
import InstallPrompt from './install-prompt'


export default function PWAProvider() {
    return (
        <div>
            <PushNotificationManager />
            <InstallPrompt />
        </div>
    )
} 