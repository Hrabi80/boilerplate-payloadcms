import type { JsonLdNode, PageForStructuredData, PageJsonLdEntry } from './types'
import { buildGeneratedJsonLd } from './generated'
import { getRawJsonLd } from './raw'

// Choose the correct builder for each Payload JSON-LD entry.
export const buildJsonLdNode = (args: {
  entry: PageJsonLdEntry
  page: PageForStructuredData
  pageURL: string
  baseURL: string
}): JsonLdNode | null => {
  const { entry } = args

  if (entry.inputMode === 'raw') {
    return getRawJsonLd(entry)
  }

  return buildGeneratedJsonLd(args)
}
