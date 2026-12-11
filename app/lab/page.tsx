import type { Metadata } from 'next'
import { Lab } from '@/components/lab'
import { absoluteUrl } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Lab',
  description: 'Small experiments in motion, interaction, and the web by Dhruv Sahoo.',
  alternates: { canonical: absoluteUrl('/lab') },
}

export default function LabPage() {
  return <Lab />
}
