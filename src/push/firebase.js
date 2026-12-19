import { getApp, getApps, initializeApp } from 'firebase/app'
import { getMessaging, getToken, onMessage } from 'firebase/messaging'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyDKQlCrhwd3WGK6lKC1shl-R75mnI8cNpo',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'akash-houseplanning.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'akash-houseplanning',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'akash-houseplanning.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '806278224333',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:806278224333:web:046db95336e558e16c8c84',
}

const vapidKey = import.meta.env.VITE_FIREBASE_VAPID_KEY || 'BNdtbotf1D2JHjDabTv6fjwrzh3RPKuYGTWcHlR7x7G63mu1cMvbmNrsYeYy5Q6BLLw7--n27Zy4ZJidnOGkvfw'
const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
export const isFirebasePushConfigured = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId && vapidKey)

function isPushSupported() {
  return typeof window !== 'undefined' && 'serviceWorker' in navigator && 'PushManager' in window
}

function getFirebaseApp() {
  return getApps().length ? getApp() : initializeApp(firebaseConfig)
}

export async function registerPushDevice(audience = 'visitor') {
  if (!isFirebasePushConfigured || typeof window === 'undefined' || !('Notification' in window)) return null
  if (!isPushSupported()) return null

  const permission = Notification.permission === 'granted'
    ? 'granted'
    : await Notification.requestPermission()
  if (permission !== 'granted') return null

  const serviceWorkerRegistration = await navigator.serviceWorker.register('/firebase-messaging-sw.js')
  const token = await getToken(getMessaging(getFirebaseApp()), { vapidKey, serviceWorkerRegistration })
  if (!token) return null

  await fetch(`${apiUrl}/push/subscriptions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ token, audience, origin: window.location.origin }),
  })

  return token
}

export async function listenForForegroundPush(handler) {
  if (!isFirebasePushConfigured || !isPushSupported()) return () => {}
  return onMessage(getMessaging(getFirebaseApp()), handler)
}
