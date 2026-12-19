import { useEffect } from 'react'
import { isFirebasePushConfigured, registerPushDevice } from '../../push/firebase'

export default function PushPermissionPrompt() {
  useEffect(() => {
    if (!isFirebasePushConfigured || !('Notification' in window)) return undefined

    let requestInFlight = false
    const requestNativePermission = async () => {
      if (requestInFlight || Notification.permission !== 'default') return
      requestInFlight = true
      try {
        await registerPushDevice('visitor')
      } finally {
        requestInFlight = false
      }
    }

    if (Notification.permission === 'granted') {
      registerPushDevice('visitor').catch(() => {})
      return undefined
    }

    const timer = window.setTimeout(requestNativePermission, 800)
    window.addEventListener('pointerdown', requestNativePermission, { once: true })
    window.addEventListener('keydown', requestNativePermission, { once: true })

    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('pointerdown', requestNativePermission)
      window.removeEventListener('keydown', requestNativePermission)
    }
  }, [])

  return null
}
