import { useEffect } from 'react'

export interface WebVitals {
  CLS: number
  FID: number
  FCP: number
  INP: number
  LCP: number
  TTFB: number
}

export function useWebVitals() {
  useEffect(() => {
    if (typeof window === 'undefined') return

    // Import Web Vitals library
    import('web-vitals').then(({ getCLS, getFID, getFCP, getLCP, INP, getTTFB }) => {
      // Cumulative Layout Shift
      getCLS({ logValues: true }, (metric) => {
        console.log('[v0] CLS:', metric.value)
      })

      // First Input Delay
      getFID({ logValues: true }, (metric) => {
        console.log('[v0] FID:', metric.value)
      })

      // First Contentful Paint
      getFCP({ logValues: true }, (metric) => {
        console.log('[v0] FCP:', metric.value)
      })

      // Largest Contentful Paint
      getLCP({ logValues: true }, (metric) => {
        console.log('[v0] LCP:', metric.value)
      })

      // Interaction to Next Paint
      INP({ logValues: true }, (metric) => {
        console.log('[v0] INP:', metric.value)
      })

      // Time to First Byte
      getTTFB({ logValues: true }, (metric) => {
        console.log('[v0] TTFB:', metric.value)
      })
    })
  }, [])
}
