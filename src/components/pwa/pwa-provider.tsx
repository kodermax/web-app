'use client'

import PushNotificationManager from './push-notification-manager'
import InstallPrompt from './install-prompt'
import TestNotification from './test-notification'

export default function PWAProvider() {
    return (
        <div>
            <PushNotificationManager />
            <InstallPrompt />
            <TestNotification />
        </div>
    )
} 