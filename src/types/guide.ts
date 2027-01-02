import type { Tone } from '@/data/landing/dividers'
import type { Question } from '@/data/landing/faq'
import type { GlyphName } from '@/data/landing/glyphs'
import type { ProcessStep } from '@/data/landing/processes'
import type { PageLink, PageSummary, TitledText } from './content'

/** Each section fits on one phone screen, so keep the texts short. */
interface SectionFrame {
  id: string
  tone: Exclude<Tone, 'indigo'>
  title: string
  lead?: string
  closing?: string
  links?: PageLink[]
}

export interface TextSection extends SectionFrame {
  kind: 'text'
  paragraphs: string[]
}

export interface ListSection extends SectionFrame {
  kind: 'list'
  items: string[]
}

export interface CardsSection extends SectionFrame {
  kind: 'cards'
  cards: TitledText[]
  isNumbered?: boolean
}

/** A sequence walked one stage at a time on phones. */
export interface StagesSection extends SectionFrame {
  kind: 'stages'
  stages: TitledText[]
}

/** The animated path of the home page. It draws five steps. */
export interface ProcessSection extends SectionFrame {
  kind: 'process'
  item: GlyphName
  steps: ProcessStep[]
}

export type GuideSection =
  | TextSection
  | ListSection
  | CardsSection
  | StagesSection
  | ProcessSection

/** A page that answers one search in depth and ends with an invitation to talk. */
export interface Guide {
  summary: PageSummary
  heading: string
  intro: string
  sections: GuideSection[]
  /** The note is for what readers must know before acting on the page. */
  faq: { title: string; questions: Question[]; note?: string }
  invitation: { title: string; prompt: string }
  contact: { whatsappMessage: string; mailSubject: string }
}
