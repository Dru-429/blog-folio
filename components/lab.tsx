import Image from 'next/image'
import { experiments } from '@/data/Lab'
import { NotebookPage, SheetChrome } from '@/components/notebook'
import { Footer } from '@/components/footer'
import { LoadRevealSection } from '@/components/site-load-reveal'
import Arrow from '@/components/ui/Arrow'

type Experiment = typeof experiments[number]

export function Lab () {
  return (
    <NotebookPage>
      <LoadRevealSection index={0}>
        <article className='sheet relative w-full max-w-3xl overflow-visible text-ink'>
          <SheetChrome navigation />
          <div className='notebook-content pb-[var(--line)] px-6 sm:px-0 sm:pr-8'>
            <header className='notebook-section'>
              <h1 className='type-h2 relative text-ink-dark'>
                <Arrow />
                <span className='underline underline-offset-2'>Lab</span>
              </h1>
            </header>

            <ul className='mt-[calc(var(--line)*2)] flex flex-col gap-[calc(var(--line)*1)] '>
              {experiments.map((experiment, index) => (
                <li key={experiment.name}>
                  <ExperimentCard experiment={experiment} index={index} />
                </li>
              ))}
            </ul>

            <div className='notebook-section'>
              {/* <Footer /> */}
            </div>
          </div>
        </article>
      </LoadRevealSection>
    </NotebookPage>
  )
}

function ExperimentCard ({
  experiment,
  index
}: {
  experiment: Experiment
  index: number
}) {
  const headingId = `experiment-${index}`

  return (
    <article aria-labelledby={headingId}>
      <div className='mb-3 flex items-baseline justify-between gap-4 text-ink-dark'>
        <h2 id={headingId} className='type-h3'>
          {experiment.name}
        </h2>
        <a
          href={experiment.href}
          target='_blank'
          rel='noreferrer'
          className='relative cursor-pointer -bottom-2 hover:text-(--highlight)'
          aria-label={`View ${experiment.name} code on GitHub`}
        >
          View code
        </a>
      </div>

      <div className='temple-frame relative'>
        <div className='relative aspect-[11/5] overflow-hidden rounded-md bg-desk'>
          <Image
            src={experiment.preview}
            alt={`${experiment.name} experiment preview`}
            fill
            sizes='(min-width: 768px) 290px, (min-width: 640px) 40vw, 90vw'
            className='object-cover object-center'
          />
        </div>
      </div>
    </article>
  )
}
