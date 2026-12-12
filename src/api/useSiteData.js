import { useEffect, useState } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { apiGet } from './client'

export function useSiteData(endpoint, fallbackData) {
  const [data, setData] = useState(fallbackData)

  useEffect(() => {
    let active = true
    apiGet(endpoint)
      .then((res) => {
        if (!active) return
        if ((Array.isArray(res) && res.length > 0) || (res && typeof res === 'object' && !Array.isArray(res))) {
          setData(res)
          requestAnimationFrame(() => ScrollTrigger.refresh())
        }
      })
      .catch(() => {})
    return () => {
      active = false
    }
  }, [endpoint])

  return data
}
