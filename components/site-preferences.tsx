'use client'

import { createContext, useContext, useEffect, useRef, useState, type Dispatch, type ReactNode, type SetStateAction } from 'react'
import { applySiteTheme } from '@/lib/site-theme'
import { clampTime } from '@/lib/temple-time'

const STORAGE_KEY = 'notebook-preferences'
type Preferences = {
  time: number
  setTime: Dispatch<SetStateAction<number>>
  mono: boolean
  setMono: Dispatch<SetStateAction<boolean>>
}
const PreferencesContext = createContext<Preferences | null>(null)

export function SitePreferences({ children }: { children: ReactNode }) {
  const [time, setTime] = useState(0)
  const [mono, setMono] = useState(false)
  const [ready, setReady] = useState(false)
  const currentTime = useRef(0)

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      let saved: Partial<{ time: number; mono: boolean }> = {}
      try {
        const value: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}')
        if (value && typeof value === 'object') saved = value
      } catch { /* Preferences still work when storage is unavailable. */ }
      const restoredTime = typeof saved.time === 'number' && Number.isFinite(saved.time) ? clampTime(saved.time) : 0
      currentTime.current = restoredTime
      applySiteTheme(restoredTime)
      setTime(restoredTime)
      setMono(typeof saved.mono === 'boolean' ? saved.mono : matchMedia('(width < 640px)').matches)
      setReady(true)
    })
    return () => cancelAnimationFrame(frame)
  }, [])

  useEffect(() => {
    if (!ready) return
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ time, mono })) } catch { /* Storage is optional. */ }
  }, [time, mono, ready])

  useEffect(() => {
    if (!ready) return
    let frame = 0
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches
    const update = () => {
      const delta = time - currentTime.current
      currentTime.current = reducedMotion || Math.abs(delta) < 0.05 ? time : currentTime.current + delta * 0.14
      applySiteTheme(currentTime.current)
      if (currentTime.current !== time) frame = requestAnimationFrame(update)
    }
    update()
    return () => cancelAnimationFrame(frame)
  }, [time, ready])

  return <PreferencesContext.Provider value={{ time, setTime, mono, setMono }}>{children}</PreferencesContext.Provider>
}

export function useSitePreferences() {
  const preferences = useContext(PreferencesContext)
  if (!preferences) throw new Error('SitePreferences must wrap notebook pages')
  return preferences
}
