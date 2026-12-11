'use client'
import Image from 'next/image'

import {
  useRef,
  type ReactNode,
  type RefObject
} from 'react'
import { NotebookPage, SheetChrome } from '@/components/notebook'
import { useSitePreferences } from '@/components/site-preferences'
import { FallScene } from '@/components/fall-scene'
import { GithubActivity } from '@/components/github-activity'
import { SpiderCursor } from './spider-coursor'
import { SpiderSense } from './spider-sense'
import { MoreFromMe } from './more-from-me'
import { projects, type Project } from '@/data/Project'
import { useProjectHighlightArrows } from '@/components/project-highlight-arrows'
import { Footer } from './footer'
import { LoadRevealSection } from '@/components/site-load-reveal'
import { socialProfiles } from '@/data/Social'
import Star from './ui/Star'
import Arrow from './ui/Arrow'

function Tapes () {
  return (
    <>
      <span className='tape absolute -left-4 -top-2 h-6 w-16 -rotate-[35deg] z-6 ' />
      <span className='tape absolute -right-4 -top-2 h-6 w-16 rotate-[35deg] z-6 ' />
      <span className='tape absolute -bottom-2 -left-4 h-6 w-16 rotate-[35deg] z-6 ' />
      <span className='tape absolute -bottom-2 -right-4 h-6 w-16 -rotate-[35deg]  z-6 ' />
    </>
  )
}

function PicBox ({
  h,
  src,
  label = 'Pic',
  picRef,
  highlightOverlay
}: {
  h: string
  src?: string
  label?: string
  picRef?: RefObject<HTMLDivElement | null>
  highlightOverlay?: ReactNode
}) {
  return (
    <div
      ref={picRef}
      className={`relative overflow-visible ${h} transition-transform duration-300 ease-out [@media(hover:hover)]:hover:scale-[1.03] focus-within:scale-[1.03]`}
    >
      {highlightOverlay}
      <div className='picture-box relative h-full overflow-hidden rounded-lg border-2 border-dashed border-ink-dark/60 bg-paper p-2'>
        <Tapes />
        {src ? (
          <Image
            fill
            sizes='(min-width: 768px) 320px, (min-width: 640px) 45vw, 100vw'
            className='absolute inset-0 h-full w-full cursor-pointer rounded-xl object-cover p-1 transition-all'
            src={src}
            alt='Project-picture'
          />
        ) : (
          <div className='flex h-full items-center justify-center'>
            <span className='picture-label type-micro text-ink-dark/70'>
              {label}
            </span>
          </div>
        )}
      </div>
    </div>
  )
}

export function Portfolio ({ beforeFooter }: { beforeFooter?: ReactNode }) {
  const { mono } = useSitePreferences()
  const area = useRef<HTMLDivElement>(null)

  return (
    <NotebookPage areaRef={area}>
      <LoadRevealSection index={0}>
      <article className='sheet relative w-full max-w-3xl overflow-visible text-ink'>
        <SheetChrome navigation />

        <div className='notebook-content pb-[var(--line)] px-6 sm:px-0 sm:pr-8'>
          <header className='notebook-section'>
            <h1 className='type-h2 relative text-ink-dark'>
              <Arrow />
              <span className='underline underline-offset-2'>Dhruv Sahoo</span>
            </h1>
          </header>

          <div className="w-full flex sm:flex-col flex-col-reverse" >            
            <ul className='notebook-list type-body list-none p-0 mt-7.5 text-ink in-[.is-mono]:tracking-widest '>
              <li>I&apos;m Dhruv, 21, a design engineer from Delhi, India.</li>
              <li>
                My interests span a wide spectrum: visuals, web, maths, software,
                &amp; games.
              </li>
              <li>
                This notebook holds some of my{' '}
                <s className='opacity-70'>unfinished</s> experiments, hope u enjoy
                them :D
              </li>
              <li>
                Skip <s className='opacity-70'>the resume</s> find me on{' '}
                <a
                  className='dotted-underline notebook-link'
                  href={socialProfiles.github}
                  target='_blank'
                  rel='noreferrer'
                >
                  GitHub
                </a>
                ,{' '}
                <a
                  className='dotted-underline'
                  href={socialProfiles.x}
                  target='_blank'
                  rel='noreferrer'
                >
                  X (Twitter)
                </a>
                ,{' '}
                <a
                  className='dotted-underline'
                  href={socialProfiles.linkedin}
                  target='_blank'
                  rel='noreferrer'
                >
                  LinkedIn
                </a>
                .
              </li>
            </ul>

            <div className=' mt-10 sm:notebook-section'>
              <FallScene />
            </div>
          </div>

          <section className='mt-12' aria-labelledby='projects-heading'>
            <h2
              id='projects-heading'
              className='type-h2 relative top-7 md:top-10 text-ink-dark'
            >
              <Arrow />
              <span className='underline underline-offset-2'>Projects</span>
            </h2>
            <div className='mt-10 grid gap-x-10 gap-15 overflow-visible sm:mt-7 sm:grid-cols-2'>
              {projects.slice(0, 4).map(p => (
                <ProjectCard key={p.name} project={p} />
              ))}
            </div>
          </section>
        </div>
      </article>
      </LoadRevealSection>

      <article className='sheet relative w-full max-w-3xl overflow-visible text-ink'>
        <SheetChrome />
        <div className='notebook-content pb-[var(--line)] px-6 sm:px-0 sm:pr-8'>
          <LoadRevealSection index={1}>
          <section
            className='notebook-section'
            aria-labelledby='github-activity-heading'
          >
            <h2
              id='github-activity-heading'
              className='type-h2 relative text-ink-dark'
            >
              <Arrow />
              <span className='underline underline-offset-2'>
                GitHub Activity
              </span>
            </h2>
            <div className='heading-gap '>
              <GithubActivity />
            </div>
          </section>
          </LoadRevealSection>
          <LoadRevealSection index={2}>
          <MoreFromMe />
          </LoadRevealSection>
          <LoadRevealSection index={3}>
          <div className='notebook-section relative h-auto w-full3 lg:-left-30 lg:min-w-3xl'>
            <SpiderSense mono={mono} trackRef={area} />
          </div>
          </LoadRevealSection>
          <LoadRevealSection index={4}>
          {beforeFooter}
          </LoadRevealSection>
          <LoadRevealSection index={5}>
          <div className='notebook-section'>
            <Footer />
          </div>
          </LoadRevealSection>
        </div>
      </article>
      <SpiderCursor />
    </NotebookPage>
  )
}

function ProjectCard ({ project: p }: { project: Project }) {
  const picRef = useRef<HTMLDivElement>(null)
  const { show, hide, overlay } = useProjectHighlightArrows(
    p.highlights,
    picRef
  )

  return (
    <article
      className='relative overflow-visible outline-none '
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={e => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) hide()
      }}
      onTouchStart={() => show()}
      tabIndex={0}
      aria-label={`${p.name} project`}
    >
      {p.highlights.length > 0 ? (
        <ul className='sr-only'>
          {p.highlights.map(h => (
            <li key={h.text}>{h.text}</li>
          ))}
        </ul>
      ) : null}
      <div className='relative -top-1 text-right font-bold text-[var(--highlight)]'>
        {p.live ? (
          <a
            className=' notebook-link text-micro font-semibold text-right hover:scale-105 transition-all ease-in cursor-pointer'
            href={p.link}
            target='_blank'
            rel='noreferrer'
          >
            live ↗
          </a>
        ) : (
          <span className='text-micro text-right opacity-70'>draft ↗</span>
        )}
      </div>
      <a
        href={p.link}
        target='_blank'
        rel='noreferrer'
        aria-label={`${p.name} project, ${p.desc}`}
      >
        <PicBox
          h='h-[calc(var(--line)*4.5)] -mt-2'
          src={p.banner}
          picRef={picRef}
          highlightOverlay={overlay}
        />
      </a>
      <div className='project-note -mt-2 flex items-center justify-between gap-3'>
        <h3 className='type-h3 text-ink-dark'>
          <a href={p.link} target='_blank' rel='noreferrer'>{p.name}</a>
        </h3>
        {p.github ? (
          <a
            className='group project-stars type-caption inline-flex shrink-0 items-center gap-1 notebook-link'
            href={p.github}
            target='_blank'
            rel='noreferrer'
            aria-label={`${p.name} source code on GitHub`}
          >
            <span className='font-semibold group-hover:font-bold transition-all ease-in '>
              {p.stars ?? '—'}
            </span>
            <Star size={32} />
          </a>
        ) : (
          <span
            className='project-stars type-caption inline-flex shrink-0 items-center gap-1'
            title='GitHub repository not provided'
          >
            <Star size={32} />
            <span>—</span>
          </span>
        )}
      </div>
      <p className='relative pt-2 type-body-inline text-ink'>{p.desc}</p>
    </article>
  )
}
