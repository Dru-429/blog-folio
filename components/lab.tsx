import Image from 'next/image'
import { experiments } from '@/data/Lab'
import { NotebookPage, SheetChrome } from '@/components/notebook'
import { Footer } from '@/components/footer'
import { LoadRevealSection } from '@/components/site-load-reveal'
import Arrow from '@/components/ui/Arrow'

export function Lab() {
  return (
    <NotebookPage>
      <LoadRevealSection index={0}>
        <article className='sheet relative w-full max-w-3xl overflow-visible text-ink'>
          <SheetChrome navigation />
          <div className='notebook-content pb-[var(--line)] px-6 sm:px-0 sm:pr-8'>
            <header className='notebook-section'>
              <h1 className='type-h2 relative text-ink-dark'><Arrow /><span className='underline underline-offset-2'>Lab</span></h1>
            </header>
            <ul className='lab-grid mt-[var(--line)] grid list-none grid-cols-1 gap-x-6 gap-y-[var(--space-section)] p-0 sm:grid-cols-2'>
              {experiments.map((experiment, index) => (
                <li key={experiment.name}>
                  <article aria-labelledby={`experiment-${index}`}>
                    <div className='mb-3 flex items-baseline justify-between gap-4 text-ink-dark'>
                      <h2 id={`experiment-${index}`} className='type-h3'>{experiment.name}</h2>
                      <a href={experiment.href} target='_blank' rel='noreferrer' className='type-caption shrink-0 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink-dark' aria-label={`View ${experiment.name} code on GitHub`}>
                        View code <span aria-hidden='true'>→</span>
                      </a>
                    </div>
                    <div className='temple-frame relative'>
                      <span className='tape pointer-events-none absolute -left-3 top-5 z-10 h-6 w-24 -rotate-[35deg]' aria-hidden='true' />
                      <span className='tape pointer-events-none absolute bottom-5 -right-3 z-10 h-6 w-24 -rotate-[30deg]' aria-hidden='true' />
                      <div className='relative aspect-[4/3] overflow-hidden rounded-md bg-desk'>
                        <Image src={experiment.preview} alt={`${experiment.name} experiment preview`} fill sizes='(min-width: 768px) 290px, (min-width: 640px) 40vw, 90vw' className='object-cover' />
                      </div>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
            <div className='notebook-section'><Footer /></div>
          </div>
        </article>
      </LoadRevealSection>
    </NotebookPage>
  )
}
