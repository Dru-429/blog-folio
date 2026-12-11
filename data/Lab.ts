export type LabExperiment = {
  name: string
  href: string
  preview: string
}

const source = 'https://github.com/Dru-429/blog-folio/blob/main/components'

export const experiments: LabExperiment[] = [
  { name: 'Spidey fall', href: `${source}/fall-scene.tsx`, preview: '/assets/fall/plate.jpg' },
  { name: 'Spider sense', href: `${source}/spider-sense.tsx`, preview: '/assets/spider-sense/sense-0.webp' },
  { name: 'Web cursor', href: `${source}/spider-coursor.tsx`, preview: '/assets/lab/web-cursor.svg' },
]
