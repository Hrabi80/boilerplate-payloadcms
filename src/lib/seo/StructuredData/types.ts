import type { Page } from '@/payload-types'

// Shared structured data types used by the builder and script renderer.
export type JsonLdObject = Record<string, unknown>
export type JsonLdNode = JsonLdObject | unknown[]

export type PageJsonLdEntry = NonNullable<NonNullable<Page['meta']>['jsonLd']>[number]

export type PageForStructuredData = Pick<Page, 'title' | 'slug'> & {
  meta?: Page['meta'] | null
}
