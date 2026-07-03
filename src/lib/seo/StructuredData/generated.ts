import type { Media } from '@/payload-types'

import type { PageForStructuredData, PageJsonLdEntry } from './types'
import { asNonEmptyString, isRecord, toAbsoluteURL } from './utils'

// Structured-field mode turns editor-friendly Payload fields into one Schema.org node.
const resolveImageURL = (
  imageValue: PageJsonLdEntry['image'] | undefined,
  baseURL: string,
): string | null => {
  if (!imageValue || typeof imageValue !== 'object') return null

  const media = imageValue as Partial<Media>
  const imageURL = asNonEmptyString(media.url)
  if (!imageURL) return null

  return toAbsoluteURL(imageURL, baseURL)
}

export const buildGeneratedJsonLd = (args: {
  entry: PageJsonLdEntry
  page: PageForStructuredData
  pageURL: string
  baseURL: string
}): Record<string, unknown> => {
  const { entry, page, pageURL, baseURL } = args

  const schemaType = asNonEmptyString(entry.schemaType) ?? 'WebPage'
  const customURL = asNonEmptyString(entry.url)
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': schemaType,
    url: customURL ? (toAbsoluteURL(customURL, baseURL) ?? pageURL) : pageURL,
  }

  const schemaName =
    asNonEmptyString(entry.name) ??
    asNonEmptyString(page.meta?.title) ??
    asNonEmptyString(page.title)

  if (schemaName) {
    schema.name = schemaName
  }

  const schemaDescription =
    asNonEmptyString(entry.description) ?? asNonEmptyString(page.meta?.description)

  if (schemaDescription) {
    schema.description = schemaDescription
  }

  const imageURL = resolveImageURL(entry.image, baseURL)
  if (imageURL) {
    schema.image = imageURL
  }

  const sameAs =
    entry.sameAs
      ?.map((item) => asNonEmptyString(item?.url))
      .filter((value): value is string => Boolean(value))
      .map((value) => toAbsoluteURL(value, baseURL) ?? value) ?? []

  if (sameAs.length > 0) {
    schema.sameAs = sameAs
  }

  if (isRecord(entry.additionalFields)) {
    for (const [key, value] of Object.entries(entry.additionalFields)) {
      if (key === '@context' || key === '@type') continue
      schema[key] = value
    }
  }

  return schema
}
