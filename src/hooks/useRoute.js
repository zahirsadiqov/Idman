import { useEffect, useState } from 'react'

const readHash = () => window.location.hash.slice(1) || 'ana'

export function useRoute() {
  const [hash, setHash] = useState(readHash)
  useEffect(() => {
    const change = () => {
      setHash(readHash())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', change)
    return () => window.removeEventListener('hashchange', change)
  }, [])

  return hash.split('/')
}
