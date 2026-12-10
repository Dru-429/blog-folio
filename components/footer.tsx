import telephone from '@/public/spidy-telephone.png'
import logo from '@/public/fav/android-chrome-512x512.png'
import Image from 'next/image'
import { contactEmail, socialProfiles } from '@/data/Social'

const CONTACTS: {
  label: string
  value: string
  href: string
  external?: boolean
}[] = [
  {
    label: 'Email',
    value: contactEmail,
    href: `mailto:${contactEmail}`
  },
  {
    label: 'GitHub',
    value: 'dru-429',
    href: socialProfiles.github,
    external: true
  },
  {
    label: 'X',
    value: '@10xdhruv',
    href: socialProfiles.x,
    external: true
  }
]

export function Footer () {
  return (
    <footer className='mx-auto w-full max-w-3xl relative z-[1] text-ink'>
      <div className='grid grid-cols-[32%_minmax(0,1fr)] items-center gap-12 rounded-lg border-[1.5px] border-dashed border-ink px-5 py-3 max-sm:grid-cols-[minmax(0,1fr)] max-sm:gap-4 max-sm:p-5'>
        <div className="flex flex-col items-center relative">
          <Image
            src={telephone}
            alt='Etched antique telephone'
            className='pointer-events-none block relative bottom-2'
          />
          <span className="text-ink/70"> Caught in my web :D</span>
        </div>
        <div className="min-w-0 w-full">
          <h2 className='w-full text-2xl font-normal leading-line text-ink-dark [.is-mono_&]:text-xl max-sm:text-[1.375rem]'>
            {/* <Image src= {logo} alt="favicon" width={30} height={20} className='inline-block relative bottom-[2px] mr-1' /> */}
            Dhruv Sahoo
          </h2>
          <ul className='w-full list-none'>
            {CONTACTS.map(c => (
              <li key={c.label}>
                <a
                  className='group w-full grid grid-cols-[6rem_1fr] gap-4 cursor-pointer leading-line focus-visible:outline-1 focus-visible:outline-dashed focus-visible:outline-offset-[3px] focus-visible:outline-ink items-end in-[.is-mono_&]:border-b in-[.is-mono_&]:border-ink/30'
                  href={c.href}
                  {...(c.external
                    ? { target: '_blank', rel: 'noreferrer' }
                    : {})}
                >
                  <span className='text-ink/70'>{c.label}</span>
                  <span className='wrap-anywhere text-ink group-hover:text-[var(--highlight)] group-focus-visible:text-ink-dark'>
                    {c.value}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className='base-footer absolute -bottom-16 flex justify-between gap-4  pt-[0.6rem] text-ink-dark text-xs leading-normal  max-sm:text-[0.6875rem]'>
        <span>© 2026 Dhruv Sahoo</span>
        <span>v 1.0 Nov 2026</span>
      </div>
    </footer>
  )
}
