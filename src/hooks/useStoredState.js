import { useEffect, useState } from 'react'

export function useStoredState(key, fallback) {
  const [value, setValue] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? fallback
    } catch {
      return fallback
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Məxfi rejimdə brauzer yaddaşı bağlı olsa da seçimlər bu səhifədə qalır.
    }
  }, [value, key])

  return [value, setValue]
}
