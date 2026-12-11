'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState, type ReactNode, type RefObject } from 'react'
import { ALargeSmall, PencilLine } from 'lucide-react'
import { realtimeDate } from '@/lib/date'
import { useSitePreferences } from '@/components/site-preferences'

export function NotebookPage({ children, areaRef }: { children: ReactNode; areaRef?: RefObject<HTMLDivElement | null> }) {
  const { mono } = useSitePreferences()
  return (
    <main ref={areaRef} className={`portfolio flex min-h-screen flex-col gap-[var(--space-section)] bg-desk px-1 pt-2 pb-10 md:pt-12 sm:pb-16 ${mono ? 'is-mono font-mono-ui' : 'font-hand'}`}>
      <div className='scroll-blur' aria-hidden='true'><span /><span /><span /><span /></div>
      {children}
    </main>
  )
}

function NotebookHeader() {
  const { mono, setMono } = useSitePreferences()
  const pathname = usePathname()
  const isLab = pathname === '/lab'
  const [today, setToday] = useState<string | null>(null)

  useEffect(() => {
    const update = () => setToday(realtimeDate())
    const frame = requestAnimationFrame(update)
    const interval = setInterval(update, 60_000)
    return () => { cancelAnimationFrame(frame); clearInterval(interval) }
  }, [])

  return (
    <>
      <span className='paper-date hidden md:relative type-body text-ink-dark'>{today}</span>
      <nav aria-label='Notebook navigation' className='ml-auto flex items-center gap-5'>
        <Link href={isLab ? '/' : '/lab'} className='type-h3 text-ink-dark underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink-dark'>
          {isLab ? 'Home' : 'Lab'}
        </Link>
        <button type='button' className='font-toggle' role='switch' aria-checked={mono} aria-label='Use monospace font' onClick={() => setMono(on => !on)}>
          <span className='font-toggle-face'>
            <ALargeSmall className='font-toggle-glyph' aria-hidden />
            <PencilLine className='font-toggle-glyph' aria-hidden />
            <span className='font-toggle-thumb' aria-hidden />
          </span>
        </button>
      </nav>
    </>
  )
}

export function SheetChrome({ navigation = false }: { navigation?: boolean }) {
  return (
    <>
      <div className='paper-rules' aria-hidden='true' />
      <div className='paper-margin' aria-hidden='true' />
      <div className='paper-holes pointer-events-none absolute left-5 top-0 flex h-full flex-col justify-around py-24'>
        {[0, 1, 2].map(i => <span key={i} className='punch block h-6 w-6 rounded-full' />)}
      </div>
      <header className={`header-rule items-end justify-between pl-4 pr-6 ${navigation ? 'flex' : 'hidden sm:flex'}`} style={{ height: 'var(--header-height)' }}>
        {navigation && <NotebookHeader />}
      </header>
    </>
  )
}
